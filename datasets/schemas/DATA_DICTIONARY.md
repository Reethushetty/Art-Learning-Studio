# Art Learning Studio - Data Dictionary

Catalog: workspace

All 134 inventoried catalog objects use Delta format.

## Bronze, Silver and Gold tables

## art_bronze

### workspace.art_bronze.art_category_families

| Column | Data type | Nullable |
|---|---|---|
| family_id | integer | True |
| family_name | string | True |
| classification_dimension | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.art_educational_references

| Column | Data type | Nullable |
|---|---|---|
| reference_id | string | True |
| source_name | string | True |
| title | string | True |
| reference_url | string | True |
| resolved_url | string | True |
| reference_type | string | True |
| category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| original_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| http_status | integer | True |
| access_status | string | True |
| usage_status | string | True |
| review_status | string | True |
| validation_error | string | True |
| checked_at_utc | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.art_learning_website_resources

| Column | Data type | Nullable |
|---|---|---|
| resource_id | string | True |
| source_name | string | True |
| creator | string | True |
| title | string | True |
| resource_url | string | True |
| resource_type | string | True |
| medium | string | True |
| video_url | string | True |
| artwork_origin | string | True |
| usage_status | string | True |
| review_status | string | True |
| collected_at_utc | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.callibench_image_manifest

| Column | Data type | Nullable |
|---|---|---|
| image_sha256 | string | True |
| source_record_id | string | True |
| source_name | string | True |
| art_category | string | True |
| technique | string | True |
| license | string | True |
| benchmark_occurrences | long | True |
| raw_record_id | string | True |
| raw_parquet_path | string | True |
| image_path | string | True |
| image_format | string | True |
| width | integer | True |
| height | integer | True |
| file_size_bytes | long | True |
| valid_image | boolean | True |
| validation_error | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.callibench_metadata

| Column | Data type | Nullable |
|---|---|---|
| image_sha256 | string | True |
| source_record_id | string | True |
| source_record_ids | {"type": "array", "elementType": "string", "containsNull": true} | True |
| source_name | string | True |
| art_category | string | True |
| technique | string | True |
| license | string | True |
| image_bytes | integer | True |
| benchmark_groups | {"type": "array", "elementType": "string", "containsNull": true} | True |
| benchmark_occurrences | long | True |
| source_id_count | long | True |
| sample_question | string | True |
| sample_answer | string | True |
| sample_annotation | string | True |
| raw_parquet_paths | {"type": "array", "elementType": "string", "containsNull": true} | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.direct_art_learning_projects_v1

| Column | Data type | Nullable |
|---|---|---|
| learning_project_uid | string | True |
| source_name | string | True |
| lesson_title | string | True |
| source_author | string | True |
| lesson_url | string | True |
| primary_category | string | True |
| refined_category_id | integer | True |
| original_category_id | integer | True |
| category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| difficulty_level | string | True |
| artwork_image_reference | string | True |
| video_links | {"type": "array", "elementType": "string", "containsNull": true} | True |
| has_material_section | boolean | True |
| access_status | string | True |
| content_review_status | string | True |
| image_rights_status | string | True |
| image_publication_approved | boolean | True |
| collected_at_utc | timestamp | True |

### workspace.art_bronze.final_cover_candidates

| Column | Data type | Nullable |
|---|---|---|
| artwork_uid | string | True |
| artwork_title | string | True |
| display_creator | string | True |
| license | string | True |
| license_url | string | True |
| source_page | string | True |
| image_url | string | True |
| credit | string | True |
| website_asset_path | string | True |
| image_sha256 | string | True |
| artwork_origin | string | True |
| artwork_provenance | string | True |
| visual_review_status | string | True |
| collected_at | timestamp | True |

### workspace.art_bronze.finevideo_art_tutorials

| Column | Data type | Nullable |
|---|---|---|
| video_id | string | True |
| source_name | string | True |
| tutorial_role | string | True |
| art_category | string | True |
| source_category | string | True |
| tutorial_title | string | True |
| creator | string | True |
| description | string | True |
| duration_seconds | long | True |
| transcript | string | True |
| transcript_word_count | long | True |
| timecoded_text_to_speech | {"type": "array", "elementType": {"type": "struct", "fields": [{"name": "end", "type": "string", "nullable": true, "metadata": {}}, {"name": "start", "type": "string", "nullable": true, "metadata": {}}, {"name": "text", "type": "string", "nullable": true, "metadata": {}}]}, "containsNull": true} | True |
| youtube_tags | {"type": "array", "elementType": "string", "containsNull": true} | True |
| youtube_categories | {"type": "array", "elementType": "string", "containsNull": true} | True |
| youtube_upload_date | string | True |
| youtube_view_count | long | True |
| youtube_like_count | long | True |
| youtube_comment_count | long | True |
| video_link | string | True |
| license | string | True |
| original_json_filename | string | True |
| _finevideo_shard | string | True |
| _finevideo_shard_index | long | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.howto100m_art_tutorials

| Column | Data type | Nullable |
|---|---|---|
| tutorial_id | string | True |
| video_id | string | True |
| task_id | long | True |
| task_name | string | True |
| learning_category | string | True |
| learning_technique | string | True |
| tutorial_role | string | True |
| mapping_confidence | string | True |
| category_1 | string | True |
| category_2 | string | True |
| rank | long | True |
| source_name | string | True |
| source_type | string | True |
| source_url | string | True |
| youtube_url | string | True |
| subtitle_url | string | True |
| size_bytes | long | True |
| video_downloaded | boolean | True |
| selection_reason | string | True |
| processing_status | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.ingestion_audit

| Column | Data type | Nullable |
|---|---|---|
| batch_id | string | True |
| dataset_name | string | True |
| source_location | string | True |
| source_format | string | True |
| bronze_table | string | True |
| dataset_type | string | True |
| project_role | string | True |
| registry_record_count | long | True |
| source_record_count | long | True |
| bronze_record_count | long | True |
| source_column_count | integer | True |
| bronze_column_count | integer | True |
| ingestion_status | string | True |
| processing_seconds | double | True |
| validation_error | string | True |
| ingested_at_utc | string | True |

### workspace.art_bronze.learning_oriented_artwork_candidates_v3

| Column | Data type | Nullable |
|---|---|---|
| candidate_uid | string | True |
| source_record_id | string | True |
| artwork_group | string | True |
| category_name | string | True |
| refined_category_id | integer | True |
| original_category_id | integer | True |
| collection_query | string | True |
| title | string | True |
| creator | string | True |
| image_url | string | True |
| thumbnail_url | string | True |
| source_page | string | True |
| license | string | True |
| license_url | string | True |
| license_version | string | True |
| attribution | string | True |
| source_name | string | True |
| image_width | integer | True |
| image_height | integer | True |
| collection_status | string | True |
| visual_review_status | string | True |
| rights_review_status | string | True |
| publication_approved | boolean | True |
| collected_at_utc | timestamp | True |

### workspace.art_bronze.museum_artwork_metadata

| Column | Data type | Nullable |
|---|---|---|
| source_name | string | True |
| source_record_id | string | True |
| title | string | True |
| artist_name | string | True |
| raw_classification | string | True |
| category_hint | string | True |
| medium | string | True |
| technique | string | True |
| description | string | True |
| image_locator | string | True |
| image_kind | string | True |
| metadata_rights | string | True |
| image_rights | string | True |
| record_url | string | True |
| media_json | string | True |
| artwork_id | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.museum_category_candidates

| Column | Data type | Nullable |
|---|---|---|
| source_name | string | True |
| source_record_id | string | True |
| title | string | True |
| artist_name | string | True |
| raw_classification | string | True |
| category_hint | string | True |
| medium | string | True |
| technique | string | True |
| description | string | True |
| image_locator | string | True |
| image_kind | string | True |
| metadata_rights | string | True |
| image_rights | string | True |
| record_url | string | True |
| media_json | string | True |
| artwork_id | string | True |
| candidate_category | string | True |
| mapping_evidence | string | True |
| review_flag | string | True |
| mapping_status | string | True |
| technique_evidence_tags | {"type": "array", "elementType": "string", "containsNull": true} | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.openbrush_image_manifest

| Column | Data type | Nullable |
|---|---|---|
| source_record_id | string | True |
| source_name | string | True |
| art_category | string | True |
| technique | string | True |
| source_style | string | True |
| image_path | string | True |
| image_format | string | True |
| width | integer | True |
| height | integer | True |
| file_size_bytes | long | True |
| image_sha256 | string | True |
| valid_image | boolean | True |
| validation_error | string | True |
| raw_parquet_path | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.openbrush_metadata

| Column | Data type | Nullable |
|---|---|---|
| source_record_id | string | True |
| source_name | string | True |
| creator | string | True |
| source_style | string | True |
| source_genre | string | True |
| source_tags | {"type": "array", "elementType": "string", "containsNull": true} | True |
| subject | string | True |
| description | string | True |
| style_description | string | True |
| width | integer | True |
| height | integer | True |
| embedded_image_path | string | True |
| raw_parquet_path | string | True |
| art_category | string | True |
| technique | string | True |
| aspect_ratio | double | True |
| valid_dimensions | boolean | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.openverse_artwork_candidates

| Column | Data type | Nullable |
|---|---|---|
| category_id | integer | True |
| category_name | string | True |
| search_query | string | True |
| source_record_id | string | True |
| title | string | True |
| creator | string | True |
| source_name | string | True |
| provider | string | True |
| image_url | string | True |
| thumbnail_url | string | True |
| source_page | string | True |
| license | string | True |
| license_url | string | True |
| attribution | string | True |
| width | long | True |
| height | long | True |
| artwork_origin | string | True |
| relevance_review_status | string | True |
| rights_review_status | string | True |
| download_status | string | True |
| publication_status | string | True |
| collected_at_utc | string | True |
| source_metadata_json | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.openverse_artwork_shortlist

| Column | Data type | Nullable |
|---|---|---|
| image_sha256 | string | True |
| category_id | integer | True |
| category_name | string | True |
| source_record_id | string | True |
| title | string | True |
| creator | string | True |
| provider | string | True |
| source_page | string | True |
| image_url | string | True |
| license | string | True |
| license_url | string | True |
| attribution | string | True |
| local_image_path | string | True |
| image_format | string | True |
| width | long | True |
| height | long | True |
| file_size_bytes | long | True |
| valid_image | boolean | True |
| download_status | string | True |
| validation_error | string | True |
| artwork_origin | string | True |
| relevance_review_status | string | True |
| rights_review_status | string | True |
| publication_status | string | True |
| downloaded_at_utc | string | True |
| predicted_image_type | string | True |
| artwork_score | double | True |
| automated_review_status | string | True |
| model_name | string | True |
| curation_status | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.openverse_downloaded_images

| Column | Data type | Nullable |
|---|---|---|
| category_id | integer | True |
| category_name | string | True |
| source_record_id | string | True |
| title | string | True |
| creator | string | True |
| provider | string | True |
| source_page | string | True |
| image_url | string | True |
| license | string | True |
| license_url | string | True |
| attribution | string | True |
| local_image_path | string | True |
| image_format | string | True |
| width | long | True |
| height | long | True |
| file_size_bytes | long | True |
| image_sha256 | string | True |
| valid_image | boolean | True |
| download_status | string | True |
| validation_error | string | True |
| artwork_origin | string | True |
| relevance_review_status | string | True |
| rights_review_status | string | True |
| publication_status | string | True |
| downloaded_at_utc | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.openverse_visual_classification

| Column | Data type | Nullable |
|---|---|---|
| image_sha256 | string | True |
| local_image_path | string | True |
| title | string | True |
| predicted_image_type | string | True |
| artwork_score | double | True |
| top_label_score | double | True |
| automated_review_status | string | True |
| model_name | string | True |
| classification_error | string | True |
| human_review_status | string | True |
| publication_status | string | True |
| classified_at_utc | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.original_art_taxonomy

| Column | Data type | Nullable |
|---|---|---|
| category_id | integer | True |
| main_category | string | True |
| taxonomy_version | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.original_image_asset_inventory

| Column | Data type | Nullable |
|---|---|---|
| source_name | string | True |
| source_record_id | string | True |
| raw_category | string | True |
| raw_technique | string | True |
| source_query | string | True |
| image_path | string | True |
| image_url | string | True |
| image_format | string | True |
| width | long | True |
| height | long | True |
| file_size_bytes | long | True |
| image_sha256 | string | True |
| valid_image | boolean | True |
| license | string | True |
| license_url | string | True |
| creator | string | True |
| credit | string | True |
| source_reference | string | True |
| image_id | string | True |
| rights_review_status | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.painting_learning_resources

| Column | Data type | Nullable |
|---|---|---|
| resource_id | string | True |
| source_name | string | True |
| instructor | string | True |
| title | string | True |
| tutorial_url | string | True |
| medium | string | True |
| category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| artwork_image_reference | string | True |
| video_links | {"type": "array", "elementType": "string", "containsNull": true} | True |
| materials | {"type": "array", "elementType": "string", "containsNull": true} | True |
| difficulty_level | string | True |
| artwork_origin | string | True |
| image_usage_status | string | True |
| review_status | string | True |
| collection_status | string | True |
| collected_at_utc | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.pixel_art_image_manifest

