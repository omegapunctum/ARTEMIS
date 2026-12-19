"""One-way projection from the shared Airtable snapshot to the Round 0 pilot."""
from __future__ import annotations

import json
import uuid
from collections import Counter
from pathlib import Path
from typing import Any, NamedTuple

Rows = list[dict[str, Any]]
MANIFEST = Path(__file__).with_suffix(".json")


class Snapshot(NamedTuple):
    features: Rows
    layers: Rows
    sources: Rows
    media: Rows
    feature_sources: Rows
    feature_media: Rows
    relations: Rows
    relation_sources: Rows


def load_members(path: Path = MANIFEST) -> frozenset[str]:
    spec = json.loads(path.read_text(encoding="utf-8"))
    ids = spec.get("feature_ids") if isinstance(spec, dict) else None
    if not isinstance(ids, list) or spec.get("version") != 1 or len(ids) != 40:
        raise ValueError("Expected the v1 pilot roster of 40 UUIDs")
    for key in ids:
        if not isinstance(key, str) or str(uuid.UUID(key)) != key or uuid.UUID(key).version != 4:
            raise ValueError("Invalid pilot UUID")
    if len(set(ids)) != len(ids):
        raise ValueError("Duplicate pilot UUID")
    return frozenset(ids)


def _links(row: dict, key: str) -> list[str]:
    value = row["fields"].get(key, [])
    if not isinstance(value, list):
        value = [value]
    return [v.get("id") if isinstance(v, dict) else v for v in value]


def _one(row: dict, key: str) -> str:
    ids = _links(row, key)
    if len(ids) != 1 or not isinstance(ids[0], str) or not ids[0]:
        raise ValueError(f"Expected one link for {key}")
    return ids[0]


def _targets(rows: Rows, ids: set[str], key: str = "id") -> Rows:
    """Resolve Airtable links exactly, including ambiguity in public IDs."""
    result = [r for r in rows if r["id"] in ids]
    if Counter(r["id"] for r in result) != Counter(ids):
        raise ValueError(f"Missing or ambiguous pilot dependency ({key})")
    counts = Counter(str(r["fields"].get(key, "")).strip() for r in rows)
    if any(counts[str(r["fields"].get(key, "")).strip()] != 1 for r in result):
        raise ValueError(f"Ambiguous pilot dependency ({key})")
    return result


def _reviewed(rows: Rows) -> Rows:
    return [r for r in rows if r["fields"].get("review_status") == "reviewed"]


def _links_from(rows: Rows, key: str, owners: set[str]) -> Rows:
    selected = []
    for row in _reviewed(rows):
        if owners.intersection(_links(row, key)):
            _one(row, key)  # Do not silently drop malformed multi-links.
            selected.append(row)
    return selected


def project(snapshot: Snapshot, members: frozenset[str]) -> Snapshot:
    features = []
    for row in snapshot.features:
        key = str(row["fields"].get("id", "")).strip()
        try:
            canonical = str(uuid.UUID(key))
        except ValueError:
            continue  # Non-members are diagnosed in the full catalog audit.
        if canonical in members:
            if key != canonical or row["fields"].get("is_active") is not True:
                raise ValueError("Noncanonical or inactive pilot member")
            features.append(row)
    if Counter(r["fields"]["id"] for r in features) != Counter(members):
        raise ValueError("Missing or duplicate pilot member")
    owners = {r["id"] for r in features}
    all_ids = {r["id"] for r in snapshot.features}
    if len(all_ids) != len(snapshot.features):
        raise ValueError("Ambiguous Feature record IDs")

    relations = []
    for row in _reviewed(snapshot.relations):
        if owners.intersection(_links(row, "source_feature") + _links(row, "target_feature")):
            endpoints = {_one(row, "source_feature"), _one(row, "target_feature")}
            if not endpoints <= all_ids:
                raise ValueError("Dangling pilot relation endpoint")
            if endpoints <= owners:
                relations.append(row)
    relation_ids = {row["id"] for row in relations}
    relations = _targets(snapshot.relations, relation_ids)
    fs = _links_from(snapshot.feature_sources, "feature", owners)
    fm = _links_from(snapshot.feature_media, "feature", owners)
    rs = _links_from(snapshot.relation_sources, "relation", relation_ids)
    sources = _targets(snapshot.sources, {_one(r, "source") for r in fs + rs})
    media = _targets(snapshot.media, {_one(r, "media") for r in fm})
    layers = _targets(snapshot.layers, {_one(r, "layer_id") for r in features}, "layer_id")

    # Raw Features are also shipped. Keep linked IDs only inside the projection.
    allowed = {"FeatureSources": {r["id"] for r in fs},
               "FeatureMedia": {r["id"] for r in fm}, "Relations": relation_ids}
    raw = []
    for row in features:
        fields = dict(row["fields"])
        fields.pop("CONTINUUM — Архитектура", None)
        for key, keep in allowed.items():
            links = [v for v in _links(row, key) if v in keep]
            if links:
                fields[key] = links
            else:
                fields.pop(key, None)
        raw.append({**row, "fields": fields})
    return Snapshot(raw, layers, sources, media, fs, fm, relations, rs)
