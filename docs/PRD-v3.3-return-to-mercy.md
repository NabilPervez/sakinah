# PRD — Sakinah v3.3 "Return to Mercy"

**Owner:** Nabil · **Date:** 2026-11-26 · **Status:** Built

## 1. Problem
The Qaf AI diagnostic ("Why your mind keeps slipping into despair") names specific thought traps: emotional reasoning, intrusive thoughts, "I'm destined for Hell", fear of hypocrisy, the transactional résumé, all-or-nothing thinking, sorrow mistaken for lack of sabr, demanding every reason, and despair disguised as humility. It also gives burnout as a physical cause, a set of du'as, and a nightly "two halves" audit. Sakinah has Tawbah, Mercies, Du'as and Muhasabah, but nothing that meets a single intrusive thought with its correction, and none of those du'as.

## 2. Source
The Qaf AI diagnostic (two readings), shared 2026-11-26. Arabic, hadith and gradings are copied from it, not generated (AGENTS.md). Composed lines are labelled as composed.

## 3. Goals / non-goals
- **Goals:** a 1-minute Thought Check; a nightly Two Halves audit; a Foundations read; 4 new du'as on the existing Du'as page; hub rows.
- **Non-goals:** saving the intrusive thought (it never touches the DB); scoring; new Arabic beyond the diagnostic.

## 4. Requirements
| ID | Requirement | Type |
|---|---|---|
| FR1 | `src/data/faith/mercyPath.ts`: `THOUGHT_TRAPS` (9), `FOUNDATIONS` (6), `PRACTICES` (4), `RE_ANCHOR`. Covered by check-citations. | New data |
| FR2 | `/faith/thought-check`: pick a thought → trap, error, correction, evidence (Arabic + English + source), a script to say, and a link to Tawbah or Mercies where it fits. An "I slept badly" toggle shows the burnout chain. An "In the moment" list holds the five-second rule, rest as obedience, chores as worship and micro-deeds. Nothing is saved. | New feature |
| FR3 | `/faith/two-halves`: one sabr moment and one shukr per night, upserted by date; shows the last 14 nights. | New feature (extends Muhasabah idea) |
| FR4 | `/faith/foundations`: the core diagnosis, 6 foundations with evidence, and the re-anchor, ending in a link to Thought Check. | New feature |
| FR5 | `GAMEPLAN_DUAS` gains Ya Hayy Ya Qayyum, the prayer of Yunus, "Allahumma inni 'abduk" and Sayyid al-Istighfar. | Extension of Du'as |
| FR6 | Dexie v8, additive: `nightAudits`. Backup picks it up automatically (it iterates over `db.tables`). | Data |
| FR7 | The Faith hub gets Thought check (In the moment), Two halves (Daily) and Return to mercy (Understand the why). | Extension of the hub |

## 5. Sprint plan
- **Sprint 1 (data):** FR1, FR5 and the check-citations update. *DoD:* `npm run check:citations` passes.
- **Sprint 2 (features):** FR2–FR4, FR6, FR7. *DoD:* `npm run build` passes; routes are lazy-loaded; useRise motion is used, which respects reduced motion.
- **Release DoD:** pushed to `main`; Netlify auto-deploys; README updated; mobile QA at 360px (⚠ not run in this session, so check on device).

## 6. Deviations and items to verify
- **Left out:** the diagnostic's line "dryly spit to your left three times" after doubts. Sahih Muslim 134 says to say *āmantu billāh* and stop; the spitting appears in the hadith on bad dreams. Re-add it only if it's verified.
- ⚠ **Verify:** Ya Hayy's reference (al-Nasa'i al-Kubra 10405) and the Ibn Abi Mulaykah report (given as a ta'liq in al-Bukhari).
- **References I added that weren't in the diagnostic:** Qur'an 39:53, 4:147 and 21:87; al-Bukhari 1283 (patience at the first strike); al-Bukhari 1 (intentions); al-Bukhari 6464 (consistent deeds).