| Column | Data type | Nullable |
|---|---|---|
| source_record_id | string | True |
| source_name | string | True |
| art_category | string | True |
| technique | string | True |
| source_filename | string | True |
| image_path | string | True |
| image_format | string | True |
| width | integer | True |
| height | integer | True |
| file_size_bytes | long | True |
| image_sha256 | string | True |
| valid_image | boolean | True |
| validation_error | string | True |
| raw_parquet_path | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.pixel_art_metadata

| Column | Data type | Nullable |
|---|---|---|
| source_record_id | string | True |
| source_name | string | True |
| art_category | string | True |
| technique | string | True |
| filename | string | True |
| prompt | string | True |
| caption | string | True |
| text | string | True |
| width | long | True |
| height | long | True |
| embedded_image_path | string | True |
| raw_parquet_path | string | True |
| aspect_ratio | double | True |
| valid_dimensions | boolean | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.refined_art_taxonomy

| Column | Data type | Nullable |
|---|---|---|
| category_id | integer | True |
| family_id | integer | True |
| category_name | string | True |
| collection_query | string | True |
| target_min_image_associations | integer | True |
| target_preferred_image_associations | integer | True |
| target_tutorial_candidates | integer | True |
| is_active | boolean | True |
| is_optional_digital | boolean | True |
| taxonomy_version | string | True |
| family_name | string | True |
| classification_dimension | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.supplementary_generated_artwork

| Column | Data type | Nullable |
|---|---|---|
| artwork_id | string | True |
| category_id | integer | True |
| category_name | string | True |
| related_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| title | string | True |
| description | string | True |
| difficulty_level | string | True |
| materials | string | True |
| learning_instructions | string | True |
| artwork_origin | string | True |
| source_name | string | True |
| creator | string | True |
| local_image_path | string | True |
| image_sha256 | string | True |
| image_format | string | True |
| width | integer | True |
| height | integer | True |
| file_size_bytes | long | True |
| valid_image | boolean | True |
| publication_status | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.targeted_artwork_candidates

| Column | Data type | Nullable |
|---|---|---|
| association_id | string | True |
| category_id | integer | True |
| original_category_id | integer | True |
| category_name | string | True |
| commons_category | string | True |
| source_name | string | True |
| source_record_id | string | True |
| title | string | True |
| creator | string | True |
| credit | string | True |
| description | string | True |
| license | string | True |
| license_url | string | True |
| source_page | string | True |
| original_image_url | string | True |
| download_url | string | True |
| source_sha1 | string | True |
| width | long | True |
| height | long | True |
| own_work_claim | boolean | True |
| source_priority | integer | True |
| visual_review_status | string | True |
| rights_review_status | string | True |
| collected_at_utc | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.targeted_artwork_visual_review

| Column | Data type | Nullable |
|---|---|---|
| source_record_id | string | True |
| association_id | string | True |
| category_id | integer | True |
| original_category_id | integer | True |
| category_name | string | True |
| commons_category | string | True |
| source_name | string | True |
| title | string | True |
| creator | string | True |
| credit | string | True |
| description | string | True |
| license | string | True |
| license_url | string | True |
| source_page | string | True |
| original_image_url | string | True |
| download_url | string | True |
| source_sha1 | string | True |
| width | long | True |
| height | long | True |
| own_work_claim | boolean | True |
| source_priority | integer | True |
| visual_review_status | string | True |
| rights_review_status | string | True |
| collected_at_utc | string | True |
| local_image_path | string | True |
| image_sha256 | string | True |
| image_format | string | True |
| downloaded_width | integer | True |
| downloaded_height | integer | True |
| file_size_bytes | long | True |
| valid_image | boolean | True |
| download_status | string | True |
| validation_error | string | True |
| downloaded_at_utc | string | True |
| artwork_origin | string | True |
| publication_status | string | True |
| gallery_review_status | string | True |
| gallery_review_reason | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.targeted_downloaded_artwork

| Column | Data type | Nullable |
|---|---|---|
| source_record_id | string | True |
| association_id | string | True |
| category_id | integer | True |
| original_category_id | integer | True |
| category_name | string | True |
| commons_category | string | True |
| source_name | string | True |
| title | string | True |
| creator | string | True |
| credit | string | True |
| description | string | True |
| license | string | True |
| license_url | string | True |
| source_page | string | True |
| original_image_url | string | True |
| download_url | string | True |
| source_sha1 | string | True |
| width | long | True |
| height | long | True |
| own_work_claim | boolean | True |
| source_priority | integer | True |
| visual_review_status | string | True |
| rights_review_status | string | True |
| collected_at_utc | string | True |
| local_image_path | string | True |
| image_sha256 | string | True |
| image_format | string | True |
| downloaded_width | integer | True |
| downloaded_height | integer | True |
| file_size_bytes | long | True |
| valid_image | boolean | True |
| download_status | string | True |
| validation_error | string | True |
| downloaded_at_utc | string | True |
| artwork_origin | string | True |
| publication_status | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

### workspace.art_bronze.tutorial_artwork_image_recovery

| Column | Data type | Nullable |
|---|---|---|
| image_uid | string | True |
| lesson_uid | string | True |
| lesson_title | string | True |
| lesson_url | string | True |
| source_name | string | True |
| primary_category | string | True |
| image_url | string | True |
| image_alt_text | string | True |
| image_position | integer | True |
| image_role | string | True |
| candidate_rank | integer | True |
| extraction_method | string | True |
| visual_review_status | string | True |
| rights_review_status | string | True |
| image_downloaded | boolean | True |
| publication_approved | boolean | True |
| collected_at_utc | timestamp | True |

### workspace.art_bronze.tutorial_artwork_image_references

| Column | Data type | Nullable |
|---|---|---|
| image_uid | string | True |
| lesson_uid | string | True |
| lesson_title | string | True |
| lesson_url | string | True |
| source_name | string | True |
| primary_category | string | True |
| image_url | string | True |
| image_alt_text | string | True |
| image_position | integer | True |
| image_role | string | True |
| candidate_rank | integer | True |
| extraction_method | string | True |
| visual_review_status | string | True |
| rights_review_status | string | True |
| image_downloaded | boolean | True |
| publication_approved | boolean | True |
| collected_at_utc | timestamp | True |

### workspace.art_bronze.wikimedia_artwork_images

| Column | Data type | Nullable |
|---|---|---|
| local_image_path | string | True |
| image_sha256 | string | True |
| category_id | integer | True |
| project_category | string | True |
| title | string | True |
| source_page | string | True |
| image_url | string | True |
| license | string | True |
| creator | string | True |
| image_format | string | True |
| width | integer | True |
| height | integer | True |
| file_size_bytes | long | True |
| valid_image | boolean | True |
| review_status | string | True |
| rights_review_status | string | True |
| downloaded_at_utc | string | True |
| collection_source | string | True |
| physical_file_exists | boolean | True |
| hash_verified | boolean | True |
| actual_file_size_bytes | long | True |
| verification_error | string | True |
| publication_status | string | True |
| source_name | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |

## art_silver

### workspace.art_silver.art_knowledge_topics

| Column | Data type | Nullable |
|---|---|---|
| topic_id | integer | True |
| module_id | integer | True |
| topic_title | string | True |
| difficulty_level | string | True |
| estimated_minutes | integer | True |
| overview | string | True |
| key_concepts | {"type": "array", "elementType": "string", "containsNull": true} | True |
| materials | {"type": "array", "elementType": "string", "containsNull": true} | True |
| learning_steps | {"type": "array", "elementType": "string", "containsNull": true} | True |
| common_mistakes | {"type": "array", "elementType": "string", "containsNull": true} | True |
| practice_exercise | string | True |
| learning_outcomes | {"type": "array", "elementType": "string", "containsNull": true} | True |
| related_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| supplementary_reference_sources | {"type": "array", "elementType": "string", "containsNull": true} | True |
| knowledge_uid | string | True |
| content_origin | string | True |
| content_type | string | True |
| content_review_status | string | True |
| duration_origin | string | True |
| content_version | string | True |
| created_at_utc | timestamp | True |

### workspace.art_silver.artwork_category_associations

| Column | Data type | Nullable |
|---|---|---|
| category_key | string | True |
| artwork_uid | string | True |
| association_methods | {"type": "array", "elementType": "string", "containsNull": true} | True |
| category_id | integer | True |
| category_name | string | True |
| taxonomy_version | string | True |
| family_id | integer | True |
| family_name | string | True |
| category_level | string | True |
| is_active | boolean | True |
| category_review_status | string | True |

### workspace.art_silver.artwork_classified

| Column | Data type | Nullable |
|---|---|---|
| artwork_uid | string | True |
| collection_name | string | True |
| source_name | string | True |
| source_record_id | string | True |
| title | string | True |
| creator | string | True |
| description | string | True |
| raw_technique | string | True |
| raw_category | string | True |
| original_category_id | integer | True |
| refined_category_id | integer | True |
| related_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| source_taxonomy_version | string | True |
| image_path | string | True |
| image_url | string | True |
| image_sha256 | string | True |
| image_format | string | True |
| width | long | True |
| height | long | True |
| file_size_bytes | long | True |
| valid_image | boolean | True |
| license | string | True |
| license_url | string | True |
| credit | string | True |
| source_page | string | True |
| artwork_origin | string | True |
| rights_review_status | string | True |
| visual_review_status | string | True |
| source_publication_status | string | True |
| publication_status | string | True |
| download_status | string | True |
| validation_error | string | True |
| difficulty_level | string | True |
| materials | string | True |
| learning_instructions | string | True |
| bronze_source_location | string | True |
| bronze_batch_id | string | True |
| has_valid_sha256 | boolean | True |
| has_local_image_path | boolean | True |
| has_valid_dimensions | boolean | True |
| eligible_for_hash_deduplication | boolean | True |
| metadata_completeness_score | integer | True |
| source_association_count | long | True |
| collection_count | long | True |
| source_collections | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_artwork_origins | {"type": "array", "elementType": "string", "containsNull": true} | True |
| distinct_recorded_licenses | long | True |
| has_multiple_source_associations | boolean | True |
| has_license_conflict | boolean | True |
| has_origin_conflict | boolean | True |
| integrated_visual_status | string | True |
| targeted_review_status | string | True |
| targeted_review_decisions | {"type": "array", "elementType": "string", "containsNull": true} | True |
| targeted_review_reasons | {"type": "array", "elementType": "string", "containsNull": true} | True |
| gallery_processing_priority | string | True |
| predicted_image_type | string | True |
| artwork_relevance_score | double | True |
| automated_review_status | string | True |
| predicted_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| predicted_category_names | {"type": "array", "elementType": "string", "containsNull": true} | True |
| predicted_category_scores | {"type": "array", "elementType": "double", "containsNull": true} | True |
| model_name | string | True |
| inference_status | string | True |
| classification_error | string | True |
| final_visual_status | string | True |
| suggested_refined_category_id | integer | True |
| suggested_refined_category_name | string | True |
| suggested_category_score | double | True |
| category_validation_status | string | True |
| source_model_category_agreement | string | True |
| display_title | string | True |
| title_origin | string | True |
| display_creator | string | True |
| is_gallery_candidate | boolean | True |
| is_publication_approved | boolean | True |

### workspace.art_silver.artwork_clip_predictions

| Column | Data type | Nullable |
|---|---|---|
| artwork_uid | string | True |
| image_sha256 | string | True |
| collection_name | string | True |
| source_category | string | True |
| predicted_image_type | string | True |
| artwork_relevance_score | double | True |
| automated_review_status | string | True |
| predicted_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| predicted_category_names | {"type": "array", "elementType": "string", "containsNull": true} | True |
| predicted_category_scores | {"type": "array", "elementType": "double", "containsNull": true} | True |
| model_name | string | True |
| execution_device | string | True |
| inference_status | string | True |
| classification_error | string | True |
| classified_at_utc | string | True |

### workspace.art_silver.artwork_curated

| Column | Data type | Nullable |
|---|---|---|
| artwork_uid | string | True |
| collection_name | string | True |
| source_name | string | True |
| source_record_id | string | True |
| title | string | True |
| creator | string | True |
| description | string | True |
| raw_technique | string | True |
| raw_category | string | True |
| original_category_id | integer | True |
| refined_category_id | integer | True |
| related_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| source_taxonomy_version | string | True |
| image_path | string | True |
| image_url | string | True |
| image_sha256 | string | True |
| image_format | string | True |
| width | long | True |
| height | long | True |
| file_size_bytes | long | True |
| valid_image | boolean | True |
| license | string | True |
| license_url | string | True |
| credit | string | True |
| source_page | string | True |
| artwork_origin | string | True |
| rights_review_status | string | True |
| visual_review_status | string | True |
| source_publication_status | string | True |
| publication_status | string | True |
| download_status | string | True |
| validation_error | string | True |
| difficulty_level | string | True |
| materials | string | True |
| learning_instructions | string | True |
| bronze_source_location | string | True |
| bronze_batch_id | string | True |
| has_valid_sha256 | boolean | True |
| has_local_image_path | boolean | True |
| has_valid_dimensions | boolean | True |
| eligible_for_hash_deduplication | boolean | True |
| metadata_completeness_score | integer | True |
| source_association_count | long | True |
| collection_count | long | True |
| source_collections | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_artwork_origins | {"type": "array", "elementType": "string", "containsNull": true} | True |
| distinct_recorded_licenses | long | True |
| has_multiple_source_associations | boolean | True |
| has_license_conflict | boolean | True |
| has_origin_conflict | boolean | True |
| integrated_visual_status | string | True |
| targeted_review_status | string | True |
| targeted_review_decisions | {"type": "array", "elementType": "string", "containsNull": true} | True |
| targeted_review_reasons | {"type": "array", "elementType": "string", "containsNull": true} | True |
| gallery_processing_priority | string | True |
| predicted_image_type | string | True |
| artwork_relevance_score | double | True |
| automated_review_status | string | True |
| predicted_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| predicted_category_names | {"type": "array", "elementType": "string", "containsNull": true} | True |
| predicted_category_scores | {"type": "array", "elementType": "double", "containsNull": true} | True |
| model_name | string | True |
| inference_status | string | True |
| classification_error | string | True |
| final_visual_status | string | True |
| suggested_refined_category_id | integer | True |
| suggested_refined_category_name | string | True |
| suggested_category_score | double | True |
| category_validation_status | string | True |
| source_model_category_agreement | string | True |
| display_title | string | True |
| title_origin | string | True |
| display_creator | string | True |
| is_gallery_candidate | boolean | True |
| is_publication_approved | boolean | True |
| evaluation_id | integer | True |
| human_relevance_label | string | True |
| human_review_method | string | True |
| evaluation_outcome | string | True |
| curated_visual_status | string | True |
| visual_evidence_level | string | True |
| is_human_reviewed_suitable | boolean | True |
| gallery_curation_tier | string | True |
| is_curated_gallery_candidate | boolean | True |

