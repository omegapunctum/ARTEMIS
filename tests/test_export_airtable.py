import unittest
import uuid

from scripts.export_airtable import (
    aggregate_issues,
    attach_source_media_refs,
    attach_relation_ids,
    build_id_aliases,
    build_geojson_features,
    build_validation_report,
    collect_semantic_quality_warnings,
    get_etl_error,
    get_canonical_publish_id,
    get_dedupe_key,
    get_origin_key,
    is_uuid_v4,
    is_direct_media_asset_url,
    map_feature_media_refs,
    map_feature_source_refs,
    map_layers,
    map_media,
    map_relations,
    map_relation_source_refs,
    map_record,
    map_sources,
    finalize_relations,
    normalize_coordinates_confidence,
    normalize_coordinates_source,
    select_publishable_layers,
    validate_feature,
)


class ExportAirtableIdempotencyTests(unittest.TestCase):
    def _build_mapped(self, **overrides):
        base = {
            "id": "550e8400-e29b-41d4-a716-446655440000",
            "source_record_id": "recFeature2",
            "airtable_record_id": "recFeature2",
            "validated": True,
            "source_url": "https://example.com/source",
            "longitude": 10.0,
            "latitude": 10.0,
            "_invalid_coordinates": False,
            "source_license": "CC BY",
            "coordinates_source": "expert estimate",
            "layer_id": "roman_empire",
            "coordinates_confidence": "exact",
            "layer_type": "biography",
            "name_ru": "Запись",
            "date_start": "1348",
        }
        base.update(overrides)
        if "_raw_date_start_present" not in base:
            base["_raw_date_start_present"] = bool(base.get("date_start"))
        return base

    def test_coordinates_confidence_legacy_normalization(self):
        self.assertEqual(normalize_coordinates_confidence("EXACT"), "exact")
        self.assertEqual(normalize_coordinates_confidence("APPROXIMATE±5km"), "approximate")
        self.assertEqual(normalize_coordinates_confidence("CONDITIONAL"), "conditional")

    def test_origin_key_priority(self):
        mapped = {
            "external_id": "draft:100",
            "airtable_record_id": "recAAA",
            "source_draft_id": "draft:100",
        }
        self.assertEqual(get_origin_key(mapped), "draft:100")

    def test_origin_key_fallback_to_airtable_record_id(self):
        mapped = {"external_id": None, "airtable_record_id": "recBBB", "source_draft_id": None}
        self.assertEqual(get_origin_key(mapped), "recBBB")

    def test_dedupe_key_fallback_without_origin(self):
        mapped = {"name_ru": "Test", "latitude": 1.0, "longitude": 2.0}
        self.assertEqual(get_dedupe_key(mapped), ("Test", 1.0, 2.0))

    def test_canonical_publish_id_uses_only_uuid_v4_business_id(self):
        mapped = {
            "id": "550e8400-e29b-41d4-a716-446655440000",
            "airtable_record_id": "recAAA",
            "external_id": "draft:100",
            "source_draft_id": "draft:100",
        }
        self.assertEqual(get_canonical_publish_id(mapped), "550e8400-e29b-41d4-a716-446655440000")
        self.assertIsNone(get_canonical_publish_id({**mapped, "id": "recAAA"}))

    def test_id_aliases_merge_historical_and_source_record_ids(self):
        mapped = self._build_mapped()
        aliases = build_id_aliases(
            [mapped],
            {
                "schema_version": 1,
                "aliases": {"legacy-business-id": mapped["id"]},
            },
        )
        self.assertEqual(aliases["schema_version"], 1)
        self.assertEqual(aliases["aliases"]["recFeature2"], mapped["id"])
        self.assertEqual(aliases["aliases"]["legacy-business-id"], mapped["id"])

    def test_map_layer_linked_record_to_public_layer_id(self):
        linked_map, _ = map_layers(
            [
                {
                    "id": "recLayer1",
                    "fields": {
                        "layer_id": "roman_empire",
                        "name_ru": "Римская империя",
                        "color_hex": "#112233",
                        "is_enabled": True,
                    },
                }
            ]
        )
        mapped = map_record(
            {"id": "recFeature1", "fields": {"layer_id": ["recLayer1"]}},
            [],
            linked_map,
        )
        self.assertEqual(mapped["layer_id"], "roman_empire")

    def test_coordinates_source_invalid_is_rejected(self):
        mapped = self._build_mapped(coordinates_source="Unknown source")
        warnings = []
        errors = []
        is_valid = validate_feature(mapped, {"roman_empire"}, warnings, errors)
        self.assertFalse(is_valid)
        self.assertTrue(any(e.get("reason") == "invalid_coordinates_source" for e in errors))

    def test_coordinates_source_allowed_is_not_rejected(self):
        mapped = self._build_mapped(coordinates_source="expert estimate")
        warnings = []
        errors = []
        is_valid = validate_feature(mapped, {"roman_empire"}, warnings, errors)
        self.assertTrue(is_valid)
        self.assertFalse(any(e.get("reason") == "invalid_coordinates_source" for e in errors))

    def test_coordinates_source_observed_trusted_values_are_allowed(self):
        observed_sources = ["Official Site", "Britannica", "Vatican", "UNESCO", "Pompidou Site", "PBS", "Dezeen", "Saylor"]
        for source in observed_sources:
            with self.subTest(source=source):
                mapped = self._build_mapped(coordinates_source=normalize_coordinates_source(source))
                warnings = []
                errors = []
                is_valid = validate_feature(mapped, {"roman_empire"}, warnings, errors)
                self.assertTrue(is_valid)
                self.assertFalse(any(e.get("reason") == "invalid_coordinates_source" for e in errors))

    def test_missing_id_rejected(self):
        warnings = []
        errors = []
        self.assertFalse(validate_feature(self._build_mapped(id=""), {"roman_empire"}, warnings, errors))
        self.assertTrue(any(e.get("reason") == "missing_id" for e in errors))

    def test_non_uuid_v4_id_rejected(self):
        warnings = []
        errors = []
        self.assertFalse(validate_feature(self._build_mapped(id="recLegacy"), {"roman_empire"}, warnings, errors))
        self.assertTrue(any(e.get("reason") == "invalid_id_uuid_v4" for e in errors))

    def test_missing_layer_id_rejected(self):
        warnings = []
        errors = []
        self.assertFalse(validate_feature(self._build_mapped(layer_id=None), {"roman_empire"}, warnings, errors))
        self.assertTrue(any(e.get("reason") == "missing_layer_id" for e in errors))

    def test_missing_name_ru_rejected(self):
        warnings = []
        errors = []
        self.assertFalse(validate_feature(self._build_mapped(name_ru=None), {"roman_empire"}, warnings, errors))
        self.assertTrue(any(e.get("reason") == "missing_name_ru" for e in errors))

    def test_missing_date_start_rejected(self):
        warnings = []
        errors = []
        self.assertFalse(validate_feature(self._build_mapped(date_start=None), {"roman_empire"}, warnings, errors))
        self.assertTrue(any(e.get("reason") == "missing_date_start" for e in errors))

    def test_missing_source_url_rejected(self):
        warnings = []
        errors = []
        self.assertFalse(validate_feature(self._build_mapped(source_url=None), {"roman_empire"}, warnings, errors))
        self.assertTrue(any(e.get("reason") == "missing_source_url" for e in errors))

    def test_invalid_enum_rejected(self):
        warnings = []
        errors = []
        self.assertFalse(
            validate_feature(
                self._build_mapped(layer_type="unknown_enum_value"),
                {"roman_empire"},
                warnings,
                errors,
            )
        )
        self.assertTrue(any(e.get("reason") == "invalid_layer_type" for e in errors))

    def test_broken_linked_record_rejected(self):
        linked_map, _ = map_layers(
            [{"id": "recLayer1", "fields": {"layer_id": "roman_empire", "name_ru": "Layer", "color_hex": "#112233", "is_enabled": True}}]
        )
        warnings = []
        mapped = map_record({"id": "recFeatureX", "fields": {"layer_id": ["recLayer1", "recLayer2"]}}, warnings, linked_map)
        errors = []
        self.assertFalse(validate_feature(self._build_mapped(**mapped), {"roman_empire"}, warnings, errors))
        self.assertTrue(any(e.get("reason") == "invalid_layer_link_format" for e in errors))

    def test_string_layer_fallback_is_supported(self):
        mapped = map_record({"id": "recFeatureY", "fields": {"layer_id": "roman_empire"}}, [], {})
        self.assertEqual(mapped["layer_id"], "roman_empire")
        self.assertFalse(mapped["_invalid_layer_link"])

    def test_geometry_with_missing_coordinate_rejected(self):
        warnings = []
        errors = []
        self.assertFalse(validate_feature(self._build_mapped(latitude=None), {"roman_empire"}, warnings, errors))
        self.assertTrue(any(e.get("reason") == "missing_geometry_coordinate" for e in errors))


