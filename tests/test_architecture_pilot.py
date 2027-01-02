"""Network-free regressions for the normal Export Airtable Data entry point."""
from copy import deepcopy
import json
import shutil
import subprocess
import sys
import uuid

import pytest

from scripts import architecture_pilot as pilot
from scripts import export_airtable as etl
from scripts.semantic_data_gate import validate_semantic_release


def clone(row, rid, **fields):
    return {"id": rid, "fields": {**deepcopy(row["fields"]), **fields}}


def catalog():
    """Forty pilot members in six cohorts with twelve evidence-backed edges."""
    tables = {name: [] for name in (
        "Features", "Layers", "Sources", "Media", "FeatureSources",
        "FeatureMedia", "Relations", "RelationSources",
    )}
    tables["Sources"] = etl.generate_mock_sources_records()
    tables["Sources"].append(clone(tables["Sources"][0], "edgeOnly", id="edge-only"))
    tables["Media"] = etl.generate_mock_media_records()
    for i in range(6):
        tables["Layers"].append(clone(etl.generate_mock_layers_records()[0], f"L{i}", layer_id=f"layer{i}"))
    for i, member in enumerate(sorted(pilot.load_members())):
        tables["Features"].append(clone(
            etl.generate_mock_records()[0], f"F{i}", id=member,
            is_active=True, name_ru=f"Feature {i}", layer_id=[f"L{i % 6}"],
        ))
        tables["FeatureSources"].append(clone(
            etl.generate_mock_feature_sources_records()[0], f"FS{i}", feature=[f"F{i}"],
        ))
        tables["FeatureMedia"].append(clone(
            etl.generate_mock_feature_media_records()[0], f"FM{i}", feature=[f"F{i}"],
        ))
    for i in range(12):
        tables["Relations"].append(clone(
            etl.generate_mock_relations_records()[0], f"R{i}", id=str(uuid.UUID(int=i, version=4)),
            source_feature=[f"F{i}"], target_feature=[f"F{i+1}"],
        ))
        tables["RelationSources"].append(clone(
            etl.generate_mock_relation_sources_records()[0], f"RS{i}", relation=[f"R{i}"], source=["edgeOnly"],
        ))
    return tables


def expand(tables):
    tables["Features"].insert(0, clone(
        tables["Features"][0], "outside", id=str(uuid.UUID(int=42, version=4)),
        name_ru="Outside", layer_id=["newLayer"],
    ))
    tables["Layers"].append(clone(tables["Layers"][0], "newLayer", layer_id="new"))
    tables["Sources"].append(clone(tables["Sources"][0], "newSource", id="new-source"))
    tables["Media"].append(clone(tables["Media"][0], "newMedia", id="new-media"))
    tables["FeatureSources"].append(clone(
        tables["FeatureSources"][0], "newFS", feature=["outside"], source=["newSource"],
    ))
    tables["FeatureMedia"].append(clone(
        tables["FeatureMedia"][0], "newFM", feature=["outside"], media=["newMedia"],
    ))
    for i, (start, end) in enumerate([("F0", "outside"), ("outside", "F1")]):
        tables["Relations"].append(clone(
            tables["Relations"][0], f"bridge{i}", id=str(uuid.UUID(int=50+i, version=4)),
            source_feature=[start], target_feature=[end],
        ))
        tables["RelationSources"].append(clone(
            tables["RelationSources"][0], f"evidence{i}", relation=[f"bridge{i}"], source=["newSource"],
        ))
        tables["Features"][i+1]["fields"]["Relations"] = [f"bridge{i}"]
    tables["Features"][1]["fields"]["CONTINUUM — Архитектура"] = ["timelineOnly"]


def run(monkeypatch, root, tables, *args):
    for key in ("AIRTABLE_TOKEN", "AIRTABLE_BASE", "AIRTABLE_TABLE"):
        monkeypatch.setenv(key, "Features")
    monkeypatch.setattr(etl, "REQUESTS_AVAILABLE", True)
    monkeypatch.setattr(etl, "fetch_airtable_records", lambda token, base, name, limit: tables[name])
    monkeypatch.setattr(sys, "argv", ["export_airtable.py", "--out-dir", str(root / "data"), *args])
    return etl.main()


def test_growth_does_not_change_any_pilot_artifact(monkeypatch, tmp_path, capsys):
    tables = catalog()
    before = tmp_path / "before"
    assert run(monkeypatch, before, tables) == 0
    expand(tables)
    assert run(monkeypatch, tmp_path, tables, "--check-catalog") == 0
    assert "features=41" in capsys.readouterr().out
    assert not (tmp_path / "data").exists()
    data = tmp_path / "data"
    data.mkdir()
    (data / "id_aliases.json").write_text(json.dumps({
        "schema_version": 1, "aliases": {"external": tables["Features"][0]["fields"]["id"]},
    }))
    assert run(monkeypatch, tmp_path, tables) == 0
    summary = validate_semantic_release(tmp_path)
    assert [summary[k] for k in ("features", "layers", "sources", "media", "relations")] == [40, 6, 2, 1, 12]
    for path in (before / "data").iterdir():
        other = data / path.name
        if path.name == "export_meta.json":
            def stable(p):
                return {k: v for k, v in json.loads(p.read_bytes()).items()
                        if k not in {"timestamp", "duration_seconds"}}
            assert stable(path) == stable(other)
        else:
            assert path.read_bytes() == other.read_bytes(), path.name


