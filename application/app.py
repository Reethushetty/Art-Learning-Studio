import json
import os

from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import uvicorn

BASE = Path(__file__).resolve().parent
DATA = BASE / "data"

app = FastAPI(title="Art Learning Studio")

TABLES = {
    "collections",
    "collection_subcategories",
    "categories",
    "original_categories",
    "educational_projects",
    "educational_category_links",
    "painting_lessons",
    "guided_lessons",
    "guided_steps",
    "knowledge_topics",
    "learning_modules",
    "learning_resources",
    "learning_category_links",
    "original_assets",
    "approved_gallery"
}

# FINAL_STUDIO_DATASETS_V21
TABLES.update(['visual_assets', 'taxonomy_mapping', 'guided_video_links', 'external_video_links', 'video_catalog', 'tutorial_artwork_references'])

def read_data(name):

    path = DATA / f"{name}.json"

    if path.exists():

        with open(path, encoding="utf-8") as f:
            return json.load(f)

    parts_dir = DATA / f"{name}_parts"

    manifest_path = parts_dir / "manifest.json"

    if manifest_path.exists():

        with open(
            manifest_path,
            encoding="utf-8"
        ) as f:

            manifest = json.load(f)

        records = []

        for filename in manifest["parts"]:

            part = parts_dir / filename

            with open(
                part,
                encoding="utf-8"
            ) as f:

                records.extend(
                    json.load(f)
                )

        if len(records) != manifest["record_count"]:

            raise RuntimeError(
                f"Incomplete application dataset: {name}"
            )

        return records

    return []


@app.get("/api/data/{name}")
def get_data(name: str):

    if name not in TABLES:
        raise HTTPException(
            status_code=404,
            detail="Dataset not found"
        )

    return read_data(name)

@app.get("/api/health")
def health():

    return {
        "status": "healthy",
        "application": "Art Learning Studio",
        "data_source": "Gold Delta table snapshots",
        "collections": len(read_data("collections")),
        "categories": len(read_data("categories")),
        "guided_lessons": len(read_data("guided_lessons"))
    }

@app.get("/")
def home():
    return FileResponse(
        BASE / "static" / "index.html"
    )



# STUDIO_CONTENT_API_V3

from functools import lru_cache

@lru_cache(maxsize=40)
def studio_data(name):
    return read_data(name)


def studio_values(value):

    if value is None:
        return set()

    if isinstance(value, list):
        return {str(x) for x in value}

    return {str(value)}


def studio_id(row, fields):

    for field in fields:

        value = row.get(field)

        if value is not None and value != "":
            return str(value)

    return ""


ART_IDS = (
    "artwork_uid",
)

MUSEUM_IDS = (
    "museum_artwork_uid",
    "museum_record_uid",
    "museum_uid",
    "artwork_uid",
    "record_uid",
    "museum_object_uid"
)

LEARNING_IDS = (
    "resource_uid",
    "learning_resource_uid"
)

KNOWLEDGE_IDS = (
    "knowledge_topic_uid",
    "knowledge_uid",
    "topic_uid",
    "knowledge_topic_id",
    "topic_id"
)

GUIDED_IDS = (
    "guided_lesson_uid",
    "lesson_uid"
)


def linked_ids(table, category_field, cid, fields):

    return {

        studio_id(r, fields)

        for r in studio_data(table)

        if str(r.get(category_field)) == cid
        and studio_id(r, fields)
    }


def matches_category(row, refined, original):

    refined_values = set()

    for field in (
        "refined_category_id",
        "refined_category_ids",
        "primary_category_id",
        "primary_refined_category_id",
        "related_category_ids",
        "category_ids",
        "candidate_refined_category_ids"
    ):

        refined_values |= studio_values(
            row.get(field)
        )

    original_values = set()

    for field in (
        "original_category_id",
        "original_category_ids"
    ):

        original_values |= studio_values(
            row.get(field)
        )

    return bool(
        refined_values & refined
        or original_values & original
    )