### workspace.art_silver.artwork_curated_gallery

| Column | Data type | Nullable |
|---|---|---|
| artwork_uid | string | True |
| collection_name | string | True |
| source_name | string | True |
| source_record_id | string | True |
| title | string | True |
| creator | string | True |
| description | string | True |
| raw_technique | string | True |
| raw_category | string | True |
| original_category_id | integer | True |
| refined_category_id | integer | True |
| related_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| source_taxonomy_version | string | True |
| image_path | string | True |
| image_url | string | True |
| image_sha256 | string | True |
| image_format | string | True |
| width | long | True |
| height | long | True |
| file_size_bytes | long | True |
| valid_image | boolean | True |
| license | string | True |
| license_url | string | True |
| credit | string | True |
| source_page | string | True |
| artwork_origin | string | True |
| rights_review_status | string | True |
| visual_review_status | string | True |
| source_publication_status | string | True |
| publication_status | string | True |
| download_status | string | True |
| validation_error | string | True |
| difficulty_level | string | True |
| materials | string | True |
| learning_instructions | string | True |
| bronze_source_location | string | True |
| bronze_batch_id | string | True |
| has_valid_sha256 | boolean | True |
| has_local_image_path | boolean | True |
| has_valid_dimensions | boolean | True |
| eligible_for_hash_deduplication | boolean | True |
| metadata_completeness_score | integer | True |
| source_association_count | long | True |
| collection_count | long | True |
| source_collections | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_artwork_origins | {"type": "array", "elementType": "string", "containsNull": true} | True |
| distinct_recorded_licenses | long | True |
| has_multiple_source_associations | boolean | True |
| has_license_conflict | boolean | True |
| has_origin_conflict | boolean | True |
| integrated_visual_status | string | True |
| targeted_review_status | string | True |
| targeted_review_decisions | {"type": "array", "elementType": "string", "containsNull": true} | True |
| targeted_review_reasons | {"type": "array", "elementType": "string", "containsNull": true} | True |
| gallery_processing_priority | string | True |
| predicted_image_type | string | True |
| artwork_relevance_score | double | True |
| automated_review_status | string | True |
| predicted_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| predicted_category_names | {"type": "array", "elementType": "string", "containsNull": true} | True |
| predicted_category_scores | {"type": "array", "elementType": "double", "containsNull": true} | True |
| model_name | string | True |
| inference_status | string | True |
| classification_error | string | True |
| final_visual_status | string | True |
| suggested_refined_category_id | integer | True |
| suggested_refined_category_name | string | True |
| suggested_category_score | double | True |
| category_validation_status | string | True |
| source_model_category_agreement | string | True |
| display_title | string | True |
| title_origin | string | True |
| display_creator | string | True |
| is_gallery_candidate | boolean | True |
| is_publication_approved | boolean | True |
| evaluation_id | integer | True |
| human_relevance_label | string | True |
| human_review_method | string | True |
| evaluation_outcome | string | True |
| curated_visual_status | string | True |
| visual_evidence_level | string | True |
| is_human_reviewed_suitable | boolean | True |
| gallery_curation_tier | string | True |
| is_curated_gallery_candidate | boolean | True |

### workspace.art_silver.artwork_evaluation_results

| Column | Data type | Nullable |
|---|---|---|
| evaluation_id | integer | True |
| artwork_uid | string | True |
| image_sha256 | string | True |
| collection_name | string | True |
| source_category | string | True |
| predicted_image_type | string | True |
| artwork_relevance_score | double | True |
| automated_review_status | string | True |
| predicted_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| predicted_category_names | {"type": "array", "elementType": "string", "containsNull": true} | True |
| predicted_category_scores | {"type": "array", "elementType": "double", "containsNull": true} | True |
| model_name | string | True |
| execution_device | string | True |
| inference_status | string | True |
| classification_error | string | True |
| classified_at_utc | string | True |
| image_path | string | True |
| title | string | True |
| human_category_label | string | True |
| human_relevance_label | string | True |
| review_status | string | True |
| human_review_method | string | True |
| reviewed_at_utc | timestamp | True |
| model_relevance_label | string | True |
| evaluation_outcome | string | True |

### workspace.art_silver.artwork_evaluation_sample

| Column | Data type | Nullable |
|---|---|---|
| artwork_uid | string | True |
| image_sha256 | string | True |
| collection_name | string | True |
| source_category | string | True |
| predicted_image_type | string | True |
| artwork_relevance_score | double | True |
| automated_review_status | string | True |
| predicted_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| predicted_category_names | {"type": "array", "elementType": "string", "containsNull": true} | True |
| predicted_category_scores | {"type": "array", "elementType": "double", "containsNull": true} | True |
| model_name | string | True |
| execution_device | string | True |
| inference_status | string | True |
| classification_error | string | True |
| classified_at_utc | string | True |
| image_path | string | True |
| title | string | True |
| human_relevance_label | string | True |
| human_category_label | string | True |
| review_status | string | True |
| evaluation_id | integer | True |

### workspace.art_silver.artwork_gallery_candidates

| Column | Data type | Nullable |
|---|---|---|
| artwork_uid | string | True |
| collection_name | string | True |
| source_name | string | True |
| source_record_id | string | True |
| title | string | True |
| creator | string | True |
| description | string | True |
| raw_technique | string | True |
| raw_category | string | True |
| original_category_id | integer | True |
| refined_category_id | integer | True |
| related_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| source_taxonomy_version | string | True |
| image_path | string | True |
| image_url | string | True |
| image_sha256 | string | True |
| image_format | string | True |
| width | long | True |
| height | long | True |
| file_size_bytes | long | True |
| valid_image | boolean | True |
| license | string | True |
| license_url | string | True |
| credit | string | True |
| source_page | string | True |
| artwork_origin | string | True |
| rights_review_status | string | True |
| visual_review_status | string | True |
| source_publication_status | string | True |
| publication_status | string | True |
| download_status | string | True |
| validation_error | string | True |
| difficulty_level | string | True |
| materials | string | True |
| learning_instructions | string | True |
| bronze_source_location | string | True |
| bronze_batch_id | string | True |
| has_valid_sha256 | boolean | True |
| has_local_image_path | boolean | True |
| has_valid_dimensions | boolean | True |
| eligible_for_hash_deduplication | boolean | True |
| metadata_completeness_score | integer | True |
| source_association_count | long | True |
| collection_count | long | True |
| source_collections | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_artwork_origins | {"type": "array", "elementType": "string", "containsNull": true} | True |
| distinct_recorded_licenses | long | True |
| has_multiple_source_associations | boolean | True |
| has_license_conflict | boolean | True |
| has_origin_conflict | boolean | True |
| integrated_visual_status | string | True |
| targeted_review_status | string | True |
| targeted_review_decisions | {"type": "array", "elementType": "string", "containsNull": true} | True |
| targeted_review_reasons | {"type": "array", "elementType": "string", "containsNull": true} | True |
| gallery_processing_priority | string | True |
| predicted_image_type | string | True |
| artwork_relevance_score | double | True |
| automated_review_status | string | True |
| predicted_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| predicted_category_names | {"type": "array", "elementType": "string", "containsNull": true} | True |
| predicted_category_scores | {"type": "array", "elementType": "double", "containsNull": true} | True |
| model_name | string | True |
| inference_status | string | True |
| classification_error | string | True |
| final_visual_status | string | True |
| suggested_refined_category_id | integer | True |
| suggested_refined_category_name | string | True |
| suggested_category_score | double | True |
| category_validation_status | string | True |
| source_model_category_agreement | string | True |
| display_title | string | True |
| title_origin | string | True |
| display_creator | string | True |
| is_gallery_candidate | boolean | True |
| is_publication_approved | boolean | True |

### workspace.art_silver.artwork_master

| Column | Data type | Nullable |
|---|---|---|
| artwork_uid | string | True |
| collection_name | string | True |
| source_name | string | True |
| source_record_id | string | True |
| title | string | True |
| creator | string | True |
| description | string | True |
| raw_technique | string | True |
| raw_category | string | True |
| original_category_id | integer | True |
| refined_category_id | integer | True |
| related_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| source_taxonomy_version | string | True |
| image_path | string | True |
| image_url | string | True |
| image_sha256 | string | True |
| image_format | string | True |
| width | long | True |
| height | long | True |
| file_size_bytes | long | True |
| valid_image | boolean | True |
| license | string | True |
| license_url | string | True |
| credit | string | True |
| source_page | string | True |
| artwork_origin | string | True |
| rights_review_status | string | True |
| visual_review_status | string | True |
| source_publication_status | string | True |
| publication_status | string | True |
| download_status | string | True |
| validation_error | string | True |
| difficulty_level | string | True |
| materials | string | True |
| learning_instructions | string | True |
| bronze_source_location | string | True |
| bronze_batch_id | string | True |
| has_valid_sha256 | boolean | True |
| has_local_image_path | boolean | True |
| has_valid_dimensions | boolean | True |
| eligible_for_hash_deduplication | boolean | True |
| metadata_completeness_score | integer | True |
| source_association_count | long | True |
| collection_count | long | True |
| source_collections | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_artwork_origins | {"type": "array", "elementType": "string", "containsNull": true} | True |
| distinct_recorded_licenses | long | True |
| has_multiple_source_associations | boolean | True |
| has_license_conflict | boolean | True |
| has_origin_conflict | boolean | True |

### workspace.art_silver.artwork_model_evaluation_metrics

| Column | Data type | Nullable |
|---|---|---|
| metric_name | string | True |
| metric_value | double | True |
| metric_unit | string | True |
| model_name | string | True |
| evaluation_scope | string | True |
| evaluated_at_utc | timestamp | True |

### workspace.art_silver.artwork_quarantine

| Column | Data type | Nullable |
|---|---|---|
| collection_name | string | True |
| source_name | string | True |
| source_record_id | string | True |
| title | string | True |
| creator | string | True |
| description | string | True |
| raw_technique | string | True |
| raw_category | string | True |
| original_category_id | integer | True |
| refined_category_id | integer | True |
| related_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| source_taxonomy_version | string | True |
| image_path | string | True |
| image_url | string | True |
| image_sha256 | string | True |
| image_format | string | True |
| width | long | True |
| height | long | True |
| file_size_bytes | long | True |
| valid_image | boolean | True |
| license | string | True |
| license_url | string | True |
| credit | string | True |
| source_page | string | True |
| artwork_origin | string | True |
| rights_review_status | string | True |
| visual_review_status | string | True |
| source_publication_status | string | True |
| publication_status | string | True |
| download_status | string | True |
| validation_error | string | True |
| difficulty_level | string | True |
| materials | string | True |
| learning_instructions | string | True |
| bronze_source_location | string | True |
| bronze_batch_id | string | True |
| has_valid_sha256 | boolean | True |
| has_local_image_path | boolean | True |
| has_valid_dimensions | boolean | True |
| eligible_for_hash_deduplication | boolean | True |
| quarantine_reason | string | True |

### workspace.art_silver.artwork_source_associations

| Column | Data type | Nullable |
|---|---|---|
| collection_name | string | True |
| source_name | string | True |
| source_record_id | string | True |
| title | string | True |
| creator | string | True |
| description | string | True |
| raw_technique | string | True |
| raw_category | string | True |
| original_category_id | integer | True |
| refined_category_id | integer | True |
| related_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| source_taxonomy_version | string | True |
| image_path | string | True |
| image_url | string | True |
| image_sha256 | string | True |
| image_format | string | True |
| width | long | True |
| height | long | True |
| file_size_bytes | long | True |
| valid_image | boolean | True |
| license | string | True |
| license_url | string | True |
| credit | string | True |
| source_page | string | True |
| artwork_origin | string | True |
| rights_review_status | string | True |
| visual_review_status | string | True |
| source_publication_status | string | True |
| publication_status | string | True |
| download_status | string | True |
| validation_error | string | True |
| difficulty_level | string | True |
| materials | string | True |
| learning_instructions | string | True |
| bronze_source_location | string | True |
| bronze_batch_id | string | True |
| has_valid_sha256 | boolean | True |
| has_local_image_path | boolean | True |
| has_valid_dimensions | boolean | True |
| eligible_for_hash_deduplication | boolean | True |
| artwork_uid | string | True |
| metadata_completeness_score | integer | True |
| is_canonical_record | boolean | True |

