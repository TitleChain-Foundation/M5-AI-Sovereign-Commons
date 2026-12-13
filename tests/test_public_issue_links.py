import json
from pathlib import Path

import jsonschema

SITE = Path(__file__).resolve().parents[1] / "site"


def test_public_issue_links():
    def load(name):
        return json.loads((SITE / name).read_text(encoding="utf-8"))

    issues = load("global-index/issues.json")
    jsonschema.validate(issues, load("global-index/issues.schema.json"))
    publications = load("observatory/publications.json")["records"]
    records = load("observatory/records.json")["records"]
    identifiers = {item["id"] for item in publications}
    assert len(identifiers) == len(publications)
    assert len({item["id"] for item in issues}) == len(issues)
    for issue in issues:
        assert issue["publication_id"] in identifiers
    for item in publications:
        path, _, pointer = item["source"].partition("#")
        if pointer:
            assert path == "records.json"
            assert records[int(pointer.split("/")[-1])]["id"] == item["id"]
        else:
            assert (SITE.parent / path).exists()