class ExportAirtableSemanticGateTests(unittest.TestCase):
    def test_enabled_empty_layers_are_excluded_with_actionable_warning(self):
        layers = [
            {"layer_id": "used", "is_enabled": True},
            {"layer_id": "empty", "is_enabled": True},
            {"layer_id": "disabled", "is_enabled": False},
        ]
        features = [{"id": str(uuid.uuid4()), "layer_id": "used"}]

        published, warnings = select_publishable_layers(layers, features)

        self.assertEqual([layer["layer_id"] for layer in published], ["used"])
        self.assertEqual([warning["reason"] for warning in warnings], ["enabled_empty_layer_excluded"])
        self.assertEqual(warnings[0]["id"], "empty")

    def test_quality_warnings_cover_confidence_sources_dates_tags_and_media(self):
        features = []
        for index in range(3):
            features.append(
                {
                    "id": str(uuid.uuid4()),
                    "source_record_id": f"rec{index}",
                    "coordinates_confidence": "exact",
                    "tags": [],
                    "source_refs": [{"source_id": f"src{index}", "is_primary": True}],
                    "media_refs": [],
                    "date_start": "-3000" if index == 0 else "1900",
                    "date_end": "-2000" if index == 0 else "1901",
                }
            )

        warnings = collect_semantic_quality_warnings(features)
        reasons = [warning["reason"] for warning in warnings]

        self.assertEqual(reasons.count("missing_primary_media"), 3)
        self.assertEqual(reasons.count("broad_temporal_range"), 1)
        self.assertIn("uniform_coordinates_confidence", reasons)
        self.assertIn("missing_classification_depth", reasons)
        self.assertIn("weak_source_depth", reasons)

    def test_validation_report_names_blocking_errors_separately(self):
        error = {"reason": "invalid_id_uuid_v4", "severity": "critical"}
        warning = {"reason": "weak_source_depth", "severity": "warning"}

        report = build_validation_report(2, 1, 1, [warning], [error])

        self.assertEqual(report["schema_version"], 2)
        self.assertEqual(report["status"], "blocked")
        self.assertEqual(report["blocking_errors"], [error])
        self.assertEqual(report["blocking_errors_count"], 1)
        self.assertEqual(report["warnings"], [warning])