### workspace.art_silver.artwork_staging

| Column | Data type | Nullable |
|---|---|---|
| collection_name | string | True |
| source_name | string | True |
| source_record_id | string | True |
| title | string | True |
| creator | string | True |
| description | string | True |
| raw_technique | string | True |
| raw_category | string | True |
| original_category_id | integer | True |
| refined_category_id | integer | True |
| related_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| source_taxonomy_version | string | True |
| image_path | string | True |
| image_url | string | True |
| image_sha256 | string | True |
| image_format | string | True |
| width | long | True |
| height | long | True |
| file_size_bytes | long | True |
| valid_image | boolean | True |
| license | string | True |
| license_url | string | True |
| credit | string | True |
| source_page | string | True |
| artwork_origin | string | True |
| rights_review_status | string | True |
| visual_review_status | string | True |
| source_publication_status | string | True |
| publication_status | string | True |
| download_status | string | True |
| validation_error | string | True |
| difficulty_level | string | True |
| materials | string | True |
| learning_instructions | string | True |
| bronze_source_location | string | True |
| bronze_batch_id | string | True |
| has_valid_sha256 | boolean | True |
| has_local_image_path | boolean | True |
| has_valid_dimensions | boolean | True |
| eligible_for_hash_deduplication | boolean | True |

### workspace.art_silver.artwork_visual_review

| Column | Data type | Nullable |
|---|---|---|
| image_sha256 | string | True |
| artwork_uid | string | True |
| collection_name | string | True |
| source_name | string | True |
| source_record_id | string | True |
| title | string | True |
| raw_category | string | True |
| original_category_id | integer | True |
| refined_category_id | integer | True |
| artwork_origin | string | True |
| image_path | string | True |
| width | long | True |
| height | long | True |
| license | string | True |
| license_url | string | True |
| rights_review_status | string | True |
| publication_status | string | True |
| clip_predicted_image_type | string | True |
| clip_artwork_score | double | True |
| clip_top_label_score | double | True |
| clip_review_status | string | True |
| clip_model_name | string | True |
| clip_classification_error | string | True |
| targeted_review_decisions | {"type": "array", "elementType": "string", "containsNull": true} | True |
| targeted_review_reasons | {"type": "array", "elementType": "string", "containsNull": true} | True |
| targeted_review_status | string | True |
| integrated_visual_status | string | True |
| visual_review_method | string | True |
| gallery_processing_priority | string | True |
| category_validation_status | string | True |
| is_publication_approved | boolean | True |

### workspace.art_silver.category_directory

| Column | Data type | Nullable |
|---|---|---|
| category_key | string | True |
| category_id | integer | True |
| category_name | string | True |
| taxonomy_version | string | True |
| family_id | integer | True |
| family_name | string | True |
| category_level | string | True |
| is_active | boolean | True |

### workspace.art_silver.category_families

| Column | Data type | Nullable |
|---|---|---|
| family_id | integer | True |
| family_name | string | True |
| classification_dimension | string | True |

### workspace.art_silver.category_mapping

| Column | Data type | Nullable |
|---|---|---|
| refined_category_id | integer | True |
| original_category_id | integer | True |
| relationship_type | string | True |
| mapping_method | string | True |
| mapping_review_status | string | True |
| original_category_name | string | True |
| category_name | string | True |
| family_id | integer | True |
| family_name | string | True |

### workspace.art_silver.category_resource_associations

| Column | Data type | Nullable |
|---|---|---|
| refined_category_id | integer | True |
| resource_uid | string | True |
| resource_type | string | True |
| relationship_methods | {"type": "array", "elementType": "string", "containsNull": true} | True |
| relationship_review_statuses | {"type": "array", "elementType": "string", "containsNull": true} | True |
| category_name | string | True |
| family_id | integer | True |
| family_name | string | True |
| relationship_uid | string | True |
| taxonomy_version | string | True |
| relationship_semantically_verified | boolean | True |
| integrated_at_utc | timestamp | True |

### workspace.art_silver.category_resource_associations_v2

| Column | Data type | Nullable |
|---|---|---|
| refined_category_id | integer | True |
| resource_uid | string | True |
| resource_type | string | True |
| relationship_methods | {"type": "array", "elementType": "string", "containsNull": true} | True |
| relationship_review_statuses | {"type": "array", "elementType": "string", "containsNull": true} | True |
| category_name | string | True |
| family_id | integer | True |
| family_name | string | True |
| relationship_uid | string | True |
| taxonomy_version | string | True |
| relationship_semantically_verified | boolean | True |
| integrated_at_utc | timestamp | True |

### workspace.art_silver.category_resource_coverage

| Column | Data type | Nullable |
|---|---|---|
| refined_category_id | integer | True |
| category_name | string | True |
| family_id | integer | True |
| family_name | string | True |
| artwork_count | long | True |
| external_painting_lesson_count | long | True |
| guided_lesson_count | long | True |
| knowledge_topic_count | long | True |
| educational_reference_count | long | True |
| has_learning_resources | boolean | True |
| has_artwork_associations | boolean | True |
| has_artwork_and_learning | boolean | True |
| coverage_scope | string | True |

### workspace.art_silver.category_resource_coverage_v2

| Column | Data type | Nullable |
|---|---|---|
| refined_category_id | integer | True |
| category_name | string | True |
| family_id | integer | True |
| family_name | string | True |
| artwork_count | long | True |
| external_painting_lesson_count | long | True |
| guided_lesson_count | long | True |
| knowledge_topic_count | long | True |
| educational_reference_count | long | True |
| tutorial_video_count | long | True |
| has_learning_resources | boolean | True |
| has_artwork_associations | boolean | True |
| has_artwork_and_learning | boolean | True |
| coverage_scope | string | True |

### workspace.art_silver.educational_reference_library

| Column | Data type | Nullable |
|---|---|---|
| canonical_resource_url | string | True |
| educational_resource_uid | string | True |
| collection_name | string | True |
| source_record_id | string | True |
| source_name | string | True |
| title | string | True |
| creator | string | True |
| resource_url | string | True |
| resource_type | string | True |
| medium | string | True |
| refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| original_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| http_status | integer | True |
| access_status | string | True |
| resolved_url | string | True |
| checked_at_utc | string | True |
| review_status | string | True |
| has_valid_resource_url | boolean | True |
| validated_refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| validated_original_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| invalid_category_id_count | integer | True |
| usage_status | string | True |
| content_validation_status | string | True |
| current_availability_verified | boolean | True |
| metadata_completeness_score | integer | True |
| source_association_count | long | True |
| source_collections | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_source_names | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_resource_types | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_access_statuses | {"type": "array", "elementType": "string", "containsNull": true} | True |
| associated_refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| associated_original_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| lesson_uid | string | True |
| lesson_content_status | string | True |
| educational_resource_role | string | True |
| reference_access_status | string | True |
| is_educational_library_candidate | boolean | True |

### workspace.art_silver.educational_resource_associations

| Column | Data type | Nullable |
|---|---|---|
| collection_name | string | True |
| source_record_id | string | True |
| source_name | string | True |
| title | string | True |
| creator | string | True |
| resource_url | string | True |
| resource_type | string | True |
| medium | string | True |
| refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| original_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| http_status | integer | True |
| access_status | string | True |
| resolved_url | string | True |
| checked_at_utc | string | True |
| review_status | string | True |
| canonical_resource_url | string | True |
| has_valid_resource_url | boolean | True |
| educational_resource_uid | string | True |
| validated_refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| validated_original_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| invalid_category_id_count | integer | True |
| usage_status | string | True |
| content_validation_status | string | True |
| current_availability_verified | boolean | True |

### workspace.art_silver.educational_resource_master

| Column | Data type | Nullable |
|---|---|---|
| canonical_resource_url | string | True |
| educational_resource_uid | string | True |
| collection_name | string | True |
| source_record_id | string | True |
| source_name | string | True |
| title | string | True |
| creator | string | True |
| resource_url | string | True |
| resource_type | string | True |
| medium | string | True |
| refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| original_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| http_status | integer | True |
| access_status | string | True |
| resolved_url | string | True |
| checked_at_utc | string | True |
| review_status | string | True |
| has_valid_resource_url | boolean | True |
| validated_refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| validated_original_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| invalid_category_id_count | integer | True |
| usage_status | string | True |
| content_validation_status | string | True |
| current_availability_verified | boolean | True |
| metadata_completeness_score | integer | True |
| source_association_count | long | True |
| source_collections | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_source_names | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_resource_types | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_access_statuses | {"type": "array", "elementType": "string", "containsNull": true} | True |
| associated_refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| associated_original_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| lesson_uid | string | True |
| lesson_content_status | string | True |
| educational_resource_role | string | True |
| reference_access_status | string | True |
| is_educational_library_candidate | boolean | True |

### workspace.art_silver.guided_art_lessons

| Column | Data type | Nullable |
|---|---|---|
| lesson_id | integer | True |
| expected_artwork_title | string | True |
| lesson_title | string | True |
| primary_category_id | integer | True |
| related_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| difficulty_level | string | True |
| estimated_minutes | integer | True |
| lesson_description | string | True |
| materials | {"type": "array", "elementType": "string", "containsNull": true} | True |
| color_palette | {"type": "array", "elementType": {"type": "struct", "fields": [{"name": "color_name", "type": "string", "nullable": true, "metadata": {}}, {"name": "hex_code", "type": "string", "nullable": true, "metadata": {}}]}, "containsNull": true} | True |
| learning_objectives | {"type": "array", "elementType": "string", "containsNull": true} | True |
| learning_steps | {"type": "array", "elementType": {"type": "struct", "fields": [{"name": "step_title", "type": "string", "nullable": true, "metadata": {}}, {"name": "instructions", "type": "string", "nullable": true, "metadata": {}}, {"name": "estimated_minutes", "type": "integer", "nullable": true, "metadata": {}}]}, "containsNull": true} | True |
| common_mistakes | {"type": "array", "elementType": "string", "containsNull": true} | True |
| practical_tips | {"type": "array", "elementType": "string", "containsNull": true} | True |
| practice_exercise | string | True |
| prerequisite_topic_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| guided_lesson_uid | string | True |
| content_origin | string | True |
| content_review_status | string | True |
| duration_origin | string | True |
| includes_drying_time | boolean | True |
| physical_execution_verified | boolean | True |
| stage_images_available | boolean | True |
| content_version | string | True |
| created_at_utc | timestamp | True |
| artwork_uid | string | True |
| image_sha256 | string | True |
| image_path | string | True |
| matched_artwork_title | string | True |
| artwork_origin | string | True |
| artwork_publication_approved | boolean | True |
| artwork_usage_note | string | True |
| palette_usage_note | string | True |
| total_step_minutes | integer | True |

### workspace.art_silver.guided_lesson_category_associations

| Column | Data type | Nullable |
|---|---|---|
| refined_category_id | integer | True |
| guided_lesson_uid | string | True |
| primary_category_id | integer | True |
| category_name | string | True |
| family_name | string | True |
| relationship_type | string | True |
| association_method | string | True |

### workspace.art_silver.guided_lesson_knowledge_associations

| Column | Data type | Nullable |
|---|---|---|
| topic_id | integer | True |
| guided_lesson_uid | string | True |
| knowledge_uid | string | True |
| topic_title | string | True |
| relationship_type | string | True |

### workspace.art_silver.guided_lesson_steps

| Column | Data type | Nullable |
|---|---|---|
| guided_lesson_uid | string | True |
| step_number | integer | True |
| step_title | string | True |
| instructions | string | True |
| estimated_minutes | integer | True |
| lesson_step_uid | string | True |
| stage_image_path | string | True |
| stage_image_status | string | True |

### workspace.art_silver.guided_lesson_video_associations

| Column | Data type | Nullable |
|---|---|---|
| guided_lesson_uid | string | True |
| lesson_title | string | True |
| video_uid | string | True |
| display_title | string | True |
| canonical_video_url | string | True |
| normalized_difficulty | string | True |
| relevance_score | integer | True |
| display_rank | integer | True |
| relationship_type | string | True |
| link_review_status | string | True |

### workspace.art_silver.knowledge_category_associations

| Column | Data type | Nullable |
|---|---|---|
| refined_category_id | integer | True |
| knowledge_uid | string | True |
| topic_id | integer | True |
| category_name | string | True |
| family_id | integer | True |
| family_name | string | True |
| association_method | string | True |
| association_review_status | string | True |

### workspace.art_silver.knowledge_reference_associations

| Column | Data type | Nullable |
|---|---|---|
| reference_source | string | True |
| knowledge_uid | string | True |
| educational_resource_uid | string | True |
| reference_title | string | True |
| canonical_resource_url | string | True |
| reference_access_status | string | True |
| educational_resource_role | string | True |
| relationship_type | string | True |
| citation_validation_status | string | True |
| usage_status | string | True |

### workspace.art_silver.learning_modules

| Column | Data type | Nullable |
|---|---|---|
| module_id | integer | True |
| module_name | string | True |
| module_description | string | True |
| display_order | integer | True |
| topic_count | long | True |
| estimated_total_minutes | long | True |
| module_status | string | True |

### workspace.art_silver.museum_artworks_cleaned

