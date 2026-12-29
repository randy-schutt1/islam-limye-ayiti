#!/usr/bin/env python3
"""Add (or replace) a pamphlet on /resous.

Takes the finished 2-sided, 3-panel US-letter PDF and the original cover image,
and writes:
  <slug>-telefon.pdf   the cover, then one panel per page in reading order
  <slug>-enprime.pdf   the folded sheet, for printing
  <slug>.webp          cover picture for the site
  <slug>.json          what makes it appear on the site

The cover image is never changed: no cropping, retouching, text, boxes or
stamps. It is only saved at a smaller size.

Signed off by the sheikh (--approved-on): files go to public/bwochi/ and
lib/content/pamphlets/, and the live site shows them on its next deploy.

Not signed off yet (--draft): everything goes to drafts/bwochi/, with a draft
stamp on every text panel. The live site never includes that folder; previews and
`pnpm dev` do. This repo is public, though, so a pushed draft can still be read
on GitHub. Approving a pamphlet later removes its draft.

  pip install pymupdf pillow
  python3 scripts/add-pamphlet.py ki-moun-ki-allah final.pdf --cover cover.png \
    --title "Ki moun ki Allah?" --description "..." --order 1 --draft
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
# (page, panel) of the text panels, in the order a person reads them.
READING_ORDER = [(1, 0), (1, 1), (1, 2), (0, 0), (0, 1)]


def shrink_photos(doc, dpi):
    """Resample the photos. doc.rewrite_images() would be shorter, but it drops
    the ﷺ from bold text in some PDF readers."""
    widest = {}
    for page in doc:
        for info in page.get_image_info(xrefs=True):
            if info["xref"]:
                shown = pymupdf.Rect(info["bbox"]).width / 72
                widest[info["xref"]] = max(shown, widest.get(info["xref"], 0))
    for xref, inches in widest.items():
        kind = doc.xref_get_key(xref, "Filter")[1]
        lossless = kind == "/FlateDecode"
        if kind != "/DCTDecode" and not lossless:
            continue
        if lossless:
            if doc.xref_get_key(xref, "SMask")[0] != "null":
                continue
            pixmap = pymupdf.Pixmap(doc, xref)
            if pixmap.n != 3 or pixmap.alpha:
                continue
            image = Image.frombytes("RGB", (pixmap.width, pixmap.height), pixmap.samples)
        else:
            image = Image.open(io.BytesIO(doc.xref_stream_raw(xref)))
        if image.mode not in ("RGB", "L"):
            continue
        # The cover keeps all its pixels; only the background wash, which spans
        # the whole sheet, gets smaller.
        is_cover = lossless or inches < 5
        scale = 1 if is_cover else min(1, inches * dpi / image.width)
        image = image.resize((round(image.width * scale), round(image.height * scale)), Image.LANCZOS)
        data = io.BytesIO()
        image.save(data, "JPEG", quality=88 if is_cover else 72, optimize=True)
        if data.tell() >= len(doc.xref_stream_raw(xref)):
            continue
        doc.update_stream(xref, data.getvalue(), compress=False)
        for key, value in (("Filter", "/DCTDecode"), ("Width", str(image.width)), ("Height", str(image.height)),
                           ("ColorSpace", "/DeviceRGB" if image.mode == "RGB" else "/DeviceGray"),
                           ("ColorTransform", "null"), ("DecodeParms", "null")):
            doc.xref_set_key(xref, key, value)


def finish(doc, path, dpi):
    shrink_photos(doc, dpi)
    doc.save(path, garbage=4, deflate=True, use_objstms=1)
    return path.stat().st_size


def phone_version(source, title, cover):
    out = pymupdf.open()
    # The whole cover image, on a page of its own shape.
    data = io.BytesIO()
    cover.resize((900, round(900 * cover.height / cover.width)), Image.LANCZOS).save(data, "JPEG", quality=82)
    front = out.new_page(width=264, height=264 * cover.height / cover.width)
    front.insert_image(front.rect, stream=data.getvalue(), keep_proportion=False)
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
        # Drop pictures that belong to another panel, such as the cover.
        for info in page.get_image_info(xrefs=True):
            if info["xref"] and not pymupdf.Rect(info["bbox"]).intersects(clip):
                page.delete_image(info["xref"])
        target = out.new_page(width=clip.width, height=clip.height)
        target.show_pdf_page(target.rect, single, 0, clip=clip)
    out.set_metadata({"title": title})
    return out


def stamp(doc):
    """Mark every text panel as a draft, in the top margin. Never the cover."""
    text = "BOUYON - POKO APWOUVE"
    width = pymupdf.get_text_length(text, "hebo", 8) + 12
    for number, page in enumerate(doc):
        if page.rect.width > 400:  # folded sheet: the cover is the last panel outside
            edges = INSIDE if number else OUTSIDE
            middles = [(edges[i] + edges[i + 1]) / 2 for i in range(3 if number else 2)]
        else:  # phone version: the cover is the first page
            middles = [page.rect.width / 2] if number else []
        for middle in middles:
            x = middle - width / 2
            page.draw_rect(pymupdf.Rect(x, 4, x + width, 17), color=None, fill=(0.64, 0.09, 0.12))
            page.insert_text((x + 6, 13.3), text, fontname="hebo", fontsize=8, color=(1, 1, 1))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("slug")
    ap.add_argument("pdf", type=Path)
    ap.add_argument("--cover", type=Path, required=True, help="the original cover image, used whole")
    ap.add_argument("--title", required=True)
    ap.add_argument("--description", required=True)
    ap.add_argument("--order", type=int, required=True, help="position in the list, 1 = first")
    state = ap.add_mutually_exclusive_group(required=True)
    state.add_argument("--approved-on", type=datetime.date.fromisoformat,
                       help="date the sheikh signed it off, YYYY-MM-DD")
    state.add_argument("--draft", action="store_true", help="not signed off yet: keep it off the live site")
    a = ap.parse_args()

    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", a.slug):
        sys.exit("slug must be lowercase letters, digits and dashes")
    source = pymupdf.open(a.pdf)
    if len(source) != 2 or any(tuple(round(n) for n in p.rect) != (0, 0, 792, 612) for p in source):
        sys.exit("expected 2 landscape US-letter pages (792 x 612 pt), trimmed")
    if not a.draft and re.search(r"\[ .+? \]", "".join(p.get_text() for p in source)):
        sys.exit("the pamphlet still has a [ placeholder ] in it, such as the contact details")

    drafts = ROOT / "drafts" / "bwochi"
    public = drafts if a.draft else ROOT / "public" / "bwochi"
    entries = drafts if a.draft else ROOT / "lib" / "content" / "pamphlets"
    if a.draft and (ROOT / "lib" / "content" / "pamphlets" / f"{a.slug}.json").exists():
        sys.exit("this pamphlet is already approved and on the site")
    public.mkdir(parents=True, exist_ok=True)
    entries.mkdir(parents=True, exist_ok=True)
    cover = Image.open(a.cover).convert("RGB")
    phone = phone_version(source, a.title, cover)
    thumb = cover.resize((336, round(336 * cover.height / cover.width)), Image.LANCZOS)
    thumb.save(public / f"{a.slug}.webp", quality=80)
    pages = len(phone)
    if a.draft:
        stamp(phone)
        stamp(source)
    phone_bytes = finish(phone, public / f"{a.slug}-telefon.pdf", 130)
    print_bytes = finish(source, public / f"{a.slug}-enprime.pdf", 250)

    entry = {
        "slug": a.slug,
        "title_ht": a.title,
        "description_ht": a.description,
        "sort_order": a.order,
        "approved_on": a.approved_on.isoformat() if a.approved_on else None,
        "pages": pages,
        "phone_bytes": phone_bytes,
        "print_bytes": print_bytes,
        "cover": {"width": thumb.width, "height": thumb.height},
    }
    (entries / f"{a.slug}.json").write_text(json.dumps(entry, ensure_ascii=False, indent=2) + "\n", "utf8")
    if not a.draft:
        for name in (f"{a.slug}-telefon.pdf", f"{a.slug}-enprime.pdf", f"{a.slug}.webp", f"{a.slug}.json"):
            (drafts / name).unlink(missing_ok=True)
    print(f"{a.slug}: phone {phone_bytes // 1024} KB, print {print_bytes // 1024} KB")


if __name__ == "__main__":
    main()
