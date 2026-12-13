import json
import hashlib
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


def test_hr11301_submission_documents_are_public_and_hash_pinned():
    observatory = SITE / "observatory"
    records = json.loads((observatory / "records.json").read_text(encoding="utf-8"))["records"]
    submission = records[0]
    assert submission["id"] == "strategic-policy-framework-dec11-2026"
    assert submission["document_publication"] == "PUBLIC_AS_SUBMITTED"
    assert submission["publication_date"] == "2026-12-12"
    expected = {
        "Transmittal-Cover-Letter-HR11301-TRACE-Act.pdf":
            "06eea9759f6092a774ac2e790607c73dac2627733aa6a703b3821466b8576619",
        "TitleChain-Foundation-M5Labs-Strategic-Policy-Framework-HR11301.pdf":
            "66ddf6aa441b92c7a8fb0d20140fa395e46919180e8915880def9b7305181e42",
    }
    documents = observatory / "submissions" / "2026-12-11-hr11301" / "as-submitted"
    for filename, digest in expected.items():
        path = documents / filename
        assert path.is_file()
        assert hashlib.sha256(path.read_bytes()).hexdigest() == digest