def source_url(row):

    for field in (
        "lesson_url",
        "tutorial_url",
        "resource_url",
        "source_url",
        "source_page",
        "video_url",
        "video_link",
        "object_url",
        "artwork_url",
        "reference_url",
        "url"
    ):

        value = row.get(field)

        if isinstance(value, str) and value.startswith(
            ("http://", "https://")
        ):

            return value

    return ""



def studio_content(
    scope: str,
    category_id: int,
    section: str,
    offset: int = 0,
    limit: int = 24,
    q: str = ""
):

    if scope not in (
        "collection", "original", "refined", "all"
    ):

        raise HTTPException(400, "Invalid category scope")

    cid = str(category_id)

    refined = set()
    original = set()

    if scope == "refined":

        refined.add(cid)

    elif scope == "original":

        original.add(cid)

        for r in studio_data("taxonomy_mapping"):

            if str(r.get("original_category_id")) == cid:

                refined |= studio_values(
                    r.get("refined_category_id")
                )

                refined |= studio_values(
                    r.get("refined_category_ids")
                )

    elif scope == "collection":

        refined = {

            str(r["refined_category_id"])

            for r in studio_data(
                "collection_subcategories"
            )

            if str(r.get("collection_id")) == cid
            and r.get("refined_category_id") is not None
        }

    def category_match(row):

        return (
            scope == "all"
            or matches_category(
                row, refined, original
            )
        )

    records = []

    # --------------------------------------------------------
    # Artwork discovery: actual collected artwork catalog
    # --------------------------------------------------------

    # FINAL_CURATED_CATALOG_V23
    if section in ("artwork", "catalog"):

        ids = set()

        if scope == "collection":

            ids = linked_ids(
                "collection_artwork_links",
                "collection_id",
                cid,
                ART_IDS
            )

        records = [

            r for r in studio_data(
                "artwork_discovery"
            )

            if category_match(r)
            or studio_id(r, ART_IDS) in ids
        ]

        if section == "artwork":

            selected_ids = {
                str(r["artwork_uid"])

                for r in studio_data("selected_artwork")
            }

            records = [

                r for r in records

                if str(r.get("artwork_uid"))
                    in selected_ids
            ]

        # Only attach prepared original or approved images.

        assets = {

            str(r["artwork_uid"]): r

            for r in studio_data("visual_assets")
        }

        approved = {

            str(r["artwork_uid"]): r

            for r in studio_data("approved_gallery")

            if r.get("is_publication_approved") is True
        }

        enriched = []

        for r in records:

            item = dict(r)

            uid = studio_id(r, ART_IDS)

            asset = assets.get(uid) or approved.get(uid)

            item["website_asset_path"] = (
                asset.get("website_asset_path")
                if asset else None
            )

            item["artwork_provenance"] = (
                asset.get("artwork_provenance")
                if asset else None
            )

            if asset:
                for field in (
                    "display_creator",
                    "license",
                    "license_url",
                    "credit",
                    "source_page"
                ):
                    if asset.get(field):
                        item[field] = asset[field]

            enriched.append(item)

        records = enriched

        records.sort(
            key=lambda r: (
                not bool(r.get("website_asset_path")),
                not bool(source_url(r))
            )
        )

    # --------------------------------------------------------
    # Museum inspiration: related museum metadata
    # --------------------------------------------------------

    elif section == "museum":

        ids = set()

        for key in refined:

            ids |= linked_ids(
                "museum_refined_links",
                "refined_category_id",
                key,
                MUSEUM_IDS
            )

        for key in original:

            ids |= linked_ids(
                "museum_original_links",
                "original_category_id",
                key,
                MUSEUM_IDS
            )

        if scope == "collection":

            ids |= linked_ids(
                "museum_collection_links",
                "collection_id",
                cid,
                MUSEUM_IDS
            )

        records = [

            r for r in studio_data(
                "museum_discovery"
            )

            if category_match(r)
            or studio_id(r, MUSEUM_IDS) in ids
        ]

    # --------------------------------------------------------
    # External learning resources
    # --------------------------------------------------------

    elif section == "learning":

        ids = set()

        for key in refined:

            ids |= linked_ids(
                "learning_category_links",
                "refined_category_id",
                key,
                LEARNING_IDS
            )

        if scope == "collection":

            ids |= linked_ids(
                "collection_learning_links",
                "collection_id",
                cid,
                LEARNING_IDS
            )

        direct_ids = set()

        for key in refined:

            direct_ids |= linked_ids(
                "educational_category_links",
                "refined_category_id",
                key,
                ("learning_project_uid",)
            )

        for table in (
            "educational_projects",
            "painting_lessons",
            "learning_resources",
            "tutorial_directory"
        ):

            for r in studio_data(table):

                if not source_url(r):
                    continue

                if (
                    category_match(r)
                    or studio_id(r, LEARNING_IDS) in ids
                    or studio_id(
                        r, ("learning_project_uid",)
                    ) in direct_ids
                ):

                    records.append(r)

        seen = set()
        unique = []

        for r in records:

            url = source_url(r).rstrip("/")

            if url not in seen:

                seen.add(url)
                unique.append(r)

        records = unique

    # --------------------------------------------------------
    # Foundational educational topics
    # --------------------------------------------------------

    elif section == "knowledge":

        ids = set()

        for key in refined:

            ids |= linked_ids(
                "knowledge_category_links",
                "refined_category_id",
                key,
                KNOWLEDGE_IDS
            )

        records = [

            r for r in studio_data(
                "knowledge_topics"
            )

            if category_match(r)
            or studio_id(r, KNOWLEDGE_IDS) in ids
        ]

    # --------------------------------------------------------
    # Original guided practical lessons
    # --------------------------------------------------------

    elif section == "guided":

        ids = set()

        for key in refined:

            ids |= linked_ids(
                "guided_category_links",
                "refined_category_id",
                key,
                GUIDED_IDS
            )

        records = [

            r for r in studio_data(
                "guided_lessons"
            )

            if category_match(r)
            or studio_id(r, GUIDED_IDS) in ids
        ]

    else:

        raise HTTPException(400, "Invalid content section")

    if section == "museum":

        records.sort(
            key=lambda r: (
                not bool(source_url(r)),
                not bool(
                    r.get("display_title")
                    or r.get("title")
                    or r.get("artwork_title")
                )
            )
        )

    if q.strip():

        search = q.strip().lower()

        records = [

            r for r in records

            if search in json.dumps(
                r, ensure_ascii=False, default=str
            ).lower()
        ]

    offset = max(offset, 0)
    limit = min(max(limit, 1), 60)

    return {
        "total": len(records),
        "offset": offset,
        "limit": limit,
        "records": records[offset:offset + limit]
    }


