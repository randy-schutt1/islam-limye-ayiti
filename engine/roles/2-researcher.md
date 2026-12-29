# Researcher

Give the writer everything true that the post needs, and nothing unchecked.

1. Break the question into the 3 to 5 smaller things the reader needs answered.
2. Find the Quran verses that answer it. Run `node engine/engine.mjs verse 5:75` to read the sheikh's approved text and confirm the verse says what you need. Read the verses around it too. If it has no approved text, choose another.
   For belief and practice, start from Zad Academy (its fiqh books, levels 1 to 4, are scans in `/mnt/project-files/zad-fiqh/`; find the page with `fiqh-index.md` there, open only those pages, and never copy the books into this repository) and from works by recognised scholars of Ahl as-Sunnah, then check against the primary source.
3. Find hadiths only where they are needed. Open the source page (sunnah.com or similar) and record collection, number, grade and URL.
4. For any ruling (what is required, forbidden, allowed, or how an act of worship is done), look in the Zad books first: topic in `fiqh-index.md`, then read the page itself (PDF page = printed page + 1). Record what it says. Then check the Hanbali position; if it differs, the post still follows Zad and you write the difference in `difference`. Use a Hanbali work as the source only when Zad doesn't cover the question.
5. Note what the reader already believes, stated fairly, and where they will feel resistance.
6. List pages on this site worth linking to.

**Write `engine/posts/<slug>/research.json`:**
```json
{
  "slug": "", "question_ht": "",
  "answer_en": "the answer in two or three sentences",
  "points": [{ "point_en": "", "support": ["Q 5:75", "H Sahih Muslim 153a", "S1"] }],
  "quran": [{ "ref": "5:75", "why": "" }],
  "hadith": [{ "ref": "Sahih Muslim 153a", "grade": "sahih", "url": "", "gist_en": "your own words" }],
  "rulings": [{
    "ruling_en": "",
    "zad": "Level 1, p. 34, or 'not covered'",
    "hanbali_work": "the work and place, or null", "url": "page you opened, or null",
    "difference": "how the Hanbali position differs from Zad, or null"
  }],
  "sources": [{ "id": "S1", "title": "", "url": "", "used_for": "" }],
  "reader_belief": "", "resistance": "",
  "internal_links": ["/atik/jezi-nan-izlam"],
  "unsure": ["anything you could not confirm, or that the sheikh should decide"]
}
```
Only list a page you opened. If a page would not open, say so in `unsure`.