def test_leonardo_selection_survives_catalog_growth_and_reexport(monkeypatch, tmp_path):
    """Build against a disposable export tree, including a deliberately leaked row."""
    from scripts import build_unified_explorer as explorer

    # Resolve relative data/ and fixture paths exactly as the production CLI does.
    for folder in ("scripts", "fixtures"):
        shutil.copytree(explorer.ROOT / folder, tmp_path / folder, ignore=shutil.ignore_patterns("__pycache__"))
    package = json.loads(explorer.spike.MAJOR_LIFE_PACKAGE_PATH.read_bytes())
    expected = {f"m5:presence:{p['presence_id']}" for p in package["presences"]}
    for segment in package["trajectory"]["external_segments"]:
        expected.update(f"rp:trajectory_segment:{segment['trajectory_ref']}:{ref}"
                        for ref in segment["presence_refs"])
    assert len(expected) == 11

    def build():
        subprocess.run(
            [sys.executable, "scripts/build_unified_explorer.py", "--output", "preview"],
            cwd=tmp_path, check=True,
        )
        bundle = json.loads((tmp_path / "preview/unified-bundle.json").read_bytes())
        records = [row for row in bundle["registry"] if row["layer_id"] == "leonardo"]
        path = bundle["leonardo"]["lifePath"]
        ids = [row["item_id"] for row in records]
        assert len(ids) == len(expected) and set(ids) == expected
        assert ids == [row["presence_item_id"] for row in path["presences"]]
        ordered = [row["presence_id"] for row in records]
        edges = [(e["from_presence_ref"], e["to_presence_ref"]) for e in path["transitions"]]
        assert edges == list(zip(ordered, ordered[1:]))
        return bundle

    tables = catalog()
    features = tmp_path / "data/features.geojson"
    assert run(monkeypatch, tmp_path, tables) == 0
    before = build()
    exported = features.read_bytes()
    assert {row["id"] for row in json.loads(exported)["features"]} == pilot.load_members()

    expand(tables)
    assert run(monkeypatch, tmp_path, tables) == 0
    assert features.read_bytes() == exported
    assert build() == before

    # Even if the export filter regresses, a coincident date
    # must never become an input to the independently built Globe.
    leaked = json.loads(exported)
    row = deepcopy(leaked["features"][0])
    row["id"] = tables["Features"][0]["fields"]["id"]
    row["properties"].update(id=row["id"], canonical_publish_id=row["id"],
                             date_start="1502", date_end="1502")
    assert row["id"] not in pilot.load_members()
    # Put the outsider first so a positional selection cannot silently pass.
    leaked["features"].insert(0, row)
    features.write_text(json.dumps(leaked))
    assert build() == before
    assert run(monkeypatch, tmp_path, tables) == 0
    assert features.read_bytes() == exported
    assert build() == before


@pytest.mark.parametrize("fault", ["missing", "duplicate", "inactive", "unreviewed", "source",
                                   "media", "relation", "layer", "missing evidence", "partial"])
def test_broken_pilot_never_writes(monkeypatch, tmp_path, fault):
    tables = catalog()
    feature = tables["Features"][0]["fields"]
    if fault == "missing":
        tables["Features"].pop()
    if fault == "duplicate":
        tables["Features"].append(clone(tables["Features"][0], "extra"))
    if fault == "inactive":
        del feature["is_active"]
    if fault == "unreviewed":
        feature["validated"] = False
    if fault == "source":
        tables["Sources"][0]["fields"]["review_status"] = "draft"
    if fault == "media":
        tables["Media"][0]["fields"]["license"] = None
    if fault == "relation":
        tables["Relations"][0]["fields"]["target_feature"] = ["gone"]
    if fault == "layer":
        tables["Layers"].pop()
    if fault == "missing evidence":
        tables["RelationSources"].pop()
    args = ["--max-records", "40"] if fault == "partial" else []
    assert run(monkeypatch, tmp_path, tables, *args) == 1
    assert not (tmp_path / "data").exists()


def test_external_error_is_reported_separately(monkeypatch, tmp_path):
    tables = catalog()
    expand(tables)
    tables["Features"][0]["fields"]["validated"] = False
    assert run(monkeypatch, tmp_path, tables, "--check-catalog") == 1
    assert run(monkeypatch, tmp_path, tables) == 0
    assert validate_semantic_release(tmp_path)["features"] == 40


def test_roster_cannot_shrink_or_repeat_members(tmp_path):
    ids = sorted(pilot.load_members())
    path = tmp_path / "pilot.json"
    for bad in (ids[:-1], ids[:-1] + [ids[0]], ids[:-1] + ["invalid"]):
        path.write_text(json.dumps({"version": 1, "feature_ids": bad}))
        with pytest.raises(ValueError):
            pilot.load_members(path)