app.mount(
    "/static",
    StaticFiles(directory=BASE / "static"),
    name="static"
)



# FINAL_ARTWORK_INTEGRATION_V26

TABLES.update([
    "visual_assets",
    "selected_artwork",
    "collection_subcategories",
    "taxonomy_mapping"
])

_original_studio_content_v26 = studio_content


def _v26_ids(row, field):

    value = row.get(field)

    if value is None:
        return set()

    if not isinstance(value, (list, tuple, set)):
        value = [value]

    return {str(x) for x in value}


def studio_content(
    scope,
    category_id,
    section,
    offset=0,
    limit=24,
    q=""
):

    if section != "artwork":

        return _original_studio_content_v26(
            scope,
            category_id,
            section,
            offset=offset,
            limit=limit,
            q=q
        )

    cid = str(category_id)

    rows = studio_data("selected_artwork")

    refined = set()

    if scope == "collection":

        refined = {

            str(x.get("refined_category_id"))

            for x in studio_data(
                "collection_subcategories"
            )

            if str(x.get("collection_id")) == cid
        }

    elif scope == "original":

        refined = {

            str(x.get("refined_category_id"))

            for x in studio_data(
                "taxonomy_mapping"
            )

            if str(
                x.get("original_category_id")
            ) == cid
        }

    def relevant(row):

        if scope == "all":
            return True

        rids = _v26_ids(
            row, "refined_category_ids"
        )

        if scope == "refined":
            return cid in rids

        if scope == "original":

            return (

                cid in _v26_ids(
                    row, "original_category_ids"
                )

                or bool(rids & refined)
            )

        if scope == "collection":

            return (

                cid in _v26_ids(
                    row, "collection_ids"
                )

                or bool(rids & refined)
            )

        return False

    records = [

        dict(row)

        for row in rows

        if relevant(row)
    ]

    if q.strip():

        term = q.strip().lower()

        records = [

            row for row in records

            if term in json.dumps(
                row, default=str
            ).lower()
        ]

    records.sort(

        key=lambda row: (

            not bool(
                row.get("website_asset_path")
            ),

            not bool(
                row.get("manual_selection")
            )
        )
    )

    total = len(records)

    # Preserve the original API response structure.

    result = _original_studio_content_v26(

        scope,
        category_id,
        section,
        offset=0,
        limit=1,
        q=""
    )

    for key, value in list(result.items()):

        if isinstance(value, list):

            if key in (
                "items", "records", "results", "data"
            ):

                result[key] = records[
                    offset:offset+limit
                ]

    result["total"] = total
    result["offset"] = offset
    result["limit"] = limit

    if "has_more" in result:

        result["has_more"] = (
            offset + limit < total
        )

    return result



