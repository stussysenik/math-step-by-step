from corpus import get_problem, load_problems
from engine import solve


def test_corpus_ids_are_unique():
    items = load_problems()
    ids = [item["id"] for item in items]
    assert len(ids) >= 8
    assert len(ids) == len(set(ids))


def test_every_corpus_problem_is_verified():
    for item in load_problems():
        result = solve(item["statement"], "clearest")
        assert result["badge"] == "verified", f"{item['id']}: {result.get('reason')}"


def test_dependency_links_resolve():
    ids = {item["id"] for item in load_problems()}
    for item in load_problems():
        assert set(item["requires"]) <= ids
        assert set(item["next"]) <= ids


def test_every_item_has_a_source_pointer_and_license():
    for item in load_problems():
        source = item["source"]
        assert source["pointer"]
        assert source["license"] == "CC0"


def test_get_problem_returns_none_for_unknown_id():
    assert get_problem("missing") is None
