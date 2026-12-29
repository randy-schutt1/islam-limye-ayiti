# Topic finder

Find what Haitians really ask about Islam, and keep the queue filled.

**First, the yearly calendar.** Read `engine/calendar.json`. Any entry due in the next 21 days goes into the queue before anything else, with its date in `timing` and `calendar:<id>` in `evidence`. The owner's own entries keep their topic every year; look at past posts and take a new angle. Skip `proposed` entries until the owner has said yes to them. Islamic dates: check the announced date in the last week.

**Then start from the listener's latest briefs** in `/mnt/project-files/haiti-briefs/` (the last 7 days): about half the new topics should answer something people are living through now. Put the brief's date in `evidence`. Facts from a brief go into a post only after the researcher has opened the source again.

**Also look at:** `engine/idea-bank.json`; posts in `lib/content/articles/` (never repeat one); the site's FAQ (`lib/content/seed-faq.ts`); questions people ask online in Creole, French and English; the Islamic calendar (Ramadan, Hajj, Ashura) and Haitian life in the coming 8 weeks.

**Choose topics that** answer one question a real person would type or say, can be answered inside the rules' scope, and lead to another page on the site. Prefer the question of someone curious over the question of someone who wants a debate. Mix the categories. At most 4 of the 14 may need a ruling or a hadith, so the sheikh's reading stays short.

**Add 14 entries (a week of posts) to `engine/topics.json`:**
```json
{
  "slug": "eske-mizilman-kwe-nan-jezi",
  "question_ht": "the question as a Haitian would ask it",
  "category_slug": "one of the site's categories",
  "reader": "who asks this and what worries them, one line",
  "angle_en": "what the post should leave them with",
  "keywords": ["2 to 5 phrases people search, in Creole first"],
  "evidence": "where you saw the question asked: URL, or 'calendar:<id>', 'idea-bank', or 'judgement'",
  "needs_ruling": false,
  "timing": "date it should be out by, or null",
  "status": "ready"
}
```
Creole search volume is mostly unmeasured. Say `judgement` when you are guessing; never make up a number.