# FINAL_EDUCATIONAL_INTEGRATION_V28

TABLES.update([
    "website_starter_guides",
    "learning_resources",
    "learning_category_links"
])

_previous_studio_content_v28 = studio_content


def _v28_values(row, fields):

    result = set()

    for field in fields:

        value = row.get(field)

        if value is None:
            continue

        if not isinstance(
            value, (list, tuple, set)
        ):

            value = [value]

        result.update(
            str(x) for x in value
            if x is not None
        )

    return result


def _v28_url(row):

    for field in [

        "resource_url",
        "canonical_url",
        "lesson_url",
        "tutorial_url",
        "source_url",
        "source_page",
        "reference_url",
        "youtube_url",
        "video_url",
        "external_url",
        "resource_link",
        "url"
    ]:

        value = row.get(field)

        if isinstance(value, str):

            if value.startswith((
                "https://",
                "http://",
                "/static/"
            )):

                return value

    return ""


def _v28_records(response):

    for key in [
        "items", "records", "results", "data"
    ]:

        if isinstance(
            response.get(key), list
        ):

            return key, response[key]

    raise ValueError(
        "Unknown API response structure"
    )


@lru_cache(maxsize=150)

def _v28_linked_learning(
    scope,
    category_id
):

    cid = str(category_id)

    refined = set()
    original = set()
    collections = set()

    if scope == "refined":
        refined.add(cid)

    elif scope == "original":

        original.add(cid)

        for row in studio_data(
            "taxonomy_mapping"
        ):

            if cid in _v28_values(row, [
                "original_category_id"
            ]):

                refined.update(
                    _v28_values(row, [
                        "refined_category_id"
                    ])
                )

    elif scope == "collection":

        collections.add(cid)

        for row in studio_data(
            "collection_subcategories"
        ):

            if cid in _v28_values(row, [
                "collection_id"
            ]):

                refined.update(
                    _v28_values(row, [
                        "refined_category_id"
                    ])
                )

    def category_match(row):

        if scope == "all":
            return True

        return bool(

            refined & _v28_values(row, [
                "refined_category_id",
                "refined_category_ids"
            ])

            or original & _v28_values(row, [
                "original_category_id",
                "original_category_ids"
            ])

            or collections & _v28_values(row, [
                "collection_id",
                "collection_ids"
            ])
        )

    uid_fields = [

        "resource_uid",
        "learning_resource_uid",
        "resource_id"
    ]

    resource_ids = set()

    for link in studio_data(
        "learning_category_links"
    ):

        if category_match(link):

            resource_ids.update(
                _v28_values(link, uid_fields)
            )

    result = []

    for item in studio_data(
        "learning_resources"
    ):

        relevant = (

            category_match(item)

            or bool(

                resource_ids

                & _v28_values(
                    item, uid_fields
                )
            )
        )

        if not relevant:
            continue

        url = _v28_url(item)

        if not url:
            continue

        row = dict(item)

        row["source_url"] = url
        row["resource_url"] = url

        title = (

            row.get("display_title")

            or row.get("resource_title")

            or row.get("lesson_title")

            or row.get("tutorial_title")

            or row.get("title")
        )

        if title:
            row["display_title"] = title

        result.append(row)

    return result