class ExportAirtablePipelineTests(unittest.TestCase):
    def _feature_record(self, *, record_id: str, validated: bool = True, coordinates_source: str = "UNESCO / Wikipedia"):
        return {
            "id": record_id,
            "fields": {
                "id": str(uuid.uuid4()),
                "layer_id": ["recLayer1"],
                "layer_type_enum": "biography",
                "name_ru": f"Запись {record_id}",
                "date_start": "1348",
                "longitude": 10.0,
                "latitude": 10.0,
                "validated": validated,
                "source_license_enum": "CC BY",
                "coordinates_confidence_enum": "exact",
                "source_url": "https://example.com/source",
                "coordinates_source": coordinates_source,
            },
        }

    def _run_pipeline(self, records):
        warnings = []
        errors = []
        linked_layers, layers = map_layers(
            [{"id": "recLayer1", "fields": {"layer_id": "roman_empire", "name_ru": "Рим", "color_hex": "#112233", "is_enabled": True}}]
        )
        mapped = [map_record(record, warnings, linked_layers) for record in records]
        valid_layer_ids = {layer["layer_id"] for layer in layers}

        valid_features = []
        rejected = []
        for item in mapped:
            if item.get("validated") is not True:
                rejected.append({"id": item.get("id"), "source_record_id": item.get("source_record_id"), "reasons": ["not_validated"]})
                continue
            record_errors_start = len(errors)
            if not validate_feature(item, valid_layer_ids, warnings, errors):
                reasons = [
                    issue.get("reason")
                    for issue in errors[record_errors_start:]
                    if issue.get("severity") == "critical" and issue.get("id") == item.get("source_record_id")
                ]
                rejected.append({"id": item.get("id"), "source_record_id": item.get("source_record_id"), "reasons": reasons or ["validation_failed"]})
                continue
            valid_features.append(item)

        geojson = build_geojson_features(valid_features, warnings, errors)
        validation_report = build_validation_report(
            total_records=len(records),
            valid_records=len(valid_features),
            skipped_records=len(records) - len(valid_features),
            warnings=warnings,
            errors=errors,
        )
        export_meta = {
            "records_total_source": len(records),
            "records_exported": len(valid_features),
            "records_geojson": len(geojson["features"]),
            "errors": len(errors),
            "warnings": len(warnings),
            "error_stats": aggregate_issues(errors),
            "warning_stats": aggregate_issues(warnings),
        }
        return geojson, rejected, validation_report, export_meta

    def test_catalog_coordinate_choices_and_feature_licenses(self):
        for source, license_name in (
            ("Wikidata", "CC0"),
            ("OpenStreetMap", "ODbL"),
            ("Wikimedia Commons", "CC BY-SA"),
        ):
            for field in ("source_license", "source_license_enum"):
                with self.subTest(source=source, field=field):
                    row = self._feature_record(record_id="recGeo", coordinates_source=[source])
                    row["fields"].pop("source_license_enum")
                    row["fields"][field] = license_name
                    mapped = map_record(row, [], {"recLayer1": "roman_empire"})
                    self.assertIsNone(get_etl_error(mapped))
                    geo, rejected, _, meta = self._run_pipeline([row])
                    self.assertEqual(rejected, [])
                    self.assertEqual(meta["errors"], 0)
                    props = geo["features"][0]["properties"]
                    self.assertEqual(props["coordinates_source"], source)
                    self.assertEqual(props["source_license"], license_name)

    def test_unknown_feature_license_is_still_rejected(self):
        row = self._feature_record(record_id="recBad", coordinates_source=["OpenStreetMap"])
        row["fields"]["source_license_enum"] = "ODbL-other"
        geo, rejected, _, _ = self._run_pipeline([row])
        self.assertEqual(geo["features"], [])
        self.assertIn("invalid_license", rejected[0]["reasons"])

    def test_happy_path_validated_record_is_in_geojson(self):
        record = self._feature_record(record_id="recA")
        geojson, rejected, report, meta = self._run_pipeline([record])
        self.assertEqual(geojson["type"], "FeatureCollection")
        self.assertEqual(len(geojson["features"]), 1)
        self.assertEqual(geojson["features"][0]["id"], record["fields"]["id"])
        self.assertTrue(is_uuid_v4(geojson["features"][0]["id"]))
        self.assertEqual(geojson["features"][0]["properties"]["source_record_id"], "recA")
        self.assertEqual(rejected, [])
        self.assertEqual(report["valid_records"], 1)
        self.assertEqual(meta["records_geojson"], 1)

    def test_mixed_path_has_validated_and_rejected(self):
        geojson, rejected, report, meta = self._run_pipeline(
            [
                self._feature_record(record_id="recA"),
                self._feature_record(record_id="recB", coordinates_source="broken-source"),
            ]
        )
        self.assertEqual(len(geojson["features"]), 1)
        self.assertEqual(len(rejected), 1)
        self.assertEqual(rejected[0]["source_record_id"], "recB")
        self.assertIn("invalid_coordinates_source", rejected[0]["reasons"])
        self.assertEqual(report["valid_records"], 1)
        self.assertEqual(report["skipped_records"], 1)
        self.assertEqual(meta["records_exported"], 1)
        self.assertEqual(meta["records_total_source"], 2)

    def test_empty_valid_path_keeps_empty_geojson_and_consistent_meta(self):
        geojson, rejected, report, meta = self._run_pipeline(
            [self._feature_record(record_id="recA", coordinates_source="broken-source")]
        )
        self.assertEqual(geojson["features"], [])
        self.assertEqual(len(rejected), 1)
        self.assertEqual(report["total_records"], 1)
        self.assertEqual(report["valid_records"], 0)
        self.assertEqual(report["skipped_records"], 1)
        self.assertEqual(meta["records_total_source"], 1)
        self.assertEqual(meta["records_exported"], 0)
        self.assertEqual(meta["records_geojson"], 0)
        self.assertEqual(meta["error_stats"].get("invalid_coordinates_source"), 1)

    def test_known_observed_coordinates_sources_do_not_increase_invalid_stats(self):
        records = [
            self._feature_record(record_id=f"rec-{idx}", coordinates_source=source)
            for idx, source in enumerate(
                ["Official Site", "Britannica", "Vatican", "UNESCO", "Pompidou Site", "PBS", "Dezeen", "Saylor"],
                start=1,
            )
        ]
        geojson, rejected, report, meta = self._run_pipeline(records)
        self.assertEqual(len(geojson["features"]), 8)
        self.assertEqual(rejected, [])
        self.assertEqual(report["valid_records"], 8)
        self.assertIsNone(meta["error_stats"].get("invalid_coordinates_source"))

    def test_unknown_coordinates_sources_stay_invalid(self):
        for coordinates_source in ("Random Blog", "Unknown Source"):
            with self.subTest(coordinates_source=coordinates_source):
                geojson, rejected, report, meta = self._run_pipeline(
                    [self._feature_record(record_id="rec-random", coordinates_source=coordinates_source)]
                )
                self.assertEqual(geojson["features"], [])
                self.assertEqual(len(rejected), 1)
                self.assertIn("invalid_coordinates_source", rejected[0]["reasons"])
                self.assertEqual(report["valid_records"], 0)
                self.assertEqual(meta["error_stats"].get("invalid_coordinates_source"), 1)


