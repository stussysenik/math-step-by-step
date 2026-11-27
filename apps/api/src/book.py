"""Universal book service.

The forged book lives outside the repo. Set BOOKFORGE_DIR to the folder that
holds `book.json` and `pages/`. Without it the routes answer 503 with a reason,
never a blank page.
"""

from __future__ import annotations

import json
import os
from pathlib import Path

from fastapi import HTTPException
from fastapi.responses import FileResponse, HTMLResponse

_STATIC = Path(__file__).resolve().parents[1] / "static" / "reader.html"
_CACHE: dict[str, dict] = {}


def book_dir() -> Path:
    raw = os.environ.get("BOOKFORGE_DIR", "").strip()
    if not raw:
        raise HTTPException(status_code=503, detail="book not configured; set BOOKFORGE_DIR")
    path = Path(raw).expanduser()
    if not (path / "book.json").is_file():
        raise HTTPException(status_code=503, detail="book index missing; run tools/bookforge.py")
    return path


def load_book() -> dict:
    path = book_dir()
    key = str(path)
    if key not in _CACHE:
        _CACHE[key] = json.loads((path / "book.json").read_text(encoding="utf-8"))
    return _CACHE[key]


def section_for(toc: list[dict], page: int) -> dict | None:
    best = None
    for entry in toc:
        if entry["start"] <= page <= entry["end"]:
            if best is None or entry["level"] >= best["level"]:
                best = entry
    return best


def meta() -> dict:
    book = load_book()
    return {
        "title": book.get("title", "Untitled"),
        "page_count": book["page_count"],
        "toc": book["toc"],
    }


def page(number: int) -> dict:
    book = load_book()
    if number < 1 or number > book["page_count"]:
        raise HTTPException(status_code=404, detail="page out of range")
    item = book["pages"][number - 1]
    section = section_for(book["toc"], number)
    return {
        "page": number,
        "text": item["text"],
        "section": section["title"] if section else None,
        "section_id": section["id"] if section else None,
    }


def page_image(number: int) -> FileResponse:
    path = book_dir() / "pages" / f"{number:04d}.png"
    if not path.is_file():
        raise HTTPException(status_code=404, detail="page image not rendered yet")
    return FileResponse(path, media_type="image/png")


def search(query: str, limit: int = 40) -> dict:
    needle = query.strip().lower()
    if len(needle) < 2:
        return {"items": []}
    book = load_book()
    items = []
    for item in book["pages"]:
        text = item["text"]
        at = text.lower().find(needle)
        if at < 0:
            continue
        start = max(0, at - 80)
        snippet = " ".join(text[start : at + 160].split())
        section = section_for(book["toc"], item["page"])
        items.append(
            {
                "page": item["page"],
                "section": section["title"] if section else None,
                "snippet": snippet,
            }
        )
        if len(items) >= limit:
            break
    return {"items": items}


def reader() -> HTMLResponse:
    if not _STATIC.is_file():
        raise HTTPException(status_code=503, detail="reader shell missing")
    return HTMLResponse(_STATIC.read_text(encoding="utf-8"))