| Column | Data type | Nullable |
|---|---|---|
| source_name | string | True |
| source_record_id | string | True |
| title | string | True |
| artist_name | string | True |
| raw_classification | string | True |
| category_hint | string | True |
| medium | string | True |
| technique | string | True |
| description | string | True |
| image_locator | string | True |
| image_kind | string | True |
| metadata_rights | string | True |
| image_rights | string | True |
| record_url | string | True |
| media_json | string | True |
| artwork_id | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |
| has_valid_source_identity | boolean | True |
| museum_uid | string | True |
| metadata_completeness_score | integer | True |
| recorded_category_candidates | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_mapping_evidence | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_mapping_statuses | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_review_flags | {"type": "array", "elementType": "string", "containsNull": true} | True |
| technique_evidence_tags | {"type": "array", "elementType": "string", "containsNull": true} | True |
| mapping_record_count | long | True |
| candidate_category | string | True |
| museum_mapping_status | string | True |
| original_category_id | integer | True |
| category_key | string | True |
| taxonomy_mapping_status | string | True |
| display_title | string | True |
| display_artist | string | True |
| display_medium | string | True |
| display_description | string | True |
| metadata_rights_status | string | True |
| image_rights_status | string | True |
| has_image_reference | boolean | True |
| has_source_record_url | boolean | True |
| image_publication_approved | boolean | True |
| rights_review_status | string | True |
| is_museum_discovery_candidate | boolean | True |
| discovery_review_status | string | True |

### workspace.art_silver.museum_discovery_candidates

| Column | Data type | Nullable |
|---|---|---|
| source_name | string | True |
| source_record_id | string | True |
| title | string | True |
| artist_name | string | True |
| raw_classification | string | True |
| category_hint | string | True |
| medium | string | True |
| technique | string | True |
| description | string | True |
| image_locator | string | True |
| image_kind | string | True |
| metadata_rights | string | True |
| image_rights | string | True |
| record_url | string | True |
| media_json | string | True |
| artwork_id | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |
| has_valid_source_identity | boolean | True |
| museum_uid | string | True |
| metadata_completeness_score | integer | True |
| recorded_category_candidates | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_mapping_evidence | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_mapping_statuses | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_review_flags | {"type": "array", "elementType": "string", "containsNull": true} | True |
| technique_evidence_tags | {"type": "array", "elementType": "string", "containsNull": true} | True |
| mapping_record_count | long | True |
| candidate_category | string | True |
| museum_mapping_status | string | True |
| original_category_id | integer | True |
| category_key | string | True |
| taxonomy_mapping_status | string | True |
| display_title | string | True |
| display_artist | string | True |
| display_medium | string | True |
| display_description | string | True |
| metadata_rights_status | string | True |
| image_rights_status | string | True |
| has_image_reference | boolean | True |
| has_source_record_url | boolean | True |
| image_publication_approved | boolean | True |
| rights_review_status | string | True |
| is_museum_discovery_candidate | boolean | True |
| discovery_review_status | string | True |

### workspace.art_silver.original_categories

| Column | Data type | Nullable |
|---|---|---|
| original_category_id | integer | True |
| original_category_name | string | True |
| taxonomy_version | string | True |
| category_key | string | True |

### workspace.art_silver.painting_lesson_candidates

| Column | Data type | Nullable |
|---|---|---|
| resource_id | string | True |
| source_name | string | True |
| instructor | string | True |
| title | string | True |
| tutorial_url | string | True |
| medium | string | True |
| category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| artwork_image_reference | string | True |
| video_links | {"type": "array", "elementType": "string", "containsNull": true} | True |
| materials | {"type": "array", "elementType": "string", "containsNull": true} | True |
| difficulty_level | string | True |
| artwork_origin | string | True |
| image_usage_status | string | True |
| review_status | string | True |
| collection_status | string | True |
| collected_at_utc | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |
| canonical_tutorial_url | string | True |
| has_valid_tutorial_url | boolean | True |
| lesson_uid | string | True |
| normalized_difficulty | string | True |
| raw_materials | {"type": "array", "elementType": "string", "containsNull": true} | True |
| normalized_materials | {"type": "array", "elementType": "string", "containsNull": true} | True |
| cleaned_materials | {"type": "array", "elementType": "string", "containsNull": true} | True |
| raw_material_count | integer | True |
| cleaned_material_count | integer | True |
| material_entries_removed | integer | True |
| materials_review_status | string | True |
| associated_video_uids | {"type": "array", "elementType": "string", "containsNull": true} | True |
| associated_video_count | integer | True |
| has_associated_video | boolean | True |
| validated_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| invalid_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| category_review_status | string | True |
| lesson_content_status | string | True |
| display_title | string | True |
| display_instructor | string | True |
| content_origin | string | True |
| tutorial_usage_status | string | True |
| image_publication_approved | boolean | True |
| link_validation_status | string | True |
| content_validation_status | string | True |
| learning_metadata_score | integer | True |
| is_practical_lesson_candidate | boolean | True |

### workspace.art_silver.painting_lesson_video_associations

| Column | Data type | Nullable |
|---|---|---|
| video_uid | string | True |
| resource_id | string | True |
| display_title | string | True |
| canonical_video_url | string | True |
| learning_integration_status | string | True |
| relationship_type | string | True |
| link_review_status | string | True |

### workspace.art_silver.painting_lessons_cleaned

| Column | Data type | Nullable |
|---|---|---|
| resource_id | string | True |
| source_name | string | True |
| instructor | string | True |
| title | string | True |
| tutorial_url | string | True |
| medium | string | True |
| category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| artwork_image_reference | string | True |
| video_links | {"type": "array", "elementType": "string", "containsNull": true} | True |
| materials | {"type": "array", "elementType": "string", "containsNull": true} | True |
| difficulty_level | string | True |
| artwork_origin | string | True |
| image_usage_status | string | True |
| review_status | string | True |
| collection_status | string | True |
| collected_at_utc | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |
| canonical_tutorial_url | string | True |
| has_valid_tutorial_url | boolean | True |
| lesson_uid | string | True |
| normalized_difficulty | string | True |
| raw_materials | {"type": "array", "elementType": "string", "containsNull": true} | True |
| normalized_materials | {"type": "array", "elementType": "string", "containsNull": true} | True |
| cleaned_materials | {"type": "array", "elementType": "string", "containsNull": true} | True |
| raw_material_count | integer | True |
| cleaned_material_count | integer | True |
| material_entries_removed | integer | True |
| materials_review_status | string | True |
| associated_video_uids | {"type": "array", "elementType": "string", "containsNull": true} | True |
| associated_video_count | integer | True |
| has_associated_video | boolean | True |
| validated_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| invalid_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| category_review_status | string | True |
| lesson_content_status | string | True |
| display_title | string | True |
| display_instructor | string | True |
| content_origin | string | True |
| tutorial_usage_status | string | True |
| image_publication_approved | boolean | True |
| link_validation_status | string | True |
| content_validation_status | string | True |
| learning_metadata_score | integer | True |
| is_practical_lesson_candidate | boolean | True |

### workspace.art_silver.refined_categories

| Column | Data type | Nullable |
|---|---|---|
| refined_category_id | integer | True |
| family_id | integer | True |
| category_name | string | True |
| collection_query | string | True |
| target_min_image_associations | integer | True |
| target_preferred_image_associations | integer | True |
| target_tutorial_candidates | integer | True |
| is_active | boolean | True |
| is_optional_digital | boolean | True |
| taxonomy_version | string | True |
| family_name | string | True |
| classification_dimension | string | True |
| category_key | string | True |

### workspace.art_silver.silver_final_summary

| Column | Data type | Nullable |
|---|---|---|
| metric_name | string | True |
| metric_value | double | True |
| metric_unit | string | True |
| metric_scope | string | True |
| recorded_at_utc | timestamp | True |

### workspace.art_silver.silver_quality_validation

| Column | Data type | Nullable |
|---|---|---|
| validation_check | string | True |
| violation_count | long | True |
| validation_status | string | True |
| validated_at_utc | timestamp | True |

### workspace.art_silver.tutorial_video_associations

| Column | Data type | Nullable |
|---|---|---|
| collection_name | string | True |
| source_name | string | True |
| source_record_id | string | True |
| recorded_video_id | string | True |
| title | string | True |
| creator | string | True |
| description | string | True |
| source_video_url | string | True |
| lesson_page_url | string | True |
| original_category | string | True |
| refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| recorded_technique | string | True |
| source_tutorial_role | string | True |
| duration_seconds | long | True |
| transcript_word_count | long | True |
| recorded_license | string | True |
| difficulty_level | string | True |
| video_identity_conflict | boolean | True |
| youtube_video_id | string | True |
| has_valid_video_id | boolean | True |
| canonical_video_url | string | True |
| video_uid | string | True |
| normalized_difficulty | string | True |
| tutorial_content_status | string | True |
| usage_status | string | True |
| link_validation_status | string | True |
| content_review_status | string | True |
| is_video_downloaded | boolean | True |

### workspace.art_silver.tutorial_video_candidates

| Column | Data type | Nullable |
|---|---|---|
| video_uid | string | True |
| collection_name | string | True |
| source_name | string | True |
| source_record_id | string | True |
| recorded_video_id | string | True |
| title | string | True |
| creator | string | True |
| description | string | True |
| source_video_url | string | True |
| lesson_page_url | string | True |
| original_category | string | True |
| refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| recorded_technique | string | True |
| source_tutorial_role | string | True |
| duration_seconds | long | True |
| transcript_word_count | long | True |
| recorded_license | string | True |
| difficulty_level | string | True |
| video_identity_conflict | boolean | True |
| youtube_video_id | string | True |
| has_valid_video_id | boolean | True |
| canonical_video_url | string | True |
| normalized_difficulty | string | True |
| tutorial_content_status | string | True |
| usage_status | string | True |
| link_validation_status | string | True |
| content_review_status | string | True |
| is_video_downloaded | boolean | True |
| metadata_completeness_score | integer | True |
| source_association_count | long | True |
| source_collections | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_source_names | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_original_categories | {"type": "array", "elementType": "string", "containsNull": true} | True |
| associated_refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| associated_lesson_urls | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_licenses | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_content_statuses | {"type": "array", "elementType": "string", "containsNull": true} | True |
| consolidated_content_status | string | True |
| is_learning_video_candidate | boolean | True |
| display_title | string | True |
| display_creator | string | True |
| category_validation_status | string | True |

### workspace.art_silver.tutorial_video_category_associations

| Column | Data type | Nullable |
|---|---|---|
| video_uid | string | True |
| refined_category_id | integer | True |
| category_name | string | True |
| family_name | string | True |
| mapping_methods | {"type": "array", "elementType": "string", "containsNull": true} | True |
| mapping_review_status | string | True |

### workspace.art_silver.tutorial_video_master

| Column | Data type | Nullable |
|---|---|---|
| video_uid | string | True |
| collection_name | string | True |
| source_name | string | True |
| source_record_id | string | True |
| recorded_video_id | string | True |
| title | string | True |
| creator | string | True |
| description | string | True |
| source_video_url | string | True |
| lesson_page_url | string | True |
| original_category | string | True |
| refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| recorded_technique | string | True |
| source_tutorial_role | string | True |
| duration_seconds | long | True |
| transcript_word_count | long | True |
| recorded_license | string | True |
| difficulty_level | string | True |
| video_identity_conflict | boolean | True |
| youtube_video_id | string | True |
| has_valid_video_id | boolean | True |
| canonical_video_url | string | True |
| normalized_difficulty | string | True |
| tutorial_content_status | string | True |
| usage_status | string | True |
| link_validation_status | string | True |
| content_review_status | string | True |
| is_video_downloaded | boolean | True |
| metadata_completeness_score | integer | True |
| source_association_count | long | True |
| source_collections | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_source_names | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_original_categories | {"type": "array", "elementType": "string", "containsNull": true} | True |
| associated_refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| associated_lesson_urls | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_licenses | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_content_statuses | {"type": "array", "elementType": "string", "containsNull": true} | True |
| consolidated_content_status | string | True |
| is_learning_video_candidate | boolean | True |
| display_title | string | True |
| display_creator | string | True |
| category_validation_status | string | True |

### workspace.art_silver.tutorial_videos_screened

| Column | Data type | Nullable |
|---|---|---|
| video_uid | string | True |
| collection_name | string | True |
| source_name | string | True |
| source_record_id | string | True |
| recorded_video_id | string | True |
| title | string | True |
| creator | string | True |
| description | string | True |
| source_video_url | string | True |
| lesson_page_url | string | True |
| original_category | string | True |
| refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| recorded_technique | string | True |
| source_tutorial_role | string | True |
| duration_seconds | long | True |
| transcript_word_count | long | True |
| recorded_license | string | True |
| difficulty_level | string | True |
| video_identity_conflict | boolean | True |
| youtube_video_id | string | True |
| has_valid_video_id | boolean | True |
| canonical_video_url | string | True |
| normalized_difficulty | string | True |
| tutorial_content_status | string | True |
| usage_status | string | True |
| link_validation_status | string | True |
| content_review_status | string | True |
| is_video_downloaded | boolean | True |
| metadata_completeness_score | integer | True |
| source_association_count | long | True |
| source_collections | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_source_names | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_original_categories | {"type": "array", "elementType": "string", "containsNull": true} | True |
| associated_refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| associated_lesson_urls | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_licenses | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_content_statuses | {"type": "array", "elementType": "string", "containsNull": true} | True |
| consolidated_content_status | string | True |
| is_learning_video_candidate | boolean | True |
| display_title | string | True |
| display_creator | string | True |
| category_validation_status | string | True |
| additional_scope_exclusion | boolean | True |
| learning_integration_status | string | True |

