#!/usr/bin/env python3
"""Add (or replace) a pamphlet on /resous.

Takes the finished 2-sided, 3-panel US-letter PDF and writes:
  public/bwochi/<slug>-telefon.pdf   one panel per page, in reading order
  public/bwochi/<slug>-enprime.pdf   the folded sheet, for printing
  public/bwochi/<slug>.webp          cover thumbnail
  lib/content/pamphlets/<slug>.json  what makes it appear on the site

This repo is public and the site has no draft state: anything added here can be
downloaded. Run it only once the sheikh has signed off the pamphlet.

  pip install pymupdf pillow
  python3 scripts/add-pamphlet.py ki-moun-ki-allah final.pdf \
    --title "Ki moun ki Allah?" --description "..." --order 1 --approved-on 2027-01-15
"""
import argparse
import datetime
import io
import json
import re
import sys
from pathlib import Path

import pymupdf
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
# Panel edges in points. Outside: flap | back | cover. Inside: three equal thirds.
# The cover is a little wider than the panels that fold in behind it.
OUTSIDE = (0, 265.5, 526.5, 792)
INSIDE = (0, 264, 528, 792)
# (page, panel) in the order a person reads the folded pamphlet.
READING_ORDER = [(0, 2), (1, 0), (1, 1), (1, 2), (0, 0), (0, 1)]


def finish(doc, path, dpi):
    doc.rewrite_images(dpi_threshold=dpi + 20, dpi_target=dpi, quality=72)
    doc.subset_fonts()
    doc.save(path, garbage=4, deflate=True, use_objstms=1)
    return path.stat().st_size


def phone_version(source, title):
    out = pymupdf.open()
    for page_no, panel in READING_ORDER:
        edges = INSIDE if page_no else OUTSIDE
        clip = pymupdf.Rect(edges[panel], 0, edges[panel + 1], 612)
        single = pymupdf.open()
        single.insert_pdf(source, from_page=page_no, to_page=page_no)
        page = single[0]
        # Drop the other panels' text, so search and screen readers see only this one.
        for x0, x1 in ((0, clip.x0), (clip.x1, 792)):
            if x1 > x0:
                page.add_redact_annot(pymupdf.Rect(x0, 0, x1, 612), fill=False)
        page.apply_redactions(images=0, graphics=0)
        target = out.new_page(width=clip.width, height=clip.height)
        target.show_pdf_page(target.rect, single, 0, clip=clip)
    out.set_metadata({"title": title})
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("slug")
    ap.add_argument("pdf", type=Path)
    ap.add_argument("--title", required=True)
    ap.add_argument("--description", required=True)
    ap.add_argument("--order", type=int, required=True, help="position in the list, 1 = first")
    ap.add_argument("--approved-on", required=True, type=datetime.date.fromisoformat,
                    help="date the sheikh signed it off, YYYY-MM-DD")
    a = ap.parse_args()

    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", a.slug):
        sys.exit("slug must be lowercase letters, digits and dashes")
    source = pymupdf.open(a.pdf)
    if len(source) != 2 or any(tuple(round(n) for n in p.rect) != (0, 0, 792, 612) for p in source):
        sys.exit("expected 2 landscape US-letter pages (792 x 612 pt), trimmed")
    if re.search(r"\[ .+? \]", "".join(p.get_text() for p in source)):
        sys.exit("the pamphlet still has a [ placeholder ] in it, such as the contact details")

    public = ROOT / "public" / "bwochi"
    public.mkdir(parents=True, exist_ok=True)
    phone = phone_version(source, a.title)
    cover = phone[0].get_pixmap(dpi=110)
    Image.open(io.BytesIO(cover.tobytes("png"))).save(public / f"{a.slug}.webp", quality=75)
    pages = len(phone)
    phone_bytes = finish(phone, public / f"{a.slug}-telefon.pdf", 130)
    print_bytes = finish(source, public / f"{a.slug}-enprime.pdf", 250)

    entry = {
        "slug": a.slug,
        "title_ht": a.title,
        "description_ht": a.description,
        "sort_order": a.order,
        "approved_on": a.approved_on.isoformat(),
        "pages": pages,
        "phone_bytes": phone_bytes,
        "print_bytes": print_bytes,
        "cover": {"width": cover.width, "height": cover.height},
    }
    out = ROOT / "lib" / "content" / "pamphlets" / f"{a.slug}.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(entry, ensure_ascii=False, indent=2) + "\n", "utf8")
    print(f"{a.slug}: phone {phone_bytes // 1024} KB, print {print_bytes // 1024} KB")


if __name__ == "__main__":
    main()
