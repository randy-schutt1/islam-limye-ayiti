#!/usr/bin/env python3
"""Bring a book's chapters into the site at /liv/<slug>.

Reads the book's own web version (index.html and img/, made by the book's build
script) and writes, for the site:
  book.json          title, parts and the list of chapters
  chapters/<id>.json one file per chapter
  img/               only the pictures those chapters use

Not signed off yet (--draft): files go to drafts/liv/<slug>/. The live site never
includes that folder; previews and `pnpm dev` do. This repo is public, though, so
use --only to leave the rest of the text out. Chapters that are left out are
listed by title, without a link.

Signed off by the sheikh (--approved-on): files go to lib/content/liv/<slug>/ and
public/liv-foto/<slug>/, the draft is removed, and the live site shows the book
on its next deploy.

  pip install beautifulsoup4
  python3 scripts/import-book.py byenveni-nan-islam path/to/web --draft --only p1c05
"""
import argparse
import datetime
import json
import re
import shutil
import sys
import unicodedata
from pathlib import Path

from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parent.parent
# Written into the page by the site, so not part of a chapter's text.
PAGE_FURNITURE = ".kick, .bar, .done, .go"


def slugify(text):
    text = unicodedata.normalize("NFD", text.replace("ﷺ", "").lower())
    text = "".join(c for c in text if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9]+", "-", re.sub(r"[’']", "", text)).strip("-")


def text_of(node):
    return " ".join(node.get_text().replace("\xa0", " ").split())


def write(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", "utf8")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("slug")
    ap.add_argument("web", type=Path, help="folder with the book's index.html and img/")
    ap.add_argument("--only", nargs="+", metavar="ID", help="include the text of these chapters only")
    state = ap.add_mutually_exclusive_group(required=True)
    state.add_argument("--draft", action="store_true")
    state.add_argument("--approved-on", type=datetime.date.fromisoformat, help="YYYY-MM-DD")
    a = ap.parse_args()
    if slugify(a.slug) != a.slug:
        sys.exit("slug must be lowercase letters, digits and dashes")

    soup = BeautifulSoup((a.web / "index.html").read_text("utf8"), "html.parser")
    sections = {s["id"]: s for s in soup.select("section.ch")}
    wanted = set(a.only or sections)
    if wanted - set(sections):
        sys.exit(f"no such chapter: {', '.join(sorted(wanted - set(sections)))}")

    images, parts, slugs, chapters = {"cover.jpg"}, [], {}, []
    for block in soup.select(".part"):
        picture = block.find("img")
        part = {"title": re.sub(r"^\d+\.\s*", "", text_of(block.h2)), "image": None, "chapters": []}
        number = re.match(r"\d+", text_of(block.h2))
        part["number"] = int(number[0]) if number else None
        if picture:
            part["image"] = Path(picture["src"]).name
            images.add(part["image"])
        for link in block.select("a"):
            cid = link["href"].lstrip("#")
            if cid == "notice":  # the draft notice: the site shows its own
                continue
            title = text_of(link.span)
            slug = slugify(title)
            if slug in slugs.values():
                sys.exit(f"two chapters have the same address: {slug}")
            slugs[cid] = slug
            label = text_of(link.b)
            chapter = {"id": cid, "slug": slug, "title": title,
                       "number": int(label) if label.isdigit() else None, "ready": cid in wanted}
            part["chapters"].append(chapter)
            chapters.append(chapter)
        parts.append(part)

    written = []
    for chapter in chapters:
        if not chapter["ready"]:
            continue
        body = sections[chapter["id"]]
        for node in body.select(PAGE_FURNITURE):
            node.decompose()
        for picture in body.select("img"):
            name = Path(picture["src"]).name
            images.add(name)
            picture["src"] = f"{{{{img}}}}/{name}"
        for link in body.select("a[href^='#']"):
            target = link["href"][1:]
            if target in slugs and target in wanted:
                link["href"] = f"/liv/{a.slug}/{slugs[target]}"
            else:
                link.unwrap()
        for table in body.select("th"):
            table["scope"] = "col"
        written.append((chapter["id"], {"id": chapter["id"], "html": body.decode_contents()}))

    draft = ROOT / "drafts" / "liv" / a.slug
    out = draft if a.draft else ROOT / "lib" / "content" / "liv" / a.slug
    img = draft / "img" if a.draft else ROOT / "public" / "liv-foto" / a.slug
    if a.draft and (ROOT / "lib" / "content" / "liv" / a.slug).exists():
        sys.exit("this book is already approved and on the site")
    for folder in (out, img, draft):
        shutil.rmtree(folder, ignore_errors=True)
    img.mkdir(parents=True)
    for name in sorted(images):
        shutil.copyfile(a.web / "img" / name, img / name)
    hero = soup.select_one(".hero")
    write(out / "book.json", {
        "slug": a.slug,
        "title": text_of(hero.h1),
        "subtitle": text_of(hero.p),
        "cover_alt": hero.img["alt"],
        "approved_on": a.approved_on.isoformat() if a.approved_on else None,
        "parts": parts,
    })
    for cid, data in written:
        write(out / "chapters" / f"{cid}.json", data)
    print(f"{a.slug}: {len(written)} of {len(chapters)} chapters, {len(images)} pictures")


if __name__ == "__main__":
    main()