## art_gold

### workspace.art_gold.artwork_catalog

| Column | Data type | Nullable |
|---|---|---|
| artwork_uid | string | True |
| image_sha256 | string | True |
| display_title | string | True |
| display_creator | string | True |
| title_origin | string | True |
| description | string | True |
| collection_name | string | True |
| source_name | string | True |
| source_record_id | string | True |
| source_page | string | True |
| image_path | string | True |
| image_format | string | True |
| width | long | True |
| height | long | True |
| file_size_bytes | long | True |
| artwork_origin | string | True |
| license | string | True |
| license_url | string | True |
| credit | string | True |
| rights_review_status | string | True |
| curated_visual_status | string | True |
| visual_evidence_level | string | True |
| gallery_curation_tier | string | True |
| is_curated_gallery_candidate | boolean | True |
| is_publication_approved | boolean | True |
| publication_status | string | True |
| refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| refined_category_names | {"type": "array", "elementType": "string", "containsNull": true} | True |
| original_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| original_category_names | {"type": "array", "elementType": "string", "containsNull": true} | True |
| guided_lesson_uids | {"type": "array", "elementType": "string", "containsNull": true} | True |
| guided_lesson_count | long | True |
| has_refined_categories | boolean | True |
| has_guided_learning | boolean | True |
| has_recorded_license | boolean | True |
| has_recorded_source_page | boolean | True |
| has_local_image_reference | boolean | True |
| artwork_origin_label | string | True |

### workspace.art_gold.category_directory

| Column | Data type | Nullable |
|---|---|---|
| family_id | integer | True |
| refined_category_id | integer | True |
| category_name | string | True |
| collection_query | string | True |
| target_min_image_associations | integer | True |
| target_preferred_image_associations | integer | True |
| target_tutorial_candidates | integer | True |
| is_active | boolean | True |
| is_optional_digital | boolean | True |
| taxonomy_version | string | True |
| family_name | string | True |
| classification_dimension | string | True |
| category_key | string | True |
| artwork_count | long | True |
| external_painting_lesson_count | long | True |
| guided_lesson_count | long | True |
| knowledge_topic_count | long | True |
| educational_reference_count | long | True |
| tutorial_video_count | long | True |
| has_learning_resources | boolean | True |
| has_artwork_associations | boolean | True |
| has_artwork_and_learning | boolean | True |
| provisional_gallery_count | long | True |
| approved_gallery_count | long | True |
| family_description | string | True |
| category_slug | string | True |
| learning_resource_count | long | True |
| learning_availability_status | string | True |
| gallery_availability_status | string | True |
| coverage_scope | string | True |
| display_order | integer | True |
| gold_updated_at_utc | timestamp | True |

### workspace.art_gold.category_family_summary

| Column | Data type | Nullable |
|---|---|---|
| family_id | integer | True |
| family_name | string | True |
| family_description | string | True |
| category_count | long | True |
| categories_with_learning | long | True |
| categories_with_artwork | long | True |
| categories_with_approved_gallery | long | True |
| learning_association_count | long | True |
| learning_category_coverage_percent | double | True |
| counting_scope | string | True |

### workspace.art_gold.educational_reference_directory

| Column | Data type | Nullable |
|---|---|---|
| canonical_resource_url | string | True |
| educational_resource_uid | string | True |
| collection_name | string | True |
| source_record_id | string | True |
| source_name | string | True |
| title | string | True |
| creator | string | True |
| resource_url | string | True |
| resource_type | string | True |
| medium | string | True |
| refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| original_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| http_status | integer | True |
| access_status | string | True |
| resolved_url | string | True |
| checked_at_utc | string | True |
| review_status | string | True |
| has_valid_resource_url | boolean | True |
| validated_refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| validated_original_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| invalid_category_id_count | integer | True |
| usage_status | string | True |
| content_validation_status | string | True |
| current_availability_verified | boolean | True |
| metadata_completeness_score | integer | True |
| source_association_count | long | True |
| source_collections | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_source_names | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_resource_types | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_access_statuses | {"type": "array", "elementType": "string", "containsNull": true} | True |
| associated_refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| associated_original_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| lesson_uid | string | True |
| lesson_content_status | string | True |
| educational_resource_role | string | True |
| reference_access_status | string | True |
| is_educational_library_candidate | boolean | True |
| website_delivery | string | True |
| website_reference_status | string | True |
| gold_updated_at_utc | timestamp | True |

### workspace.art_gold.external_lesson_directory

| Column | Data type | Nullable |
|---|---|---|
| resource_id | string | True |
| source_name | string | True |
| instructor | string | True |
| title | string | True |
| tutorial_url | string | True |
| medium | string | True |
| category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| artwork_image_reference | string | True |
| video_links | {"type": "array", "elementType": "string", "containsNull": true} | True |
| materials | {"type": "array", "elementType": "string", "containsNull": true} | True |
| difficulty_level | string | True |
| artwork_origin | string | True |
| image_usage_status | string | True |
| review_status | string | True |
| collection_status | string | True |
| collected_at_utc | string | True |
| _bronze_dataset_name | string | True |
| _bronze_source_location | string | True |
| _bronze_source_format | string | True |
| _bronze_ingested_at | timestamp | True |
| _bronze_batch_id | string | True |
| canonical_tutorial_url | string | True |
| has_valid_tutorial_url | boolean | True |
| lesson_uid | string | True |
| normalized_difficulty | string | True |
| raw_materials | {"type": "array", "elementType": "string", "containsNull": true} | True |
| normalized_materials | {"type": "array", "elementType": "string", "containsNull": true} | True |
| cleaned_materials | {"type": "array", "elementType": "string", "containsNull": true} | True |
| raw_material_count | integer | True |
| cleaned_material_count | integer | True |
| material_entries_removed | integer | True |
| materials_review_status | string | True |
| associated_video_uids | {"type": "array", "elementType": "string", "containsNull": true} | True |
| associated_video_count | integer | True |
| has_associated_video | boolean | True |
| validated_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| invalid_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| category_review_status | string | True |
| lesson_content_status | string | True |
| display_title | string | True |
| display_instructor | string | True |
| content_origin | string | True |
| tutorial_usage_status | string | True |
| image_publication_approved | boolean | True |
| link_validation_status | string | True |
| content_validation_status | string | True |
| learning_metadata_score | integer | True |
| is_practical_lesson_candidate | boolean | True |
| tutorial_url_format_valid | boolean | True |
| has_materials | boolean | True |
| search_text | string | True |
| website_lesson_delivery | string | True |
| website_image_display_allowed | boolean | True |
| website_review_status | string | True |
| gold_updated_at_utc | timestamp | True |
| candidate_video_link_count | long | True |
| has_candidate_video | boolean | True |

### workspace.art_gold.external_lesson_video_links

| Column | Data type | Nullable |
|---|---|---|
| video_uid | string | True |
| resource_id | string | True |
| display_title | string | True |
| canonical_video_url | string | True |
| learning_integration_status | string | True |
| relationship_type | string | True |
| link_review_status | string | True |
| video_directory_candidate | boolean | True |
| video_url_format_valid | boolean | True |
| current_video_screening_status | string | True |
| eligible_for_candidate_listing | boolean | True |
| website_link_status | string | True |

### workspace.art_gold.featured_art_collections

| Column | Data type | Nullable |
|---|---|---|
| collection_id | integer | True |
| original_category_id | integer | True |
| collection_name | string | True |
| collection_slug | string | True |
| collection_description | string | True |
| featured_refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| display_order | integer | True |
| is_featured | boolean | True |
| navigation_origin | string | True |
| associated_artwork_count | long | True |
| provisional_gallery_count | long | True |
| approved_gallery_count | long | True |
| artwork_with_guided_learning_count | long | True |
| external_painting_lesson_count | long | True |
| guided_lesson_count | long | True |
| knowledge_topic_count | long | True |
| educational_reference_count | long | True |
| tutorial_video_count | long | True |
| subcategory_count | long | True |
| subcategories_with_learning | long | True |
| learning_resource_count | long | True |
| cover_artwork_uid | string | True |
| cover_image_status | string | True |
| learning_availability_status | string | True |
| counting_scope | string | True |
| gold_updated_at_utc | timestamp | True |

### workspace.art_gold.featured_collection_artworks

| Column | Data type | Nullable |
|---|---|---|
| artwork_uid | string | True |
| collection_id | integer | True |
| navigation_methods | {"type": "array", "elementType": "string", "containsNull": true} | True |
| display_title | string | True |
| artwork_origin | string | True |
| curated_visual_status | string | True |
| is_curated_gallery_candidate | boolean | True |
| has_guided_learning | boolean | True |
| website_display_approved | boolean | True |
| association_review_status | string | True |

### workspace.art_gold.featured_collection_learning

| Column | Data type | Nullable |
|---|---|---|
| collection_id | integer | True |
| resource_type | string | True |
| resource_uid | string | True |
| connected_refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| resource_review_status | string | True |

### workspace.art_gold.featured_collection_learning_index

| Column | Data type | Nullable |
|---|---|---|
| collection_id | integer | True |
| resource_type | string | True |
| resource_uid | string | True |
| connected_refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| collection_association_review_status | string | True |
| resource_title | string | True |
| difficulty_level | string | True |
| duration_minutes | integer | True |
| duration_origin | string | True |
| resource_source | string | True |
| external_url | string | True |
| resource_description | string | True |
| approved_artwork_uid | string | True |
| resource_review_status | string | True |
| delivery_type | string | True |
| resource_key | string | True |
| is_internal_learning | boolean | True |
| supports_progress_tracking | boolean | True |
| has_approved_artwork | boolean | True |
| search_text | string | True |
| gold_updated_at_utc | timestamp | True |
| collection_name | string | True |
| collection_slug | string | True |
| display_order | integer | True |
| collection_search_text | string | True |

### workspace.art_gold.featured_collection_museum_summary

| Column | Data type | Nullable |
|---|---|---|
| collection_id | integer | True |
| collection_name | string | True |
| museum_discovery_count | long | True |

### workspace.art_gold.featured_collection_subcategories

| Column | Data type | Nullable |
|---|---|---|
| refined_category_id | integer | True |
| collection_id | integer | True |
| collection_name | string | True |
| collection_slug | string | True |
| category_name | string | True |
| category_slug | string | True |
| family_name | string | True |
| artwork_count | long | True |
| provisional_gallery_count | long | True |
| approved_gallery_count | long | True |
| learning_resource_count | long | True |
| has_learning_resources | boolean | True |
| relationship_type | string | True |
| subcategory_display_order | integer | True |

### workspace.art_gold.gallery_approved

| Column | Data type | Nullable |
|---|---|---|
| artwork_uid | string | True |
| image_sha256 | string | True |
| display_title | string | True |
| display_creator | string | True |
| title_origin | string | True |
| description | string | True |
| collection_name | string | True |
| source_name | string | True |
| source_record_id | string | True |
| source_page | string | True |
| image_path | string | True |
| image_format | string | True |
| width | long | True |
| height | long | True |
| file_size_bytes | long | True |
| artwork_origin | string | True |
| license | string | True |
| license_url | string | True |
| credit | string | True |
| rights_review_status | string | True |
| curated_visual_status | string | True |
| visual_evidence_level | string | True |
| gallery_curation_tier | string | True |
| is_curated_gallery_candidate | boolean | True |
| is_publication_approved | boolean | True |
| publication_status | string | True |
| refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| refined_category_names | {"type": "array", "elementType": "string", "containsNull": true} | True |
| original_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| original_category_names | {"type": "array", "elementType": "string", "containsNull": true} | True |
| guided_lesson_uids | {"type": "array", "elementType": "string", "containsNull": true} | True |
| guided_lesson_count | long | True |
| has_refined_categories | boolean | True |
| has_guided_learning | boolean | True |
| has_recorded_license | boolean | True |
| has_recorded_source_page | boolean | True |
| has_local_image_reference | boolean | True |
| artwork_origin_label | string | True |
| review_priority | integer | True |
| review_group | string | True |
| final_visual_review_required | boolean | True |
| rights_verification_required | boolean | True |
| attribution_review_required | boolean | True |
| website_image_status | string | True |
| gold_updated_at_utc | timestamp | True |

### workspace.art_gold.gallery_catalog

| Column | Data type | Nullable |
|---|---|---|
| artwork_uid | string | True |
| image_sha256 | string | True |
| display_title | string | True |
| display_creator | string | True |
| title_origin | string | True |
| description | string | True |
| collection_name | string | True |
| source_name | string | True |
| source_record_id | string | True |
| source_page | string | True |
| image_path | string | True |
| image_format | string | True |
| width | long | True |
| height | long | True |
| file_size_bytes | long | True |
| artwork_origin | string | True |
| license | string | True |
| license_url | string | True |
| credit | string | True |
| rights_review_status | string | True |
| curated_visual_status | string | True |
| visual_evidence_level | string | True |
| gallery_curation_tier | string | True |
| is_curated_gallery_candidate | boolean | True |
| is_publication_approved | boolean | True |
| publication_status | string | True |
| refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| refined_category_names | {"type": "array", "elementType": "string", "containsNull": true} | True |
| original_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| original_category_names | {"type": "array", "elementType": "string", "containsNull": true} | True |
| guided_lesson_uids | {"type": "array", "elementType": "string", "containsNull": true} | True |
| guided_lesson_count | long | True |
| has_refined_categories | boolean | True |
| has_guided_learning | boolean | True |
| has_recorded_license | boolean | True |
| has_recorded_source_page | boolean | True |
| has_local_image_reference | boolean | True |
| artwork_origin_label | string | True |
| review_priority | integer | True |
| review_group | string | True |
| final_visual_review_required | boolean | True |
| rights_verification_required | boolean | True |
| attribution_review_required | boolean | True |
| website_image_status | string | True |
| gold_updated_at_utc | timestamp | True |