class ExportAirtableEvidenceTests(unittest.TestCase):
    feature_id = "550e8400-e29b-41d4-a716-446655440000"

    def _source_record(self, *, record_id="recSource", review_status="reviewed"):
        return {
            "id": record_id,
            "fields": {
                "id": "src_reference",
                "url": "https://example.com/source",
                "title": "Reference",
                "author_or_organization": "Example Organization",
                "source_type": "institutional",
                "review_status": review_status,
            },
        }

    def _media_record(self, *, asset_url="https://example.com/image.jpg", review_status="reviewed"):
        return {
            "id": "recMedia",
            "fields": {
                "id": "media_image",
                "asset_url": asset_url,
                "source_page_url": "https://example.com/media",
                "creator": "Example Creator",
                "license": "CC BY",
                "attribution_text": "Example Creator, CC BY",
                "media_type": "image",
                "review_status": review_status,
            },
        }

    def test_database_license_cannot_authorize_media(self):
        row = self._media_record()
        row["fields"]["license"] = "ODbL"
        errors = []
        _, media = map_media([row], [], errors)
        self.assertEqual(media, [])
        self.assertIn("invalid_media_license", [error["reason"] for error in errors])

    def test_only_reviewed_sources_and_media_enter_public_artifacts(self):
        errors = []
        _, sources = map_sources(
            [self._source_record(), self._source_record(record_id="recDraft", review_status="draft")],
            [],
            errors,
        )
        _, media = map_media([self._media_record()], [], errors)
        self.assertEqual([item["id"] for item in sources], ["src_reference"])
        self.assertEqual([item["id"] for item in media], ["media_image"])
        self.assertEqual(errors, [])

    def test_commons_file_page_is_not_a_direct_media_asset(self):
        self.assertFalse(is_direct_media_asset_url("https://commons.wikimedia.org/wiki/File:Example.jpg"))
        self.assertTrue(is_direct_media_asset_url("https://upload.wikimedia.org/wikipedia/commons/a/a9/Example.jpg"))

    def test_invalid_reviewed_media_is_excluded(self):
        errors = []
        _, media = map_media(
            [self._media_record(asset_url="https://commons.wikimedia.org/wiki/File:Example.jpg")],
            [],
            errors,
        )
        self.assertEqual(media, [])
        self.assertTrue(any(item.get("reason") == "invalid_media_asset_url" for item in errors))

    def test_association_cardinality_is_enforced(self):
        errors = []
        refs = map_feature_source_refs(
            [
                {
                    "id": "recLink",
                    "fields": {
                        "feature": ["recFeature", "recFeature2"],
                        "source": ["recSource"],
                        "roles": ["general_reference"],
                        "is_primary": True,
                        "review_status": "reviewed",
                    },
                }
            ],
            {"recFeature": self.feature_id},
            {"recSource": {"id": "src_reference", "review_status": "reviewed"}},
            errors,
        )
        self.assertEqual(refs, {})
        self.assertTrue(any(item.get("reason") == "invalid_feature_source_cardinality" for item in errors))

    def test_refs_project_primary_source_and_media_to_feature(self):
        errors = []
        _, sources = map_sources([self._source_record()], [], errors)
        _, media = map_media([self._media_record()], [], errors)
        source_refs = map_feature_source_refs(
            [
                {
                    "id": "recSourceLink",
                    "fields": {
                        "feature": ["recFeature"],
                        "source": ["recSource"],
                        "roles": ["general_reference", "date_evidence"],
                        "is_primary": True,
                        "review_status": "reviewed",
                    },
                }
            ],
            {"recFeature": self.feature_id},
            {item["source_record_id"]: item for item in sources},
            errors,
        )
        media_refs = map_feature_media_refs(
            [
                {
                    "id": "recMediaLink",
                    "fields": {
                        "feature": ["recFeature"],
                        "media": ["recMedia"],
                        "display_role": "primary",
                        "sort_order": 1,
                        "review_status": "reviewed",
                    },
                }
            ],
            {"recFeature": self.feature_id},
            {item["source_record_id"]: item for item in media},
            errors,
        )
        feature = {"id": self.feature_id, "source_url": "https://legacy.example", "image_url": None}
        attach_source_media_refs(
            [feature],
            source_refs,
            {item["id"]: item for item in sources},
            media_refs,
            {item["id"]: item for item in media},
            [],
        )
        self.assertEqual(feature["source_ids"], ["src_reference"])
        self.assertEqual(feature["media_ids"], ["media_image"])
        self.assertEqual(feature["source_url"], "https://example.com/source")
        self.assertEqual(feature["image_url"], "https://example.com/image.jpg")
        self.assertIsNone(get_etl_error({
            **feature,
            "name_ru": "Test",
            "layer_type": "architecture",
            "source_license": "CC BY",
            "latitude": 1,
            "longitude": 1,
            "layer_id": "test",
            "date_start": "2020",
        }))
        self.assertEqual(errors, [])

    def test_missing_reviewed_source_blocks_normalized_feature(self):
        feature = {
            "id": self.feature_id,
            "source_refs": [],
            "media_refs": [],
            "_normalized_source_refs_checked": True,
        }
        self.assertEqual(get_etl_error(feature), "missing_reviewed_source")

    def test_reviewed_relation_requires_reviewed_evidence(self):
        relation_record = {
            "id": "recRelation",
            "fields": {
                "id": "c9f0f895-fb98-4f6f-91f6-7ca4f8d76a33",
                "source_feature": ["recFeature"],
                "target_feature": ["recFeature2"],
                "relation_type": "influenced",
                "description": "The first Feature influenced the second Feature.",
                "epistemic_status": "fact",
                "confidence": "medium",
                "review_status": "reviewed",
            },
        }
        errors = []
        by_record_id, candidates = map_relations(
            [relation_record],
            {"recFeature": self.feature_id, "recFeature2": "8f14e45f-ea26-4c4b-9b29-7c1d0b6f9a22"},
            errors,
        )
        self.assertIn("recRelation", by_record_id)
        self.assertEqual(finalize_relations(candidates, {}, errors), [])
        self.assertTrue(any(item.get("reason") == "missing_reviewed_relation_evidence" for item in errors))

    def test_relation_evidence_and_feature_projection(self):
        errors = []
        _, sources = map_sources([self._source_record()], [], errors)
        relation_record = {
            "id": "recRelation",
            "fields": {
                "id": "c9f0f895-fb98-4f6f-91f6-7ca4f8d76a33",
                "source_feature": ["recFeature"],
                "target_feature": ["recFeature2"],
                "relation_type": "influenced",
                "description": "The first Feature influenced the second Feature.",
                "epistemic_status": "fact",
                "confidence": "medium",
                "review_status": "reviewed",
            },
        }
        relation_by_record_id, candidates = map_relations(
            [relation_record],
            {"recFeature": self.feature_id, "recFeature2": "8f14e45f-ea26-4c4b-9b29-7c1d0b6f9a22"},
            errors,
        )
        refs = map_relation_source_refs(
            [
                {
                    "id": "recRelationSource",
                    "fields": {
                        "relation": ["recRelation"],
                        "source": ["recSource"],
                        "roles": ["relation_evidence"],
                        "claim_note": "The source explicitly supports the influence claim.",
                        "review_status": "reviewed",
                    },
                }
            ],
            relation_by_record_id,
            {item["source_record_id"]: item for item in sources},
            errors,
        )
        relations = finalize_relations(candidates, refs, errors)
        features = [
            {"id": self.feature_id},
            {"id": "8f14e45f-ea26-4c4b-9b29-7c1d0b6f9a22"},
        ]
        attach_relation_ids(features, relations)
        self.assertEqual(relations[0]["source_ids"], ["src_reference"])
        self.assertEqual(features[0]["relation_ids"], ["c9f0f895-fb98-4f6f-91f6-7ca4f8d76a33"])
        self.assertEqual(features[1]["relation_ids"], ["c9f0f895-fb98-4f6f-91f6-7ca4f8d76a33"])
        self.assertEqual(errors, [])

    def test_relation_validation_rejects_self_duplicate_and_causal_shortcuts(self):
        base = {
            "id": "recRelation",
            "fields": {
                "id": "c9f0f895-fb98-4f6f-91f6-7ca4f8d76a33",
                "source_feature": ["recFeature"],
                "target_feature": ["recFeature"],
                "relation_type": "influenced",
                "description": "The first Feature caused the second Feature.",
                "epistemic_status": "fact",
                "confidence": "medium",
                "review_status": "reviewed",
            },
        }
        errors = []
        _, relations = map_relations([base], {"recFeature": self.feature_id}, errors)
        self.assertEqual(relations, [])
        reasons = {item.get("reason") for item in errors}
        self.assertIn("self_relation", reasons)
        self.assertIn("unsupported_causal_relation_claim", reasons)


if __name__ == "__main__":
    unittest.main()
