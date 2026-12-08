const h = React.createElement;
const {useState, useEffect} = React;

const names = [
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
    "approved_gallery",
    "visual_assets",
    "taxonomy_mapping",
    "guided_video_links",
    "external_video_links",
    "video_catalog",
    "tutorial_artwork_references",
    "website_starter_guides"
];

function pick(obj, keys, fallback="") {

    for (const key of keys) {

        if (
            obj &&
            obj[key] !== null &&
            obj[key] !== undefined &&
            obj[key] !== ""
        ) return obj[key];
    }

    return fallback;
}

function titleOf(x) {

    return String(pick(x, [
        "display_title",
        "artwork_title",
        "lesson_title",
        "resource_title",
        "guided_lesson_title",
        "knowledge_topic_title",
        "topic_title",
        "collection_name",
        "category_name",
        "original_category_name",
        "artwork_title",
        "module_name",
        "module_title",
        "title"
    ], "Learning resource"));
}

function idOf(x) {

    return String(pick(x, [
        "guided_lesson_uid",
        "learning_project_uid",
        "lesson_uid",
        "resource_uid",
        "artwork_uid",
        "topic_uid",
        "knowledge_topic_uid",
        "collection_id",
        "refined_category_id",
        "original_category_id"
    ], titleOf(x)));
}