### workspace.art_gold.gallery_category_associations

| Column | Data type | Nullable |
|---|---|---|
| artwork_uid | string | True |
| refined_category_id | integer | True |
| association_methods | {"type": "array", "elementType": "string", "containsNull": true} | True |
| category_name | string | True |
| family_name | string | True |
| category_slug | string | True |
| review_priority | integer | True |
| is_publication_approved | boolean | True |
| category_review_status | string | True |

### workspace.art_gold.gallery_priority_verification

| Column | Data type | Nullable |
|---|---|---|
| review_id | integer | True |
| artwork_uid | string | True |
| display_title | string | True |
| artwork_origin | string | True |
| review_priority | integer | True |
| image_path | string | True |
| file_exists | boolean | True |
| hash_verified | boolean | True |
| image_readable | boolean | True |
| display_success | boolean | True |
| error_message | string | True |
| technical_validation_passed | boolean | True |
| visual_review_decision | string | True |
| publication_review_decision | string | True |
| verified_at_utc | timestamp | True |

### workspace.art_gold.gallery_review_queue

| Column | Data type | Nullable |
|---|---|---|
| artwork_uid | string | True |
| display_title | string | True |
| display_creator | string | True |
| artwork_origin | string | True |
| gallery_curation_tier | string | True |
| review_priority | integer | True |
| image_path | string | True |
| source_name | string | True |
| source_page | string | True |
| license | string | True |
| license_url | string | True |
| credit | string | True |
| rights_review_status | string | True |
| refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| refined_category_names | {"type": "array", "elementType": "string", "containsNull": true} | True |
| guided_lesson_count | long | True |
| is_publication_approved | boolean | True |

### workspace.art_gold.gold_quality_validation

| Column | Data type | Nullable |
|---|---|---|
| validation_check | string | True |
| violation_count | long | True |
| validation_status | string | True |
| validated_at_utc | timestamp | True |

### workspace.art_gold.guided_lesson_category_links

| Column | Data type | Nullable |
|---|---|---|
| refined_category_id | integer | True |
| guided_lesson_uid | string | True |
| primary_category_id | integer | True |
| category_name | string | True |
| family_name | string | True |
| relationship_type | string | True |
| association_method | string | True |

### workspace.art_gold.guided_lesson_directory

| Column | Data type | Nullable |
|---|---|---|
| primary_category_id | integer | True |
| artwork_uid | string | True |
| guided_lesson_uid | string | True |
| lesson_id | integer | True |
| expected_artwork_title | string | True |
| lesson_title | string | True |
| related_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| difficulty_level | string | True |
| estimated_minutes | integer | True |
| lesson_description | string | True |
| materials | {"type": "array", "elementType": "string", "containsNull": true} | True |
| color_palette | {"type": "array", "elementType": {"type": "struct", "fields": [{"name": "color_name", "type": "string", "nullable": true, "metadata": {}}, {"name": "hex_code", "type": "string", "nullable": true, "metadata": {}}]}, "containsNull": true} | True |
| learning_objectives | {"type": "array", "elementType": "string", "containsNull": true} | True |
| learning_steps | {"type": "array", "elementType": {"type": "struct", "fields": [{"name": "step_title", "type": "string", "nullable": true, "metadata": {}}, {"name": "instructions", "type": "string", "nullable": true, "metadata": {}}, {"name": "estimated_minutes", "type": "integer", "nullable": true, "metadata": {}}]}, "containsNull": true} | True |
| common_mistakes | {"type": "array", "elementType": "string", "containsNull": true} | True |
| practical_tips | {"type": "array", "elementType": "string", "containsNull": true} | True |
| practice_exercise | string | True |
| prerequisite_topic_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| content_origin | string | True |
| content_review_status | string | True |
| duration_origin | string | True |
| includes_drying_time | boolean | True |
| physical_execution_verified | boolean | True |
| stage_images_available | boolean | True |
| content_version | string | True |
| created_at_utc | timestamp | True |
| image_sha256 | string | True |
| matched_artwork_title | string | True |
| artwork_origin | string | True |
| artwork_publication_approved | boolean | True |
| artwork_usage_note | string | True |
| palette_usage_note | string | True |
| total_step_minutes | integer | True |
| step_count | long | True |
| step_duration_sum | long | True |
| connected_category_count | long | True |
| prerequisite_topic_count | long | True |
| related_video_candidate_count | long | True |
| website_artwork_display_allowed | boolean | True |
| primary_category_name | string | True |
| material_count | integer | True |
| palette_color_count | integer | True |
| learning_objective_count | integer | True |
| common_mistake_count | integer | True |
| practical_tip_count | integer | True |
| has_practice_exercise | boolean | True |
| supports_material_checklist | boolean | True |
| supports_color_palette | boolean | True |
| supports_step_progress_tracking | boolean | True |
| has_related_video_candidates | boolean | True |
| website_artwork_uid | string | True |
| website_image_status | string | True |
| website_content_type | string | True |
| search_text | string | True |
| gold_updated_at_utc | timestamp | True |

### workspace.art_gold.guided_lesson_knowledge_links

| Column | Data type | Nullable |
|---|---|---|
| topic_id | integer | True |
| guided_lesson_uid | string | True |
| knowledge_uid | string | True |
| topic_title | string | True |
| relationship_type | string | True |

### workspace.art_gold.guided_lesson_step_directory

| Column | Data type | Nullable |
|---|---|---|
| guided_lesson_uid | string | True |
| step_number | integer | True |
| step_title | string | True |
| instructions | string | True |
| estimated_minutes | integer | True |
| lesson_step_uid | string | True |
| stage_image_status | string | True |
| step_display_order | integer | True |
| supports_completion_tracking | boolean | True |
| stage_image_display_allowed | boolean | True |
| website_step_format | string | True |

### workspace.art_gold.guided_lesson_video_links

| Column | Data type | Nullable |
|---|---|---|
| video_uid | string | True |
| guided_lesson_uid | string | True |
| lesson_title | string | True |
| display_title | string | True |
| canonical_video_url | string | True |
| normalized_difficulty | string | True |
| relevance_score | integer | True |
| display_rank | integer | True |
| relationship_type | string | True |
| link_review_status | string | True |
| video_directory_candidate | boolean | True |
| video_url_format_valid | boolean | True |
| current_video_screening_status | string | True |
| eligible_for_candidate_listing | boolean | True |
| website_link_status | string | True |

### workspace.art_gold.knowledge_category_links

| Column | Data type | Nullable |
|---|---|---|
| refined_category_id | integer | True |
| knowledge_uid | string | True |
| topic_id | integer | True |
| category_name | string | True |
| family_id | integer | True |
| family_name | string | True |
| association_method | string | True |
| association_review_status | string | True |

### workspace.art_gold.knowledge_reference_links

| Column | Data type | Nullable |
|---|---|---|
| reference_source | string | True |
| knowledge_uid | string | True |
| educational_resource_uid | string | True |
| reference_title | string | True |
| canonical_resource_url | string | True |
| reference_access_status | string | True |
| educational_resource_role | string | True |
| relationship_type | string | True |
| citation_validation_status | string | True |
| usage_status | string | True |

### workspace.art_gold.knowledge_topic_directory

| Column | Data type | Nullable |
|---|---|---|
| knowledge_uid | string | True |
| module_id | integer | True |
| topic_id | integer | True |
| topic_title | string | True |
| difficulty_level | string | True |
| estimated_minutes | integer | True |
| overview | string | True |
| key_concepts | {"type": "array", "elementType": "string", "containsNull": true} | True |
| materials | {"type": "array", "elementType": "string", "containsNull": true} | True |
| learning_steps | {"type": "array", "elementType": "string", "containsNull": true} | True |
| common_mistakes | {"type": "array", "elementType": "string", "containsNull": true} | True |
| practice_exercise | string | True |
| learning_outcomes | {"type": "array", "elementType": "string", "containsNull": true} | True |
| related_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| supplementary_reference_sources | {"type": "array", "elementType": "string", "containsNull": true} | True |
| content_origin | string | True |
| content_type | string | True |
| content_review_status | string | True |
| duration_origin | string | True |
| content_version | string | True |
| created_at_utc | timestamp | True |
| module_name | string | True |
| connected_category_count | long | True |
| reference_count | long | True |
| topic_slug | string | True |
| concept_count | integer | True |
| learning_step_count | integer | True |
| material_count | integer | True |
| common_mistake_count | integer | True |
| learning_outcome_count | integer | True |
| has_practice_exercise | boolean | True |
| website_content_type | string | True |
| search_text | string | True |
| gold_updated_at_utc | timestamp | True |

### workspace.art_gold.learning_category_index

| Column | Data type | Nullable |
|---|---|---|
| refined_category_id | integer | True |
| resource_type | string | True |
| resource_uid | string | True |
| relationship_methods | {"type": "array", "elementType": "string", "containsNull": true} | True |
| relationship_review_statuses | {"type": "array", "elementType": "string", "containsNull": true} | True |
| relationship_semantically_verified | boolean | True |
| resource_title | string | True |
| difficulty_level | string | True |
| duration_minutes | integer | True |
| duration_origin | string | True |
| resource_source | string | True |
| external_url | string | True |
| resource_description | string | True |
| approved_artwork_uid | string | True |
| resource_review_status | string | True |
| delivery_type | string | True |
| resource_key | string | True |
| is_internal_learning | boolean | True |
| supports_progress_tracking | boolean | True |
| has_approved_artwork | boolean | True |
| search_text | string | True |
| gold_updated_at_utc | timestamp | True |
| category_name | string | True |
| category_slug | string | True |
| family_id | integer | True |
| family_name | string | True |
| category_search_text | string | True |

### workspace.art_gold.learning_discovery_summary

| Column | Data type | Nullable |
|---|---|---|
| refined_category_id | integer | True |
| category_name | string | True |
| category_slug | string | True |
| family_id | integer | True |
| family_name | string | True |
| tutorial_video_count | long | True |
| external_painting_lesson_count | long | True |
| knowledge_topic_count | long | True |
| guided_lesson_count | long | True |
| educational_reference_count | long | True |
| total_learning_resource_count | long | True |
| has_learning_resources | boolean | True |
| coverage_scope | string | True |

### workspace.art_gold.learning_module_directory

| Column | Data type | Nullable |
|---|---|---|
| module_id | integer | True |
| module_name | string | True |
| module_description | string | True |
| display_order | integer | True |
| topic_count | long | True |
| estimated_total_minutes | long | True |
| module_status | string | True |
| actual_topic_count | long | True |
| actual_estimated_minutes | long | True |
| total_learning_steps | long | True |
| practice_exercise_count | long | True |
| website_content_type | string | True |
| gold_updated_at_utc | timestamp | True |

### workspace.art_gold.learning_resource_directory

| Column | Data type | Nullable |
|---|---|---|
| resource_uid | string | True |
| resource_type | string | True |
| resource_title | string | True |
| difficulty_level | string | True |
| duration_minutes | integer | True |
| duration_origin | string | True |
| resource_source | string | True |
| external_url | string | True |
| resource_description | string | True |
| approved_artwork_uid | string | True |
| resource_review_status | string | True |
| delivery_type | string | True |
| resource_key | string | True |
| is_internal_learning | boolean | True |
| supports_progress_tracking | boolean | True |
| has_approved_artwork | boolean | True |
| search_text | string | True |
| gold_updated_at_utc | timestamp | True |

### workspace.art_gold.museum_catalog

| Column | Data type | Nullable |
|---|---|---|
| museum_uid | string | True |
| source_name | string | True |
| source_record_id | string | True |
| display_title | string | True |
| display_artist | string | True |
| display_medium | string | True |
| display_description | string | True |
| raw_classification | string | True |
| technique | string | True |
| image_locator | string | True |
| image_kind | string | True |
| record_url | string | True |
| metadata_rights | string | True |
| image_rights | string | True |
| metadata_rights_status | string | True |
| image_rights_status | string | True |
| rights_review_status | string | True |
| original_category_id | integer | True |
| candidate_category | string | True |
| museum_mapping_status | string | True |
| metadata_completeness_score | integer | True |
| has_image_reference | boolean | True |
| has_source_record_url | boolean | True |
| is_museum_discovery_candidate | boolean | True |
| image_publication_approved | boolean | True |
| search_text | string | True |
| website_image_status | string | True |
| image_reference_verified | boolean | True |
| content_origin | string | True |
| gold_updated_at_utc | timestamp | True |

### workspace.art_gold.museum_discovery_directory

