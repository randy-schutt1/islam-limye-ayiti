# Blog engine

A listener keeps the blog close to life in Haiti, and six agents take each post from idea to published page. Each has one role file in `engine/roles/`, does one job, and hands a file to the next. Nothing goes live until a person has approved it.

| # | Agent | Reads | Writes | Model tier |
|---|---|---|---|---|
| 0 | Listener | Haitian news, public opinion, sermons | a daily brief in the project files | mid |
| 1 | Topic finder | briefs, idea bank, past posts, web | `engine/topics.json` | small |
| 2 | Researcher | one topic, web, approved verses | `posts/<slug>/research.json` | mid |
| 3 | Writer | research | `posts/<slug>/draft.md` | strong |
| 4 | Reviewer | draft, research | `posts/<slug>/review.json`, fixes in `draft.md` | strong, always a fresh agent |
| 5 | Publisher | reviewed draft, approvals | `lib/content/articles/<slug>.json` | small |
| 6 | Promoter | the post | `posts/<slug>/promo.json` | mid |

Every agent gets `engine/rules.md` and its own role file, and nothing else it doesn't need.

## Schedule

Two posts a day, one per run (owner, 2026-12-28). **Switched off until the owner says to start.** `engine/config.json` holds the switch: while `enabled` is `false`, a scheduled run stops at once.

## Listening, once a day

The listener runs once each morning, before the first post, when `listening_enabled` is `true`. The brief goes to the owner and feeds the topic finder. It has no link to publishing: a post that comes from a brief passes the same review and approvals as any other. A post about current events also needs its facts checked again on the day it goes out; the publisher holds it back if they have changed.

## Yearly calendar

`engine/calendar.json` holds topics tied to a date. The owner fixed three (2026-12-28): 1 January is about Boukman and the Islamic influence on the Haitian Revolution, Easter about the crucifixion in Islam, and 25 December always about Jesus in Islam. The others are proposals until the owner says yes. A post with a date takes one of that day's two places and goes to its approvers 14 days ahead.

## One run

1. **Publish.** If a post is `approved` in `topics.json`, run the publisher on it: first one whose `timing` is today, otherwise the oldest without a later date. A post never goes out before its `timing`. One per run, so approved posts go out evenly.
2. **Refill.** If fewer than 14 topics are `ready` (a week's worth), run the topic finder.
3. **Write one.** Skip this if 6 posts are already `awaiting-approval`. Take the `ready` topic with the nearest `timing`, otherwise the first, and run agents 2, 3, 4 in order. The reviewer sends it back to the writer at most twice; after that, set the topic to `needs-owner` and leave it.
4. `node engine/engine.mjs build <slug>` puts in the sheikh's Quran wording and saves the post as a **draft** the site does not show. It prints who has to approve.
5. Run the promoter. Its texts are drafts too.
6. Commit, set the topic to `awaiting-approval`, and send the owner one message a day with every waiting post, each as a PDF made from `node engine/review-sheet.mjs <slug> <file.html>`. Mark the ones the sheikh must see.

## Who approves (owner, 2026-12-28)

- **Every post:** the owner.
- **Also the sheikh** when the post has a ruling, a hadith, or Quran wording he hasn't approved yet, or when the reviewer is unsure about a point of belief.

The script works out hadith and Quran wording by itself; the reviewer marks rulings and doubts. `publish` refuses until the needed approvals are in `approval.json`.

## Quran wording

No agent types a verse. The writer puts `[QURAN 16:36]` alone on a line, and `engine.mjs` replaces it with the Arabic and the Creole that the sheikh approved. It refuses any verse without an approved text. The verse files are not in this public repository; the script looks in `/mnt/project-files/`, or in the folder named by `QURAN_DIR`.

Surahs 112-114 are allowed on the owner's word (2026-12-28) though the sheikh has not approved them on the platform. A post that uses them goes to the sheikh.

## Vocabulary

All our Creole content shares one list, `vocabulary.md` in the project files. `engine.mjs check` reads its tables and stops a post that uses a form from the "Avoid" column. It also checks two rules from the notes: "priyè" and not "lapriyè" in our own text, and the apostrophe in "k'ap". New terms go to the list's owner, not into the post on an agent's own choice.

## Relation to the Haitian Dawah Curriculum

The spoken lessons (`haitian-dawah-curriculum`, 13 agents in Agent Hub) stay separate. This engine borrows that team's rules: placeholders for scripture, fair treatment of Christian belief, a human scholar as a gate for sensitive points. Its published lessons and research are good topic sources. The role files are plain text, so Agent Hub can run them too.