function urlOf(x) {
    for(const field of ["lesson_url","tutorial_url","resource_url","canonical_url","source_url","video_url","video_link","youtube_url","source_page","external_url","resource_link","reference_url","object_url","artwork_url","url"]) {
        const v=x?.[field];
        if(typeof v==="string" && (/^https?:\/\//i.test(v)||/^\/static\//.test(v))) return v;
    }
    return "";
}

function list(value) {

    if (Array.isArray(value)) return value;

    if (typeof value === "string" && value)
        return [value];

    return [];
}

function readable(value) {

    if (typeof value === "string") return value;

    if (!value) return "";

    if (typeof value !== "object")
        return String(value);

    return String(pick(value, [
        "material_name",
        "name",
        "description",
        "instruction",
        "text",
        "title",
        "label",
        "color_name"
    ], Object.values(value).join(" — ")));
}

function savedValue(key, fallback) {

    try {
        return JSON.parse(
            localStorage.getItem(key)
        ) ?? fallback;
    } catch {
        return fallback;
    }
}



// STUDIO_CONTENT_BROWSER_V3

// Consolidated category learning experience
const studioProfiles = [
 [/watercolou?r|wash & blending/i, 'Transparent washes, controlled water and layered color.', ['Watercolor paints','Round brushes','Cold-pressed watercolor paper','Water jar'], ['Wet-on-wet: dampen paper before adding pigment.','Graded wash: gradually dilute the pigment.','Glazing: let each wash dry before layering.'], ['#365e83','#8caea4','#d9b86f','#b96e80'], 'Paint three small washes, then combine them in a botanical study.'],
 [/graphite|pencil drawing|sketch|perspective|figure|gesture/i, 'Develop accurate shapes, proportions and values through observation.', ['Graphite pencils','Drawing paper','Kneaded eraser','Ruler'], ['Block in large shapes with light lines.','Compare proportions and negative spaces.','Build values with layered marks.'], ['#e6dfd5','#aaa49b','#6e6860','#302c29'], 'Draw an object from observation using five distinct values.'],
 [/charcoal/i, 'Build expressive tonal drawings with soft and hard edges.', ['Charcoal sticks','Charcoal pencil','Drawing paper','Kneaded eraser'], ['Block in broad shadows.','Lift highlights with an eraser.','Refine edges and contrast.'], ['#eee8dd','#b6afa4','#706b65','#292725'], 'Draw a simple still life with a single light source.'],
 [/colored pencil|coloured pencil/i, 'Layer dry color to create smooth transitions and detailed forms.', ['Colored pencils','Drawing paper','Sharpener','Eraser'], ['Begin with light pressure.','Layer related colors.','Burnish selected highlights.'], ['#bc6c78','#d8ae65','#6e9673','#6386a3'], 'Draw a leaf with three overlapping colors.'],
 [/acrylic|painting$|gouache|oil painting|tempera|palette.knife|impasto|texture|fluid|pour/i, 'Explore composition, color relationships and controlled paint application.', ['Suitable paint for this medium','Compatible painting surface','Brush or appropriate painting tool','Palette'], ['Plan a small composition and value study.','Test color mixtures on a scrap surface.','Build the main shapes, then refine focal details.'], ['#294b72','#d4a75d','#b96d76','#748c68'], 'Create a small study with a limited palette; follow the medium-specific tutorial for handling and drying.'],
 [/ink|calligraphy|lettering|line art|hatching|stippling/i, 'Practice deliberate marks, contrast and rhythm.', ['Suitable ink or pen','Smooth paper','Pencil','Ruler'], ['Practice marks on scrap paper.','Vary spacing, direction and pressure where the tool permits.','Build a small composition with a clear focal point.'], ['#eee7d8','#a8a09a','#665b53','#252b32'], 'Create a small mark-making sampler.'],
 [/pastel|chalk/i, 'Develop soft color transitions and strong tonal shapes.', ['Pastels appropriate to the technique','Pastel paper','Scrap paper','Protective work surface'], ['Block in the largest color areas.','Layer color without overworking the surface.','Add selective highlights and edges.'], ['#d7a4b7','#a5a4c7','#e2c184','#739a91'], 'Make a small landscape color study.'],
 [/marker/i, 'Use controlled strokes and layered color in illustration.', ['Markers','Marker paper','Pencil','Fineliner'], ['Test colors on scrap paper.','Start with the lightest color.','Add darker accents and outlines.'], ['#e5aa56','#d87b70','#588c94','#536e91'], 'Illustrate a flower or simple object with three colors.'],
 [/thread|string|fabric|embroidery/i, 'Explore decorative patterns through textile and thread arrangements.', ['Suitable fabric or backing','Thread','Appropriate needle or craft tool','Pattern template'], ['Plan the motif.','Test a small section of the technique.','Build the pattern gradually and secure the ends.'], ['#b65c63','#e5c98a','#698b70','#577d95'], 'Create a small floral or geometric motif.'],
 [/collage|paper|iris folding|mosaic/i, 'Arrange shapes, layers and textures into a balanced composition.', ['Colored paper','Backing card','Scissors','Glue or tape'], ['Plan a simple arrangement.','Prepare and arrange the shapes before attaching.','Refine overlap and contrast.'], ['#d8a56f','#a85f79','#739b8a','#e8d6a8'], 'Make a small composition with five paper colors.'],
 [/digital|pixel|glitch/i, 'Explore digital composition, layers and color.', ['Digital drawing or editing application','Canvas or grid','Input device','Original or licensed reference'], ['Set the canvas size.','Block in shapes on separate layers.','Refine details and export a copy.'], ['#524f93','#4d9a9d','#e2a35e','#d8789c'], 'Create a small digital study with a limited palette.'],
 [/pattern|mandala|geometric|doodle|zentangle/i, 'Develop visual rhythm through repetition and variation.', ['Paper','Pencil','Ruler or compass','Suitable drawing or painting medium'], ['Divide the surface into sections.','Repeat a simple motif.','Vary spacing and color while keeping balance.'], ['#b75d7b','#e0a75c','#568f88','#525c99'], 'Design a repeating motif in a small square.']
];
function StudioContent({scope,cid,renderResource,renderGuided,studioData}) {
 const [tab,setTab]=useState(scope==='all'?'artwork':'overview');
 const [result,setResult]=useState(null), [overview,setOverview]=useState(null), [error,setError]=useState('');
 const [offset,setOffset]=useState(0), [query,setQuery]=useState(''), [search,setSearch]=useState(''), [level,setLevel]=useState('All');
 const [checked,setChecked]=useState({});
 const tabs=[['overview','Learning overview'],['learning','Tutorials & Learning'],['knowledge','Materials & Techniques'],['guided','Guided Projects'],['artwork','Selected Artwork'],['catalog','Dataset Examples'],['museum','Museum Inspiration']];
 const get=(section,o=0,q='')=>fetch(`/api/studio/${scope}/${cid}/${section}?offset=${o}&q=${encodeURIComponent(q)}`).then(r=>{if(!r.ok)throw Error(`Unable to load ${section} (${r.status})`);return r.json()});
 useEffect(()=>{let active=true;setResult(null);setError('');if(tab==='overview'){setOverview(null);Promise.all(['artwork','learning','knowledge','guided'].map(t=>get(t))).then(v=>{if(active)setOverview(Object.fromEntries(['artwork','learning','knowledge','guided'].map((t,i)=>[t,v[i]])))}).catch(e=>{if(active)setError(e.message)});}else{get(tab,offset,search).then(v=>{if(active)setResult(v)}).catch(e=>{if(active)setError(e.message)});}return()=>{active=false}},[scope,cid,tab,offset,search]);
 const change=t=>{setTab(t);setOffset(0);setQuery('');setSearch('');setLevel('All')};
 const heading=(s,child)=>h('section',{className:'studio-section'},h('h2',null,s),child);
 const safeLink=v=>typeof v==='string'&&(/^https?:\/\//i.test(v)||/^\/static\//.test(v))?v:'';
 function art(row,i){const name=titleOf(row), image=row.website_asset_path, link=safeLink(urlOf(row)||pick(row,['object_url','artwork_url','reference_url']));return h('article',{className:'card discovery-card',key:i},image&&h('img',{src:image,alt:name,loading:'lazy'}),h('div',{className:'card-body'},h('h3',null,name),h('p',null,readable(pick(row,['display_creator','artist_name','artist','creator'],'Creator not recorded'))),h('small',null,readable(pick(row,['medium','medium_display','source_name','museum_name'],''))),row.artwork_provenance&&h('small',null,row.artwork_provenance),row.license&&h('small',null,safeLink(row.license_url)?h('a',{href:row.license_url,target:'_blank',rel:'noopener noreferrer'},row.license):row.license),row.credit&&h('small',null,readable(row.credit)),link&&h('a',{href:link,target:'_blank',rel:'noopener noreferrer'},'View source ↗')))}
 function knowledge(row,i){return h('article',{className:'panel',key:i},h('h3',null,titleOf(row)),...[["Overview",['topic_description','description','overview','summary']],['Materials',['materials','materials_list','required_materials']],['Key concepts',['concepts','key_concepts']],['Learning steps',['learning_steps','steps']],['Practice',['practice_exercises','practice_exercise','exercise']],['Tips',['tips','learning_tips']]].map(([label,keys])=>{let a=list(pick(row,keys,[]));return a.length?h('div',{key:label},h('h4',null,label),...a.map((v,j)=>h('p',{key:j},readable(v)))):null}))}
 const rows=result?.records||[];
 const categoryRow=scope==='collection'?(studioData?.collections||[]).find(x=>String(x.collection_id)===String(cid)):scope==='original'?(studioData?.original_categories||[]).find(x=>String(x.original_category_id)===String(cid)):(studioData?.categories||[]).find(x=>String(x.refined_category_id)===String(cid));
 const categoryName=categoryRow?titleOf(categoryRow):''; const categoryCover=categoryRow?.website_cover_path;
 const profile=studioProfiles.find(p=>p[0].test(categoryName||''));
 const overRows=t=>overview?.[t]?.records||[];
 const materials=[...new Set([...overRows('learning'),...overRows('knowledge'),...overRows('guided')].flatMap(r=>list(pick(r,['materials','materials_list','required_materials'],[]))).map(readable).filter(Boolean))].slice(0,16);
 const starter=overRows('learning').find(r=>r.provenance==='Project-authored supplementary content');
 const supplies=materials.length?materials:(profile?.[2]||[]);
 return h('section',{className:'section studio-learning'},h('h2',null,'Explore and learn'),h('div',{className:'learning-tabs'},...tabs.filter(([t])=>scope!=='all'||t!=='overview').map(([t,label])=>h('button',{key:t,className:tab===t?'':'secondary',onClick:()=>change(t)},label))),error&&h('div',{className:'panel',role:'alert'},error,h('p',null,'Try another section or reload the page.')),
 tab==='overview'&&(!overview&&!error?h('p',null,'Loading category learning content…'):overview&&h(React.Fragment,null,
 profile&&h('div',{className:'panel studio-intro'},h('span',{className:'eyebrow'},'PROJECT-AUTHORED LEARNING NOTES'),h('h3',null,profile[1]),h('p',null,profile[4])),
 heading('Artwork examples',overRows('artwork').some(r=>r.website_asset_path)?h('div',{className:'grid'},...overRows('artwork').filter(r=>r.website_asset_path).slice(0,6).map(art)):h('div',{className:'panel'},categoryCover&&h('img',{className:'studio-example',src:categoryCover,alt:'Category cover'}),h('p',null,'No selected artwork image is available for this category. The cover is a representative visual; browse linked records for more examples.'))),
 supplies.length>0&&heading('Materials and supplies',h(React.Fragment,null,h('p',{className:'muted'},materials.length?'From available learning records; confirm requirements for your chosen lesson.':'Suggested introductory supplies — project-authored.'),h('div',{className:'studio-supplies'},...supplies.map((m,i)=>h('label',{className:'studio-supply',key:i},h('span',{'aria-hidden':true,className:'studio-tool'},/paper|card|canvas/i.test(m)?'▤':/brush|pen|pencil/i.test(m)?'✎':/paint|color|ink/i.test(m)?'◉':'◇'),h('input',{type:'checkbox',checked:!!checked[m],onChange:e=>setChecked(old=>({...old,[m]:e.target.checked}))}),m))))),
 starter&&heading('Beginner practice guide',h('div',{className:'panel'},h('p',null,starter.description),h('ol',null,...list(starter.practice_steps).map((v,i)=>h('li',{key:i},readable(v)))),h('p',null,starter.exercise),h('a',{href:starter.resource_url},'Open complete guide'))),
 profile&&!starter&&heading('Practice techniques and palette',h('div',{className:'panel'},h('ol',null,...profile[3].map((s,i)=>h('li',{key:i},s))),h('p',null,'Suggested practice palette (not extracted from artwork):'),h('div',{className:'studio-palette'},...profile[4].map(c=>h('div',{key:c},h('span',{style:{background:c}}),h('small',null,c)))),h('p',null,profile[5]))),
 overRows('guided').length>0&&heading('Guided projects',renderGuided(overRows('guided').slice(0,6))),
 overRows('learning').length>0&&heading('Practical tutorials and video links',h(React.Fragment,null,...overRows('learning').slice(0,6).map(renderResource),h('button',{onClick:()=>change('learning')},`Browse all ${overview.learning.total} learning records`))),
 overRows('knowledge').length>0&&heading('Materials and technique knowledge',h(React.Fragment,null,...overRows('knowledge').slice(0,2).map(knowledge),h('button',{className:'secondary',onClick:()=>change('knowledge')},'Explore all knowledge topics'))),
 heading('More discovery and inspiration',h('div',{className:'controls'},h('button',{className:'secondary',onClick:()=>change('artwork')},'Selected artwork'),h('button',{className:'secondary',onClick:()=>change('catalog')},'Dataset examples'),h('button',{className:'secondary',onClick:()=>change('museum')},'Museum inspiration'))))),
 tab!=='overview'&&h(React.Fragment,null,h('form',{className:'controls',onSubmit:e=>{e.preventDefault();setOffset(0);setSearch(query)}},h('input',{className:'search',value:query,placeholder:'Search this section…',onChange:e=>setQuery(e.target.value)}),h('button',{type:'submit'},'Search')),tab==='learning'&&h('label',null,'Difficulty on this page ',h('select',{value:level,onChange:e=>setLevel(e.target.value)},...['All','Beginner','Intermediate','Advanced','Unspecified'].map(x=>h('option',{key:x},x)))),!result&&!error&&h('p',null,'Loading connected data…'),result&&h('p',{className:'muted'},`${result.total.toLocaleString()} matching records`),tab==='museum'&&h('p',{className:'muted'},'Historical discovery candidates from existing Gold relationships; not individually verified or necessarily exact-medium matches. Source links open original records.'),tab==='learning'&&h('div',null,...rows.filter(r=>level==='All'||String(pick(r,['difficulty_level','difficulty','display_difficulty'],'Unspecified')).toLowerCase()===level.toLowerCase()).map(renderResource)),tab==='guided'&&renderGuided(rows),tab==='knowledge'&&h('div',null,...rows.map(knowledge)),['artwork','catalog','museum'].includes(tab)&&h('div',{className:'grid'},...rows.map(art)),result&&result.total===0&&h('div',{className:'panel'},'No linked records in this section. Other sections may contain relevant learning content.'),result&&result.total>0&&h('div',{className:'controls'},h('button',{className:'secondary',disabled:offset===0,onClick:()=>setOffset(Math.max(0,offset-24))},'Previous'),h('span',null,`${offset+1}–${Math.min(offset+24,result.total)} of ${result.total}`),h('button',{disabled:offset+24>=result.total,onClick:()=>setOffset(offset+24)},'Next'))));
}


function App() {

    const [data, setData] = useState(null);
    const [error, setError] = useState("");
    const [page, setPage] = useState("Home");

    const [collection, setCollection] =
        useState(null);

    const [category, setCategory] =
        useState(null);

    const [lesson, setLesson] =
        useState(null);

    const [query, setQuery] = useState("");
    const [difficulty, setDifficulty] =
        useState("All");

    const [limit, setLimit] = useState(24);

    const [bookmarks, setBookmarks] =
        useState(savedValue("art_bookmarks", []));

    const [interests, setInterests] =
        useState(savedValue("art_interests", []));

    const [progress, setProgress] =
        useState(savedValue("art_progress", {}));

    const [materialChecks, setMaterialChecks] =
        useState({});

    useEffect(() => {

        Promise.all(
            names.map(async name => {

                const res = await fetch(
                    `/api/data/${name}`
                );

                if (!res.ok)
                    throw Error(name);

                return [name, await res.json()];
            })
        ).then(rows => {

            setData(Object.fromEntries(rows));

        }).catch(err => {

            setError(
                "Unable to load application data: " +
                err.message
            );
        });

    }, []);

    useEffect(() => {
        localStorage.setItem(
            "art_bookmarks",
            JSON.stringify(bookmarks)
        );
    }, [bookmarks]);

    useEffect(() => {
        localStorage.setItem(
            "art_interests",
            JSON.stringify(interests)
        );
    }, [interests]);

    useEffect(() => {
        localStorage.setItem(
            "art_progress",
            JSON.stringify(progress)
        );
    }, [progress]);

    function navigate(name) {

        setPage(name);
        setQuery("");
        setDifficulty("All");
        setLimit(24);
        window.scrollTo(0,0);
    }

    function toggleBookmark(item) {

        const id = idOf(item);

        setBookmarks(old =>
            old.some(x => x.id === id)
                ? old.filter(x => x.id !== id)
                : [...old, {
                    id,
                    title: titleOf(item),
                    url: urlOf(item)
                }]
        );
    }

    function toggleInterest(name) {

        setInterests(old =>
            old.includes(name)
                ? old.filter(x => x !== name)
                : [...old, name]
        );
    }

    function openLesson(item) {

        setLesson(item);
        navigate("Lesson");
    }

    function openCollection(item) {

        setCollection(item);
        navigate("Collection");
    }

    function openCategory(item) {
        // PUBLIC_CATEGORY_NAVIGATION_V36
        const rid=item.refined_category_id, oid=item.original_category_id;
        const row=rid!=null ? (data.categories||[]).find(x=>String(x.refined_category_id)===String(rid)) : (data.original_categories||[]).find(x=>String(x.original_category_id)===String(oid));
        const sc=row?.public_canonical_scope, id=row?.public_canonical_id;
        if(sc==='collection') {
            const target=(data.collections||[]).find(x=>String(x.collection_id)===String(id));
            if(target){openCollection(target);return;}
        }
        if(sc==='original') {
            const target=(data.original_categories||[]).find(x=>String(x.original_category_id)===String(id));
            if(target){setCategory(target);navigate("Category");return;}
        }
        setCategory(row||item);navigate("Category");
    }

    if (error)
        return h("div", {className:"loading"}, error);

    if (!data)
        return h("div", {className:"loading"},
            "Loading your creative studio..."
        );

    const assets = data.original_assets;

    function assetByTitle(text) {

        const row = assets.find(x =>
            titleOf(x).toLowerCase().includes(
                text.toLowerCase()
            )
        );

        return row?.website_asset_path || "";
    }

    function assetForLesson(item) {

        const text = JSON.stringify(item).toLowerCase();

        const row = assets.find(x =>
            text.includes(
                String(x.artwork_uid).toLowerCase()
            ) ||
            text.includes(
                titleOf(x).toLowerCase()
            )
        );

        if (row) return row.website_asset_path;

        const rules = [
            ["sunset","Golden Ocean Sunset"],
            ["northern lights","Aurora over Mountains"],
            ["aurora","Aurora over Mountains"],
            ["galaxy","Cosmic Purple Galaxy"],
            ["fluid","Turquoise and Gold Waves"],
            ["mandala","Colorful Mandala"],
            ["peon","Textured Pink Peonies"]
        ];

        for (const [key,name] of rules)
            if (text.includes(key))
                return assetByTitle(name);

        return "";
    }




    function collectionImage(name) {

        return data.collections.find(
            x => titleOf(x) === name
        )?.website_cover_path || "";
    }

    
function categoryImage(item) {

    if (!item) return "";

    if (item.website_cover_path) {

        return item.website_cover_path;
    }

    const rid = item.refined_category_id;
    const oid = item.original_category_id;

    const found = rid != null

        ? (data.categories || []).find(

            x => String(x.refined_category_id)
                === String(rid)
        )

        : (data.original_categories || []).find(

            x => String(x.original_category_id)
                === String(oid)
        );

    return found?.website_cover_path || "";
}


    function cover(image, name) {

        if (!image) return null;
        if(image.startsWith('/static/category_labels/')) return h('figure',{className:'art-figure category-label'},h('img',{src:image,alt:name+' — real artwork not yet available',loading:'lazy'}),h('figcaption',null,'Real artwork not yet available'));


        // FINAL_STUDY_LABEL_V23

        if (image.startsWith(
            "/static/category_covers/"
        )) {

            return h("figure",{
                className:"art-figure"
            },

                h("img",{
                    src:image,
                    alt:name+" — visual study",
                    loading:"lazy"
                }),

                h("figcaption",null,
                    "Project-authored visual study"
                )
            );
        }


        const asset = data.visual_assets.find(
            x => x.website_asset_path === image
        );

        return h("figure", {
            className:"art-figure"
        },

            h("img", {
                src:image,
                alt:name,
                loading:"lazy"
            }),

            (!asset && image && !image.startsWith("/static/category_covers/")) ? h("figcaption",null,"Representative category illustration") : asset && h("figcaption", null,

                asset.artwork_origin === "ai_generated"

                    ? "Original AI-assisted educational illustration"

                    : h(React.Fragment,null,

                        asset.display_creator ||
                            "Creator not recorded",

                        " · ",

                        asset.license_url

                            ? h("a",{
                                href:asset.license_url,
                                target:"_blank",
                                rel:"noopener noreferrer"
                            },asset.license)

                            : asset.license,

                        asset.source_page && h("a",{
                            href:asset.source_page,
                            target:"_blank",
                            rel:"noopener noreferrer"
                        }," · Source"),

                        asset.credit &&
                            h("span",null," · "+asset.credit)
                    )
            )
        );
    }

    const publicRenderedCategoryNames=new Set();
    function card(name, subtitle, image, action) {
        const currentParent=page==='Collection'?collection:page==='Category'?category:null;
        const normalizeName=v=>String(v||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
        if(currentParent && normalizeName(name)===normalizeName(titleOf(currentParent))) return null;
        if(["Explore","Collection","Category"].includes(page)) {
            const key=normalizeName(name);
            if(publicRenderedCategoryNames.has(key)) return null;
            publicRenderedCategoryNames.add(key);
        }


        return h("article", {className:"card", key:name},

            cover(image, name),

            h("div", {className:"card-body"},

                h("h3", null, name),

                h("p", {className:"muted"}, subtitle),

                h("button", {onClick:action}, "Explore")
            )
        );
    }

    function section(title, children) {

        return h("section", {className:"section"},
            h("h2", null, title),
            children
        );
    }

    const allExternal = [

        ...(data.website_starter_guides || []),
        ...data.educational_projects,
        ...data.painting_lessons,
        ...data.learning_resources.filter(
            x => urlOf(x)
        )

    ].filter((x,i,arr) => {

        const url = urlOf(x);

        return url &&
            arr.findIndex(y => urlOf(y) === url) === i;
    });

    function matches(item) {

        const text = JSON.stringify(item).toLowerCase();

        const level = String(pick(item, [
            "difficulty_level",
            "difficulty",
            "display_difficulty"
        ], "Unspecified"));

        return text.includes(query.toLowerCase()) &&
            (difficulty === "All" ||
             level.toLowerCase() === difficulty.toLowerCase());
    }



    // FINAL_VIDEO_CONNECTION_V21

    function videoLinksFor(item) {

        const fields = [
            "lesson_uid",
            "external_lesson_uid",
            "guided_lesson_uid",
            "learning_project_uid",
            "resource_uid"
        ];

        const ids = new Set(
            fields.map(k=>item[k])
                .filter(x=>x!=null)
                .map(String)
        );

        const relationships = [
            ...data.guided_video_links,
            ...data.external_video_links
        ].filter(row=>

            fields.some(k=>

                row[k]!=null &&
                ids.has(String(row[k]))
            )
        );

        const videoFields = [
            "video_uid",
            "video_id",
            "youtube_video_id",
            "candidate_video_uid"
        ];

        const urls = new Set(
            list(item.video_links)
                .filter(x=>typeof x==="string")
        );

        for(const link of relationships) {

            const direct = urlOf(link);

            if(direct) urls.add(direct);

            const videoIds = videoFields
                .map(k=>link[k])
                .filter(x=>x!=null)
                .map(String);

            const video = data.video_catalog.find(v=>

                videoFields.some(k=>

                    v[k]!=null &&
                    videoIds.includes(String(v[k]))
                )
            );

            if(video) {

                const url = pick(video,[
                    "youtube_url",
                    "video_url",
                    "video_link",
                    "source_url",
                    "url"
                ]);

                if(url) urls.add(url);
            }
        }

        return [...urls].filter(
            x=>/^https?:\/\//i.test(x)
        );
    }

    function tutorialReferenceCount(item) {

        const uid = idOf(item);
        const url = urlOf(item);

        return data.tutorial_artwork_references
            .filter(x=>

                String(x.lesson_uid)===uid

                || (url && x.lesson_url===url)

            ).length;
    }


    function resource(item) {

        const url = urlOf(item);

        const videoLinks = videoLinksFor(item);

        const materials = list(pick(item, [
            "materials",
            "materials_list",
            "required_materials"
        ], []));

        return h("article", {
            className:"resource",
            key:idOf(item) + url
        },

            h("h3", null, titleOf(item)),
            pick(item,["description","summary","lesson_description","resource_description"]) && h("p",{className:"resource-summary"},readable(pick(item,["description","summary","lesson_description","resource_description"]))),

            tutorialReferenceCount(item)>0 &&

                h("p",{className:"muted"},
                    "Illustrated tutorial available at the original source."
                ),


            h("p", {className:"muted"},

                pick(item, [
                    "source_name",
                    "primary_category"
                ], "External learning resource")
            ),

            h("span", {className:"tag"},
                pick(item, [
                    "difficulty_level",
                    "difficulty"
                ], "Difficulty unspecified")
            ),

            materials.length > 0 &&
                h("details", null,

                    h("summary", null, "Materials"),

                    h("ul", null,
                        materials.map((m,i) =>
                            h("li", {key:i}, readable(m))
                        )
                    )
                ),

            h("div", {className:"controls"},

                url && h("a", {
                    href:url,
                    target:"_blank",
                    rel:"noopener noreferrer"
                }, "Open original lesson ↗"),

                ...videoLinks.slice(0,2).map((url,i) =>
                    h("a", {
                        href:url,
                        key:i,
                        target:"_blank",
                        rel:"noopener noreferrer"
                    }, "Watch video ↗")
                ),

                h("button", {
                    className:"secondary",
                    onClick:()=>toggleBookmark(item)
                },

                    bookmarks.some(
                        x => x.id === idOf(item)
                    ) ? "Saved ✓" : "Save lesson"
                )
            )
        );
    }

    function resourceList(items) {

        const filtered = items.filter(matches);

        return h("div", null,

            h("div", {className:"controls"},

                h("input", {
                    className:"search",
                    placeholder:"Search lessons and techniques...",
                    value:query,
                    onChange:e=>{
                        setQuery(e.target.value);
                        setLimit(24);
                    }
                }),

                h("select", {
                    value:difficulty,
                    onChange:e=>setDifficulty(e.target.value)
                },

                    ...[
                        "All","Beginner",
                        "Intermediate","Advanced",
                        "Unspecified"
                    ].map(x =>
                        h("option", {key:x}, x)
                    )
                )
            ),

            h("p", {className:"muted"},
                `${filtered.length} matching resources`
            ),

            ...filtered.slice(0,limit).map(resource),

            filtered.length > limit &&
                h("button", {
                    onClick:()=>setLimit(limit+24)
                }, "Load more lessons"),

            filtered.length === 0 &&
                h("p", null,
                    "No matching resources. Try another filter."
                )
        );
    }

    function guidedCards(items) {

        return h("div", {className:"grid"},

            ...items.map(item => card(
                titleOf(item),

                pick(item, [
                    "difficulty_level",
                    "difficulty"
                ], "Guided lesson") + " · " +

                pick(item, [
                    "estimated_minutes",
                    "duration_minutes",
                    "estimated_duration_minutes"
                ], "") + " min",

                assetForLesson(item),

                ()=>openLesson(item)
            ))
        );
    }

    function home() {

        return h(React.Fragment, null,

            h("div", {className:"hero"},

                h("div", {className:"hero-copy"},

                    h("div", {className:"eyebrow"},
                        "DISCOVER · LEARN · CREATE"
                    ),

                    h("h1", null,
                        "Every artist begins somewhere."
                    ),

                    h("p", null,
                        "Explore painting, drawing and creative art. Learn new techniques and create at your own pace."
                    ),

                    h("button", {
                        onClick:()=>navigate("Explore")
                    }, "Explore art categories")
                ),

                h("img", {
                    className:"hero-image",
                    src:assetByTitle("Golden Ocean Sunset"),
                    alt:"Original AI-generated sunset illustration"
                })
            ),

            section(
                "What would you like to create?",

                h("div", {className:"grid"},

                    ...data.collections.map(x =>
                        card(
                            titleOf(x),

                            `${x.subcategory_count || 0} artistic subcategories`,

                            collectionImage(titleOf(x)),

                            ()=>openCollection(x)
                        )
                    )
                )
            ),


            // FINAL_HOME_PROJECTS_V21

            section("Explore more art forms",

                h("div",{className:"controls"},

                    ...data.original_categories
                        .filter(x=>
                            /thread|string/i.test(titleOf(x))
                        )
                        .map(x=>h("button",{
                            key:idOf(x),
                            onClick:()=>openCategory(x)
                        },titleOf(x))),

                    h("button",{
                        className:"secondary",
                        onClick:()=>navigate("Explore")
                    },"All 30 original categories")
                )
            ),

            section("Learn from art educators",

                h("div",null,

                    ...data.educational_projects

                        .filter(x=>
                            x.resource_type !== "lesson_directory"
                        )

                        .filter((x,i,arr)=>

                            arr.findIndex(y=>
                                y.primary_category===x.primary_category
                            )===i
                        )

                        .slice(0,6)

                        .map(resource)
                )
            ),

            section(
                "Start a guided creative project",
                guidedCards(data.guided_lessons)
            ),

            section(

                "Discover more artistic styles",

                h("button", {
                    onClick:()=>navigate("Explore")
                }, "Browse all 30 original categories")
            ),

            h("p", {className:"muted"},
                "Original project-generated illustrations are labeled educational examples. External artwork remains on its original source website."
            )
        );
    }

    function explore() {

        const categories = data.categories.filter(x =>
            titleOf(x).toLowerCase().includes(
                query.toLowerCase()
            )
        );

        return h(React.Fragment, null,

            h("h1", null, "Explore Art"),

            h("p", null,
                "Explore artistic mediums, subjects and techniques."
            ),

            h("input", {
                className:"search",
                placeholder:"Search art categories...",
                value:query,
                onChange:e=>setQuery(e.target.value)
            }),

            section("Featured collections",

                h("div", {className:"grid"},

                    ...data.collections.filter(x =>
                        titleOf(x).toLowerCase().includes(
                            query.toLowerCase()
                        )
                    ).map(x =>
                        card(
                            titleOf(x),
                            "Explore techniques and lessons",
                            collectionImage(titleOf(x)),
                            ()=>openCollection(x)
                        )
                    )
                )
            ),


            // FINAL_ORIGINAL_CARDS_V23

            section("All original art categories",

                h("div",{className:"grid"},

                    ...data.original_categories.filter(x=>!x.public_category_alias).map(x=>

                        card(
                            titleOf(x),
                            "Explore artistic mediums and lessons",
                            categoryImage(x),
                            ()=>openCategory(x)
                        )
                    )
                )
            ),


            // FINAL_REFINED_CARDS_V23

            section("All refined categories and techniques",

                h("div",{className:"grid"},

                    ...categories.map(x=>

                        card(
                            titleOf(x),
                            "Discover artwork and tutorials",
                            categoryImage(x),
                            ()=>openCategory(x)
                        )
                    )
                )
            )
        );
    }

    function collectionPage() {

        const ids = data.collection_subcategories
            .filter(x=>
                String(x.collection_id)===
                String(collection.collection_id)
            )
            .map(x=>String(x.refined_category_id));

        const cats = data.categories
            .filter(x=>
                ids.includes(
                    String(x.refined_category_id)
                )
            );

        return h(React.Fragment,null,

            h("button",{
                className:"secondary",
                onClick:()=>navigate("Explore")
            },"← All collections"),

            h("h1",null,titleOf(collection)),

            h("p",null,
                readable(pick(collection,[
                    "collection_description",
                    "description"
                ],"Discover artwork and learn artistic techniques."))
            ),

            h("button",{
                className:"secondary",
                onClick:()=>toggleInterest(
                    titleOf(collection)
                )
            },

                interests.includes(titleOf(collection))
                    ? "Following ✓"
                    : "Follow this category"
            ),

            section("Explore artistic mediums and techniques",

                h("div",{className:"grid"},

                    ...cats.map(x=>card(
                        titleOf(x),
                        "Explore artwork and learning resources",
                        categoryImage(x),
                        ()=>openCategory(x)
                    ))
                )
            ),

            h(StudioContent,{studioData:data,
                key:"collection-"+collection.collection_id,
                scope:"collection",
                cid:collection.collection_id,
                renderResource:resource,
                renderGuided:guidedCards
            })
        );
    }



    function categoryPage() {

        const refined =
            category.refined_category_id != null;

        const cid = refined
            ? category.refined_category_id
            : category.original_category_id;

        const name = titleOf(category);

        const children = refined
            ? []
            : data.categories.filter(x=>

                String(x.original_category_id)===String(cid)

                || list(x.original_category_ids)
                    .map(String).includes(String(cid))

                || data.taxonomy_mapping.some(m =>

                    String(m.original_category_id)
                        === String(cid)

                    && (
                        String(m.refined_category_id)
                            === String(x.refined_category_id)

                        || list(m.refined_category_ids)
                            .map(String)
                            .includes(
                                String(x.refined_category_id)
                            )
                    )
                )
            );

        return h(React.Fragment,null,

            h("button",{
                className:"secondary",
                onClick:()=>navigate("Explore")
            },"← Explore Art"),

            h("h1",null,name),

            // FINAL_CATEGORY_BANNER_V23

            categoryImage(category) &&

                h("div",{
                    className:"category-banner"
                },

                    cover(
                        categoryImage(category),
                        name
                    )
                ),


            h("p",null,readable(pick(category,[
                "category_description",
                "description",
                "overview"
            ],"Explore related artwork, techniques and tutorials."))),

            h("button",{
                className:"secondary",
                onClick:()=>toggleInterest(name)
            },

                interests.includes(name)
                    ? "Following ✓"
                    : "Add to my interests"
            ),

            children.length>0 &&
                section("Artistic subcategories",

                    h("div",{className:"grid"},

                        ...children.map(x=>card(
                            titleOf(x),
                            "Learn this artistic technique",
                            categoryImage(x),
                            ()=>openCategory(x)
                        ))
                    )
                ),

            h(StudioContent,{studioData:data,
                key:(refined?"refined-":"original-")+cid,
                scope:refined?"refined":"original",
                cid:cid,
                renderResource:resource,
                renderGuided:guidedCards
            })
        );
    }

    function lessonPage() {

        const uid = idOf(lesson);

        const steps = data.guided_steps
            .filter(x =>
                String(x.guided_lesson_uid) === uid
            ).sort((a,b) =>
                Number(pick(a,["step_number","step_order"],0)) -
                Number(pick(b,["step_number","step_order"],0))
            );

        const completed = progress[uid] || [];

        const materials = list(pick(lesson, [
            "materials",
            "materials_list",
            "required_materials"
        ], []));

        const colors = list(pick(lesson, [
            "color_palette",
            "palette",
            "palette_colors"
        ], []));

        const image = assetForLesson(lesson);

        return h(React.Fragment, null,

            h("button", {
                className:"secondary",
                onClick:()=>navigate("Learn")
            }, "← Learning studio"),

            h("h1", null, titleOf(lesson)),

            h("div", {className:"lesson-layout"},

                h("div", null,

                    image && h("img", {
                        src:image,
                        className:"lesson-image",
                        alt:titleOf(lesson)
                    }),

                    h("p", {className:"muted"},
                        "AI-generated educational illustration"
                    )
                ),

                h("div", null,

                    h("h2", null, "Your creative project"),

                    h("p", null, readable(pick(lesson, [
                        "description",
                        "lesson_description",
                        "learning_description",
                        "lesson_summary"
                    ]))),

                    h("p", null,
                        `${completed.length} of ${steps.length} steps completed`
                    ),

                    h("div", {className:"progress"},

                        h("div", {
                            className:"progress-fill",
                            style:{
                                width:steps.length
                                    ? completed.length /
                                      steps.length * 100 + "%"
                                    : "0%"
                            }
                        })
                    ),

                    h("button", {
                        onClick:()=>toggleBookmark(lesson)
                    }, "Save this project")
                )
            ),

            section("Materials checklist",

                h("div", {className:"panel"},

                    ...materials.map((item,i) => {

                        const key = uid + ":" + i;

                        return h("label", {
                            className:"check-row",
                            key:i
                        },

                            h("input", {
                                type:"checkbox",
                                checked:!!materialChecks[key],
                                onChange:e=>
                                    setMaterialChecks(old=>({
                                        ...old,
                                        [key]:e.target.checked
                                    }))
                            }),

                            readable(item)
                        );
                    }),

                    !materials.length &&
                        h("p", null,
                            "Materials are not available for this record."
                        )
                )
            ),

            colors.length > 0 &&

                section("Color palette",

                    h("div", null,

                        ...colors.map((color,i) => {

                            const hex = pick(color, [
                                "hex",
                                "hex_code",
                                "color_hex"
                            ]);

                            return h("div", {
                                className:"swatch",
                                key:i
                            },

                                h("div", {
                                    className:"swatch-color",
                                    style:{
                                        background:
                                            /^#[0-9a-f]{6}$/i.test(hex)
                                                ? hex : "#ddd"
                                    }
                                }),

                                readable(color)
                            );
                        })
                    )
                ),

            section("Step-by-step instructions",

                h("div", null,

                    ...steps.map((step,i) =>

                        h("article", {
                            className:"panel",
                            key:i
                        },

                            h("span", {
                                className:"eyebrow"
                            }, `STEP ${i+1}`),

                            h("h3", null, pick(step, [
                                "step_title",
                                "title"
                            ], `Step ${i+1}`)),

                            h("p", null, readable(pick(step, [
                                "step_instruction",
                                "step_instructions",
                                "step_description",
                                "instruction",
                                "instructions",
                                "description"
                            ]))),

                            h("label", {
                                className:"check-row"
                            },

                                h("input", {
                                    type:"checkbox",
                                    checked:completed.includes(i),

                                    onChange:e=>{

                                        const checked =
                                            e.target.checked;

                                        setProgress(old=>{

                                            const previous =
                                                old[uid] || [];

                                            return {
                                                ...old,
                                                [uid]:checked
                                                    ? [...new Set([...previous,i])]
                                                    : previous.filter(x=>x!==i)
                                            };
                                        });
                                    }
                                }),

                                "Mark step complete"
                            )
                        )
                    )
                )
            ),


            videoLinksFor(lesson).length > 0 &&

                section("Related video demonstrations",

                    h("div",{className:"panel"},

                        ...videoLinksFor(lesson).map(
                            (url,i)=>h("p",{key:i},

                                h("a",{
                                    href:url,
                                    target:"_blank",
                                    rel:"noopener noreferrer"
                                },"Watch related tutorial "+(i+1))
                            )
                        ),

                        h("small",{className:"muted"},
                            "Supplementary video links; availability may change."
                        )
                    )
                ),

            section("Practice exercise",

                h("div", {className:"panel"},

                    ...list(pick(lesson, [
                        "practice_exercises",
                        "practice_exercise",
                        "exercise"
                    ], [
                        "Repeat the project using a different color palette. Compare your results."
                    ])).map((x,i)=>
                        h("p", {key:i}, readable(x))
                    )
                )
            )
        );
    }

    function fundamentals() {

        return h(React.Fragment, null,

            h("h1", null, "Art Fundamentals"),

            h("p", null,
                "Develop a strong foundation in artistic materials, techniques and visual principles."
            ),


            // FINAL_MODULES_V21

            section("Learning modules",

                h("div",{className:"grid"},

                    ...data.learning_modules.map((m,i)=>

                        h("article",{
                            className:"card",
                            key:i
                        },

                            h("div",{className:"card-body"},

                                h("h3",null,titleOf(m)),

                                h("p",null,readable(pick(m,[
                                    "module_description",
                                    "description",
                                    "overview",
                                    "summary"
                                ],"Explore this learning module.")))
                            )
                        )
                    )
                )
            ),

            ...data.knowledge_topics.map((x,i)=>

                h("details", {
                    className:"panel",
                    key:i
                },

                    h("summary", null, titleOf(x)),

                    h("p", null, readable(pick(x, [
                        "topic_description",
                        "description",
                        "overview",
                        "summary"
                    ]))),

                    ...list(pick(x, [
                        "concepts",
                        "key_concepts",
                        "learning_steps",
                        "steps"
                    ], [])).map((v,j)=>
                        h("p", {key:j}, readable(v))
                    )
                )
            )
        );
    }

    function studio() {

        const recommended = allExternal
            .map(item => ({

                item,

                score:interests.reduce(
                    (sum,interest)=>
                        sum + (
                            JSON.stringify(item)
                                .toLowerCase()
                                .includes(
                                    interest.toLowerCase()
                                ) ? 1 : 0
                        ),
                    0
                )
            }))
            .filter(x=>x.score>0)
            .sort((a,b)=>b.score-a.score)
            .slice(0,12);

        return h(React.Fragment, null,

            h("h1", null, "My Learning Studio"),

            h("p", null,
                "Choose your interests and track your artistic progress."
            ),

            section("Your interests",

                h("div", {className:"controls"},

                    ...data.collections.map(x=>

                        h("button", {
                            key:idOf(x),

                            className:interests.includes(
                                titleOf(x)
                            ) ? "" : "secondary",

                            onClick:()=>toggleInterest(
                                titleOf(x)
                            )
                        },

                            titleOf(x) +
                            (interests.includes(titleOf(x))
                                ? " ✓" : "")
                        )
                    )
                )
            ),

            section("Your lesson progress",

                h("div", null,

                    ...data.guided_lessons.map(x=>{

                        const count = (
                            progress[idOf(x)] || []
                        ).length;

                        const total = data.guided_steps
                            .filter(s=>
                                String(s.guided_lesson_uid)
                                === idOf(x)
                            ).length;

                        return h("div", {
                            className:"panel",
                            key:idOf(x)
                        },

                            h("h3", null, titleOf(x)),

                            h("p", null,
                                `${count}/${total} completed steps`
                            ),

                            h("div", {
                                className:"progress"
                            },

                                h("div", {
                                    className:"progress-fill",
                                    style:{
                                        width:total
                                            ? count/total*100+"%"
                                            : "0%"
                                    }
                                })
                            ),

                            h("button", {
                                onClick:()=>openLesson(x)
                            }, "Continue learning")
                        );
                    })
                )
            ),

            section("Saved lessons",

                h("div", null,

                    !bookmarks.length &&
                        h("p", null, "No saved lessons yet."),

                    ...bookmarks.map(item=>

                        h("div", {
                            className:"resource",
                            key:item.id
                        },

                            h("strong", null, item.title),

                            h("div", {className:"controls"},

                                item.url
                                    ? h("a", {
                                        href:item.url,
                                        target:"_blank",
                                        rel:"noopener noreferrer"
                                      }, "Open lesson ↗")

                                    : h("button", {
                                        className:"secondary",
                                        onClick:()=>{

                                            const found =
                                                data.guided_lessons
                                                    .find(x=>
                                                        idOf(x) ===
                                                        item.id
                                                    );

                                            if(found)
                                                openLesson(found);
                                        }
                                      }, "Open project"),

                                h("button", {
                                    className:"secondary",
                                    onClick:()=>setBookmarks(
                                        old=>old.filter(
                                            x=>x.id!==item.id
                                        )
                                    )
                                }, "Remove")
                            )
                        )
                    )
                )
            ),

            section("Recommended for you",

                recommended.length

                    ? h("div", null,
                        ...recommended.map(x=>
                            resource(x.item)
                        )
                      )

                    : h("p", null,
                        "Select your interests to receive relevant learning recommendations."
                      )
            )
        );
    }




    function gallery() {

        return h(React.Fragment,null,

            h("h1",null,"Art Discovery"),

            h("p",null,
                "Explore collected artwork and original educational examples."
            ),

            h("h2",null,"Curated artwork"),

            h("div",{className:"grid"},

                ...data.visual_assets.map(x=>

                    h("article",{
                        className:"card",
                        key:x.artwork_uid
                    },

                        cover(
                            x.website_asset_path,
                            titleOf(x)
                        ),

                        h("div",{className:"card-body"},

                            h("h3",null,titleOf(x)),

                            h("p",{className:"muted"},
                                x.artwork_provenance
                            )
                        )
                    )
                )
            ),

            h(StudioContent,{studioData:data,
                key:"all-discovery",
                scope:"all",
                cid:0,
                renderResource:resource,
                renderGuided:guidedCards
            })
        );
    }

    const navigation = [
        "Home",
        "Explore",
        "Learn",
        "Tutorials",
        "Fundamentals",
        "Gallery",
        "My Studio"
    ];

    let content;

    switch(page) {

        case "Explore":
            content = explore(); break;

        case "Collection":
            content = collectionPage(); break;

        case "Category":
            content = categoryPage(); break;

        case "Lesson":
            content = lessonPage(); break;

        case "Learn":

            content = h(React.Fragment,null,

                h("h1",null,"Learn Art"),

                h("p",null,
                    "Create your own artwork through guided learning."
                ),

                guidedCards(data.guided_lessons)
            );

            break;

        case "Tutorials":

            content = h(React.Fragment,null,

                h("h1",null,"Discover Art Tutorials"),

                h("p",null,
                    "Explore learning resources from original artists and educational websites."
                ),

                resourceList(allExternal)
            );

            break;

        case "Fundamentals":
            content = fundamentals(); break;

        case "My Studio":
            content = studio(); break;

        case "Gallery":
            content = gallery(); break;

        default:
            content = home();
    }

    return h(React.Fragment,null,

        h("header",null,

            h("nav",null,

                h("div",{
                    className:"brand",
                    onClick:()=>navigate("Home")
                },"Art Learning Studio"),

                ...navigation.map(name=>

                    h("button",{
                        key:name,

                        className:"navlink"+
                            (page===name?" active":""),

                        onClick:()=>navigate(name)

                    },name)
                )
            )
        ),

        h("main",null,content),

        h("footer",null,

            h("strong",null,
                "Art Learning Studio"
            ),

            h("div",null,
                "Big Data–Driven Personalized Art Learning and Discovery Platform"
            ),

            h("div",null,
                "COMP-SCI 5540 · Group 6 · Databricks & Apache Spark"
            )
        )
    );
}

ReactDOM.createRoot(
    document.getElementById("root")
).render(h(App));