| Column | Data type | Nullable |
|---|---|---|
| original_category_id | integer | True |
| museum_uid | string | True |
| source_name | string | True |
| source_record_id | string | True |
| display_title | string | True |
| display_artist | string | True |
| display_medium | string | True |
| display_description | string | True |
| raw_classification | string | True |
| technique | string | True |
| image_locator | string | True |
| image_kind | string | True |
| record_url | string | True |
| metadata_rights | string | True |
| image_rights | string | True |
| metadata_rights_status | string | True |
| image_rights_status | string | True |
| rights_review_status | string | True |
| candidate_category | string | True |
| museum_mapping_status | string | True |
| metadata_completeness_score | integer | True |
| has_image_reference | boolean | True |
| has_source_record_url | boolean | True |
| is_museum_discovery_candidate | boolean | True |
| image_publication_approved | boolean | True |
| search_text | string | True |
| website_image_status | string | True |
| image_reference_verified | boolean | True |
| content_origin | string | True |
| gold_updated_at_utc | timestamp | True |
| original_category_name | string | True |
| original_category_slug | string | True |
| discovery_status | string | True |

### workspace.art_gold.museum_featured_collection_associations

| Column | Data type | Nullable |
|---|---|---|
| collection_id | integer | True |
| collection_name | string | True |
| museum_uid | string | True |
| original_category_id | integer | True |
| association_method | string | True |

### workspace.art_gold.museum_original_category_associations

| Column | Data type | Nullable |
|---|---|---|
| museum_uid | string | True |
| original_category_id | integer | True |
| original_category_name | string | True |

### workspace.art_gold.museum_refined_category_candidates

| Column | Data type | Nullable |
|---|---|---|
| refined_category_id | integer | True |
| original_category_id | integer | True |
| museum_uid | string | True |
| original_category_name | string | True |
| category_name | string | True |
| category_slug | string | True |
| family_name | string | True |
| association_method | string | True |
| association_review_status | string | True |

### workspace.art_gold.museum_source_summary

| Column | Data type | Nullable |
|---|---|---|
| source_name | string | True |
| metadata_record_count | long | True |
| discovery_candidate_count | long | True |
| image_reference_count | long | True |
| approved_image_count | long | True |

### workspace.art_gold.open_access_cover_candidates

| Column | Data type | Nullable |
|---|---|---|
| artwork_uid | string | True |
| category_name | string | True |
| refined_category_id | integer | True |
| review_status | string | True |

### workspace.art_gold.original_category_directory

| Column | Data type | Nullable |
|---|---|---|
| original_category_id | integer | True |
| original_category_name | string | True |
| taxonomy_version | string | True |
| category_key | string | True |

### workspace.art_gold.original_category_navigation

| Column | Data type | Nullable |
|---|---|---|
| original_category_id | integer | True |
| original_category_name | string | True |
| taxonomy_version | string | True |
| category_key | string | True |
| collection_id | integer | True |
| collection_slug | string | True |
| is_featured_collection | boolean | True |
| original_category_slug | string | True |

### workspace.art_gold.platform_analytics

| Column | Data type | Nullable |
|---|---|---|
| metric_name | string | True |
| metric_value | double | True |
| metric_unit | string | True |
| metric_scope | string | True |
| recorded_at_utc | timestamp | True |

### workspace.art_gold.taxonomy_mapping

| Column | Data type | Nullable |
|---|---|---|
| refined_category_id | integer | True |
| original_category_id | integer | True |
| relationship_type | string | True |
| mapping_method | string | True |
| mapping_review_status | string | True |
| original_category_name | string | True |
| category_name | string | True |
| family_id | integer | True |
| family_name | string | True |

### workspace.art_gold.tutorial_category_associations

| Column | Data type | Nullable |
|---|---|---|
| video_uid | string | True |
| refined_category_id | integer | True |
| category_name | string | True |
| family_name | string | True |
| mapping_methods | {"type": "array", "elementType": "string", "containsNull": true} | True |
| mapping_review_status | string | True |

### workspace.art_gold.tutorial_directory

| Column | Data type | Nullable |
|---|---|---|
| video_uid | string | True |
| collection_name | string | True |
| source_name | string | True |
| source_record_id | string | True |
| recorded_video_id | string | True |
| title | string | True |
| creator | string | True |
| description | string | True |
| source_video_url | string | True |
| lesson_page_url | string | True |
| original_category | string | True |
| refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| recorded_technique | string | True |
| source_tutorial_role | string | True |
| duration_seconds | long | True |
| transcript_word_count | long | True |
| recorded_license | string | True |
| difficulty_level | string | True |
| video_identity_conflict | boolean | True |
| youtube_video_id | string | True |
| has_valid_video_id | boolean | True |
| canonical_video_url | string | True |
| normalized_difficulty | string | True |
| tutorial_content_status | string | True |
| usage_status | string | True |
| link_validation_status | string | True |
| content_review_status | string | True |
| is_video_downloaded | boolean | True |
| metadata_completeness_score | integer | True |
| source_association_count | long | True |
| source_collections | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_source_names | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_original_categories | {"type": "array", "elementType": "string", "containsNull": true} | True |
| associated_refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| associated_lesson_urls | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_licenses | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_content_statuses | {"type": "array", "elementType": "string", "containsNull": true} | True |
| consolidated_content_status | string | True |
| is_learning_video_candidate | boolean | True |
| display_title | string | True |
| display_creator | string | True |
| category_validation_status | string | True |
| additional_scope_exclusion | boolean | True |
| learning_integration_status | string | True |
| url_format_valid | boolean | True |
| is_directory_candidate | boolean | True |
| website_video_delivery | string | True |
| website_review_status | string | True |
| search_text | string | True |
| gold_updated_at_utc | timestamp | True |
| directory_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| directory_category_names | {"type": "array", "elementType": "string", "containsNull": true} | True |
| has_category_association | boolean | True |

### workspace.art_gold.video_catalog

| Column | Data type | Nullable |
|---|---|---|
| video_uid | string | True |
| collection_name | string | True |
| source_name | string | True |
| source_record_id | string | True |
| recorded_video_id | string | True |
| title | string | True |
| creator | string | True |
| description | string | True |
| source_video_url | string | True |
| lesson_page_url | string | True |
| original_category | string | True |
| refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| recorded_technique | string | True |
| source_tutorial_role | string | True |
| duration_seconds | long | True |
| transcript_word_count | long | True |
| recorded_license | string | True |
| difficulty_level | string | True |
| video_identity_conflict | boolean | True |
| youtube_video_id | string | True |
| has_valid_video_id | boolean | True |
| canonical_video_url | string | True |
| normalized_difficulty | string | True |
| tutorial_content_status | string | True |
| usage_status | string | True |
| link_validation_status | string | True |
| content_review_status | string | True |
| is_video_downloaded | boolean | True |
| metadata_completeness_score | integer | True |
| source_association_count | long | True |
| source_collections | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_source_names | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_original_categories | {"type": "array", "elementType": "string", "containsNull": true} | True |
| associated_refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| associated_lesson_urls | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_licenses | {"type": "array", "elementType": "string", "containsNull": true} | True |
| recorded_content_statuses | {"type": "array", "elementType": "string", "containsNull": true} | True |
| consolidated_content_status | string | True |
| is_learning_video_candidate | boolean | True |
| display_title | string | True |
| display_creator | string | True |
| category_validation_status | string | True |
| additional_scope_exclusion | boolean | True |
| learning_integration_status | string | True |
| url_format_valid | boolean | True |
| is_directory_candidate | boolean | True |
| website_video_delivery | string | True |
| website_review_status | string | True |
| search_text | string | True |
| gold_updated_at_utc | timestamp | True |

### workspace.art_gold.website_category_covers_v26

| Column | Data type | Nullable |
|---|---|---|
| actual_artwork | boolean | True |
| category_id | string | True |
| category_name | string | True |
| cover_path | string | True |
| scope | string | True |

### workspace.art_gold.website_educational_category_links

| Column | Data type | Nullable |
|---|---|---|
| refined_category_id | integer | True |
| learning_project_uid | string | True |

### workspace.art_gold.website_educational_projects

| Column | Data type | Nullable |
|---|---|---|
| learning_project_uid | string | True |
| source_name | string | True |
| lesson_title | string | True |
| source_author | string | True |
| lesson_url | string | True |
| primary_category | string | True |
| refined_category_id | integer | True |
| original_category_id | integer | True |
| category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| difficulty_level | string | True |
| artwork_image_reference | string | True |
| video_links | {"type": "array", "elementType": "string", "containsNull": true} | True |
| has_material_section | boolean | True |
| access_status | string | True |
| content_review_status | string | True |
| image_rights_status | string | True |
| image_publication_approved | boolean | True |
| collected_at_utc | timestamp | True |
| resource_type | string | True |
| has_video | boolean | True |
| has_image_reference | boolean | True |
| taxonomy_mapping_status | string | True |
| website_display_type | string | True |
| website_image_display_allowed | boolean | True |
| website_image_url | string | True |
| integrated_at_utc | timestamp | True |

### workspace.art_gold.website_final_category_covers

| Column | Data type | Nullable |
|---|---|---|
| scope | string | True |
| category_id | integer | True |
| category_name | string | True |
| cover_path | string | True |
| cover_provenance | string | True |
| file_available | boolean | True |
| updated_at | timestamp | True |

### workspace.art_gold.website_original_assets

| Column | Data type | Nullable |
|---|---|---|
| artwork_uid | string | True |
| artwork_title | string | True |
| website_asset_path | string | True |
| artwork_provenance | string | True |

### workspace.art_gold.website_public_category_covers_v36

| Column | Data type | Nullable |
|---|---|---|
| scope | string | True |
| category_id | integer | True |
| category_name | string | True |
| cover_path | string | True |
| cover_provenance | string | True |
| cover_status | string | True |
| canonical_scope | string | True |
| canonical_id | integer | True |
| file_available | boolean | True |
| updated_at | timestamp | True |

### workspace.art_gold.website_reviewed_artwork_v26

| Column | Data type | Nullable |
|---|---|---|
| artwork_origin | string | True |
| artwork_provenance | string | True |
| artwork_title | string | True |
| artwork_uid | string | True |
| collection_ids | {"type": "array", "elementType": "string", "containsNull": true} | True |
| credit | string | True |
| display_creator | string | True |
| display_title | string | True |
| final_review_id | long | True |
| image_sha256 | string | True |
| image_url | string | True |
| license | string | True |
| license_url | string | True |
| original_category_ids | {"type": "array", "elementType": "string", "containsNull": true} | True |
| refined_category_ids | {"type": "array", "elementType": "string", "containsNull": true} | True |
| source_page | string | True |
| visual_review_status | string | True |
| website_asset_path | string | True |
| website_publication_status | string | True |

### workspace.art_gold.website_starter_guides

| Column | Data type | Nullable |
|---|---|---|
| resource_uid | string | True |
| scope | string | True |
| category_id | integer | True |
| category_name | string | True |
| resource_title | string | True |
| description | string | True |
| materials | string | True |
| practice_steps | {"type": "array", "elementType": "string", "containsNull": true} | True |
| exercise | string | True |
| resource_url | string | True |
| provenance | string | True |

### workspace.art_gold.website_tutorial_artwork_directory

| Column | Data type | Nullable |
|---|---|---|
| image_uid | string | True |
| lesson_uid | string | True |
| lesson_title | string | True |
| lesson_url | string | True |
| source_name | string | True |
| primary_category | string | True |
| image_url | string | True |
| image_alt_text | string | True |
| image_position | integer | True |
| image_role | string | True |
| candidate_rank | integer | True |
| extraction_method | string | True |
| visual_review_status | string | True |
| rights_review_status | string | True |
| image_downloaded | boolean | True |
| publication_approved | boolean | True |
| collected_at_utc | timestamp | True |
| artwork_priority | integer | True |
| website_candidate_rank | integer | True |
| website_artwork_status | string | True |
| website_image_display_allowed | boolean | True |
| local_image_path | string | True |
| website_image_url | string | True |
| original_tutorial_available | boolean | True |
| prepared_at_utc | timestamp | True |

### workspace.art_gold.website_tutorial_image_references

| Column | Data type | Nullable |
|---|---|---|
| image_uid | string | True |
| lesson_uid | string | True |
| lesson_title | string | True |
| lesson_url | string | True |
| source_name | string | True |
| primary_category | string | True |
| image_url | string | True |
| image_alt_text | string | True |
| image_position | integer | True |
| image_role | string | True |
| candidate_rank | integer | True |
| extraction_method | string | True |
| visual_review_status | string | True |
| rights_review_status | string | True |
| image_downloaded | boolean | True |
| publication_approved | boolean | True |
| collected_at_utc | timestamp | True |

### workspace.art_gold.website_visual_review_queue

| Column | Data type | Nullable |
|---|---|---|
| artwork_uid | string | True |
| review_id | integer | True |
| image_readable | boolean | True |
| hash_verified | boolean | True |
| technical_validation_passed | boolean | True |
| technical_error | string | True |
| image_sha256 | string | True |
| display_title | string | True |
| display_creator | string | True |
| image_path | string | True |
| artwork_origin | string | True |
| source_name | string | True |
| source_page | string | True |
| license | string | True |
| license_url | string | True |
| credit | string | True |
| curated_visual_status | string | True |
| is_curated_gallery_candidate | boolean | True |
| refined_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| original_category_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| review_collection_ids | {"type": "array", "elementType": "integer", "containsNull": true} | True |
| review_collection_names | {"type": "array", "elementType": "string", "containsNull": true} | True |
| visual_review_decision | string | True |
| publication_review_decision | string | True |
| is_publication_approved | boolean | True |
| review_created_at_utc | timestamp | True |