def studio_content(

    scope,
    category_id,
    section,
    offset=0,
    limit=24,
    q=""
):

    if section != "learning":

        return _previous_studio_content_v28(

            scope,
            category_id,
            section,

            offset=offset,
            limit=limit,
            q=q
        )

    # Preserve the existing learning results.

    result = _previous_studio_content_v28(

        scope,
        category_id,
        section,

        offset=0,
        limit=10000,
        q=""
    )

    key, existing = _v28_records(result)

    records = list(existing)

    total_existing = int(
        result.get("total", len(records))
    )

    # Recover further pages if the existing API
    # applies its own result limit.

    while len(records) < total_existing:

        page = _previous_studio_content_v28(

            scope,
            category_id,
            section,

            offset=len(records),
            limit=10000,
            q=""
        )

        _, more = _v28_records(page)

        if not more:
            break

        records.extend(more)

    # Add resources using actual Gold relationships.

    records.extend(

        _v28_linked_learning(
            scope, str(category_id)
        )
    )

    # Add original guides only to their assigned
    # categories. Do not place them in a new category.

    for guide in studio_data(
        "website_starter_guides"
    ):

        if (

            scope == guide.get("scope")

            and str(category_id)

            == str(guide.get("category_id"))
        ):

            records.append(guide)

    # Deduplicate the merged educational records.

    unique = {}

    for row in records:

        identifier = (

            _v28_url(row)

            or str(row.get("resource_uid") or "")

            or json.dumps(
                row,
                sort_keys=True,
                default=str
            )
        )

        if identifier not in unique:

            unique[identifier] = row

    records = list(unique.values())

    if q.strip():

        query = q.strip().lower()

        records = [

            row for row in records

            if query in json.dumps(
                row, default=str
            ).lower()
        ]

    total = len(records)

    result[key] = records[
        offset:offset+limit
    ]

    result["total"] = total
    result["offset"] = offset
    result["limit"] = limit

    if "has_more" in result:

        result["has_more"] = (
            offset + limit < total
        )

    return result


# FINAL_HTTP_ROUTE_V34
@app.get("/api/studio/{scope}/{category_id}/{section}")
def studio_http(scope: str, category_id: int, section: str, offset: int = 0, limit: int = 24, q: str = ""):
    if scope not in ("collection", "original", "refined", "all"):
        raise HTTPException(400, "Invalid category scope")
    if section not in ("artwork", "catalog", "museum", "learning", "knowledge", "guided"):
        raise HTTPException(400, "Invalid content section")
    return studio_content(scope, category_id, section, offset=max(0,offset), limit=min(60,max(1,limit)), q=q)


# PUBLIC_PRESENTATION_V36
import re as _public_re
from starlette.responses import Response as _PublicResponse
_public_raw_read_data = read_data
_public_config = _public_raw_read_data('public_safety_v36')
_public_pattern = _public_re.compile(_public_config['pattern'], _public_re.I)
_public_bad_ids = set(_public_config['blocked_ids'])
_public_bad_paths = set(_public_config['blocked_paths'])
_public_filtered = {'visual_assets','selected_artwork','approved_gallery','original_assets','artwork_discovery','museum_discovery','learning_resources','educational_projects','painting_lessons','tutorial_directory','video_catalog','guided_lessons','knowledge_topics','website_starter_guides'}
def _public_ok(row):
    text=' '.join(str(row.get(k,'')) for k in _public_config['fields']).replace('_',' ').replace('%20',' ')
    return not (_public_pattern.search(text) or str(row.get('artwork_uid')) in _public_bad_ids or row.get('website_asset_path') in _public_bad_paths)
@lru_cache(maxsize=40)
def read_data(name):
    rows=_public_raw_read_data(name)
    if name in _public_filtered and isinstance(rows,list):
        rows=[r for r in rows if isinstance(r,dict) and _public_ok(r)]
        # Never display unreviewed remote image URLs. Metadata remains searchable.
        if name in ('artwork_discovery','museum_discovery'):
            rows=[{k:v for k,v in r.items() if k not in ('website_asset_path','image_url','thumbnail_url','image_reference','image_path','local_image_path')} for r in rows]
    return rows

