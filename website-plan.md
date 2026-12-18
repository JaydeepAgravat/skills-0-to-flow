# Website plan: Skills 0 to Flow

A static, single-user site with no backend, deployed on GitHub Pages. Plan drafted by Fable from the files in this folder. Nothing is built yet.

---

## What the site does

You set your start date once. From then on, the site tells you exactly what to do each day.

| Screen | What it shows |
|---|---|
| **Today** (home) | "Cycle 4 · Week 3 of 8 · Sprout". Your 4 cards split into Morning and Evening, with this week's line highlighted. Buttons: **Done** or **2-minute version**. Day 1 asks for your 0–5 scores. The last week asks for end scores and "maintain or carry over". Sunday adds the check-in. Missing 2 days in a row shows "Do the 2-minute version today". Review weeks switch to re-scoring finished skills. |
| **Tree** | The Tree of Life with all 144 skills as dots, coloured by status (not started / learning / maintenance / signature). Tap a dot to open the skill. |
| **Skill page** | The practice card, the simple explanation, your score history, your if-then plan, and a link to the exact research section. |
| **Roadmap** | All 36 cycles and review weeks with real dates, a "you are here" marker and your projected finish date. |
| **Tracker** | Start and end scores, weekly tick grid, streak, review history, and the signature-skill picker (one per area, unlocked after cycle 12). |
| **Library** | All the simple guides and research reports, readable on a phone, with search. |
| **Settings** | Start date, pause and resume, export and import a backup, reset. |

It works on a phone first, can be installed like an app, and works offline.

---

## How it's built

- **Plain HTML, CSS and JavaScript.** No framework, no server. The only extra download is one small markdown tool (about 1 MB), which matters because your disk is almost full.
- **A build script reads your markdown files** (cards, roadmap, simple guide, reports) and turns them into the site's data. It refuses to build if anything is missing: it checks there are 144 skills, 36 cycles of 4, a card and an explanation for every skill, and a research link for each.
- **Your markdown files stay the source.** Edit a card in `framework/daily-practice-cards.md`, push, and the site updates by itself.
- **Your progress stays in your browser** (scores, ticks, notes). It is never saved to GitHub. You can export it as a backup file and import it on another device.

## The date math

- Your start date snaps to a Monday, so every week ends on Sunday, matching the Sunday check-in.
- Cycles 1–12 last 8 weeks, cycles 13–24 last 10 weeks, and cycles 25–36 last 12 weeks.
- A review week follows every 3rd cycle, including the last. That makes 372 weeks in total.
- Pausing shifts everything forward by whole weeks.

## Deployment

1. Turn this folder into a git repo, with a `.gitignore` that keeps out build output, backups and publisher full-text files.
2. Create a GitHub repo and push it.
3. A GitHub Action builds the site and publishes it to GitHub Pages on every push.
4. The site is marked "noindex" so search engines don't list it.

## Build order

| # | Step | How it's checked |
|---|---|---|
| 1 | Build script and site data | It prints "144 skills / 36 cycles OK" |
| 2 | Date math | Tests for day 1, Sundays, review weeks, cycle 13, cycle 25, the final week, pauses |
| 3 | App shell and Settings | Set a date, export, reset, import |
| 4 | Today screen | Checked on chosen dates: day 1, midweek, Sunday, last week, review week, carry-over |
| 5 | Skill pages and Library | Research links open the right section |
| 6 | Tracker and Roadmap | Scores, streaks and dates add up |
| 7 | Tree view | All 144 dots, right colours |
| 8 | Offline app and deploy | Works in airplane mode; live link works |

---

## Things to know

- **Public link:** on a free GitHub account, a Pages site is public. Anyone with the link could see the skills and research, but never your progress. A truly private site needs a paid GitHub plan or a different host.
- **Backups:** clearing your browser data erases your progress. The site reminds you monthly to export a backup.
- **Several devices don't sync:** phone and laptop each keep their own progress unless you move it with export and import.
- **Some cards aren't daily:** about 30 cards include "once a week" tasks. The site shows the instruction but doesn't schedule a fixed weekday.
- **Morning or evening:** 9 cards mention both. The script picks one, and I'll check those by hand.
- **Not published:** the publisher full-text file in the health research and the raw research notes stay out of the public site.