@app.middleware('http')
async def block_excluded_artwork(request, call_next):
    if request.url.path in _public_bad_paths:
        return _PublicResponse(status_code=404)
    return await call_next(request)

_public_previous_content=studio_content
@lru_cache(maxsize=150)
def _public_equivalents(scope,cid):
    entries=[]
    for sc,table,key in [('collection','collections','collection_id'),('original','original_categories','original_category_id'),('refined','categories','refined_category_id')]:
        for r in studio_data(table):
            if r.get('public_canonical_scope')==scope and str(r.get('public_canonical_id'))==str(cid):
                pair=(sc,int(r[key]))
                if pair!=(scope,int(cid)): entries.append(pair)
    return entries

def studio_content(scope,category_id,section,offset=0,limit=24,q=''):
    # Merge the equivalent parent routes for smaller educational and selected-artwork sections.
    # Keep broad catalog and museum browsing paginated; their global search remains accessible.
    equiv=_public_equivalents(scope,category_id) if section in ('artwork','learning','knowledge','guided') else []
    if not equiv:
        return _public_previous_content(scope,category_id,section,offset=offset,limit=limit,q=q)
    records=[]; seen=set()
    for sc,cid in [(scope,category_id)]+equiv:
        start=0
        while True:
            response=_public_previous_content(sc,cid,section,offset=start,limit=60,q=q)
            page=response.get('records',[])
            for r in page:
                key=_v28_url(r) if section=='learning' else ''
                key=key or studio_id(r,ART_IDS+LEARNING_IDS+KNOWLEDGE_IDS+GUIDED_IDS) or json.dumps(r,sort_keys=True,default=str)
                if key not in seen and _public_ok(r):
                    seen.add(key); records.append(r)
            start+=len(page)
            if not page or start>=response.get('total',0): break
    if section=='artwork': records.sort(key=lambda r:not bool(r.get('website_asset_path')))
    return {'total':len(records),'offset':offset,'limit':limit,'records':records[offset:offset+limit]}



# BEGIN ORIGINAL_PRACTICE_GUIDES_V43
import json as _json43
from pathlib import Path as _Path43
_dir43=_Path43(__file__).resolve().parent/'data'
_guides43=_json43.loads((_dir43/'website_practice_guides_v43.json').read_text(encoding='utf-8'))
_audit43=_json43.loads((_dir43/'website_public_cover_audit_v36.json').read_text(encoding='utf-8'))
_alias43={(str(r['scope']),str(r['category_id'])):(str(r['canonical_scope']),str(r['canonical_id'])) for r in _audit43}
_guides_by_key43={(str(r['canonical_scope']),str(r['canonical_id'])):r for r in _guides43}
_pre_guides43=studio_content

def studio_content(scope,category_id,section,offset=0,limit=24,q=''):
    if section!='learning':
        return _pre_guides43(scope,category_id,section,offset=offset,limit=limit,q=q)
    k=(str(scope),str(category_id)); r=_guides_by_key43.get(_alias43.get(k,k))
    extra=[]
    if r:
        hay=' '.join(str(r.get(f,'')) for f in ('title','description','materials','techniques','category_name','resource_type','source_name')).casefold()
        if not str(q or '').strip() or str(q).strip().casefold() in hay: extra=[r]
    if not extra:
        return _pre_guides43(scope,category_id,section,offset=offset,limit=limit,q=q)
    first=extra[offset:offset+limit]
    remaining=max(0,limit-len(first)); oldoffset=max(0,offset-len(extra))
    old=_pre_guides43(scope,category_id,section,offset=oldoffset,limit=max(1,remaining),q=q)
    return dict(old,total=int(old['total'])+len(extra),offset=offset,limit=limit,records=first+old['records'][:remaining])
# END ORIGINAL_PRACTICE_GUIDES_V43

if __name__ == "__main__":

    uvicorn.run(
        app,
        host="0.0.0.0",
        port=int(
            os.environ.get(
                "DATABRICKS_APP_PORT", "8000"
            )
        )
    )

