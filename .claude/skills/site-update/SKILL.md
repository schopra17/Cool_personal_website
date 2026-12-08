---
name: site-update
description: Apply a markdown update file to Shivam's portfolio site. Use when Shivam runs /site-update, drops a .md file in updates/inbox/, pastes or attaches an update note, or asks to "update the site from this file" (project progress such as Pupper or Maker's Pet, a new project, a news post, a job change or promotion, new skills, a new publication, a new CV).
argument-hint: "[path/to/update.md ...]  (default: every file in updates/inbox/)"
---

# Site update from markdown

Shivam writes plain notes in markdown; this skill turns each one into edits to
the site's data, verifies them, and stops for his approval before anything is
published. Read `CLAUDE.md` first if it is not already in context: it maps every
piece of content to its file and holds the writing rules.

## 1. Collect the inputs

- Files named in the arguments, else every `*.md` in `updates/inbox/`
  (ignore `README.md`). If there are none, say so and stop.
- An update may name local files (photos, videos, a new CV PDF) by absolute
  path, `~` path, or a path relative to the update file. Read each one or look
  at it before using it. A path that does not exist is a question for Shivam,
  not something to skip silently.

## 2. Work out what each update is

Use the frontmatter `type:` if present (see `updates/TEMPLATE.md`), otherwise
infer it from the content. One file may contain several kinds; handle each.

| type | What to change |
|---|---|
| `project-update` | The matching entry in `projectList[]` in `src/data/portfolioData.ts`. Match by `project:` (an id like `proj11`) or by title words ("Pupper", "Maker's Pet", "reBOT"). Append new `results`, refresh `description`/`fullDescription` only when the note says the project changed, add `skills` tags, set `website`/`github`/`video` if given. Flip `status` to `complete` only when the note says it finished. |
| `new-project` | New entry in `projectList[]`, next free `projN` id, plus `src/assets/photos/projects/<id>/README.txt` (copy an existing one, change the title line). Category is one of the existing group names unless Shivam names a new one. Consider adding it to `REEL` in `src/components/Hero.tsx` if it has a clip. |
| `news` | New post `src/content/blog/<slug>.md` with frontmatter like the existing posts (`title`, `date`, `excerpt`, `tags`, `draft: false`). Photos go in `src/assets/photos/news/<slug>/`, first file is the cover. |
| `experience` | `experience[]`. A promotion inside the same role updates that row's title and says so in `summary`; a new employer or a genuinely new role is a new row at the top with the previous row's `endDate` closed. Also update `personalInfo.title`, the hero eyebrow in `Hero.tsx`, and the three descriptions in `index.html` when the current title changes. |
| `skills` | `skills[]`. Put each skill in the group it belongs to; robotics groups come first. Do not duplicate a skill that already exists under another wording. |
| `publication` | `publications[]`, following the shape of the neighbours. `featured` only if Shivam says so. |
| `education` | `education[]`. |
| `cv` | A new PDF replaces `public/ShivamChopraResume.pdf` (same filename, so links keep working). Extract its text with the snippet in `CLAUDE.md`, diff it against `experience[]`, `education[]`, `skills[]`, `publications[]`, and list every difference for Shivam before changing anything. |
| `photos` | Copy into the folder the note names (see the photo table in `CLAUDE.md`). |

## 3. Rules that always apply

- **Never invent.** Every sentence on the site must trace to the update, the
  CV, or something Shivam said. If the note is thin, write less. If something
  you need is missing (a date, which project, his role), ask.
- **No dashes as punctuation** in any visible text: no em dash, en dash, or
  spaced hyphen. Hyphenated compound words are fine. Rewrite the note's own
  wording if it uses dashes.
- **Media**: follow `CLAUDE.md`. Convert `.MOV` and `.gif` to `.mp4` with the
  ffmpeg command there (720px wide is plenty for project clips); downscale
  stills to 1800px with `sips` for iPhone photos. Use descriptive names
  (`03-walking on concrete.mp4`) so captions are meaningful, numbered after the
  existing files. Never commit personal photos, screenshots of work systems,
  or anything that looks private, even if it sits next to the named files.
- Keep the `goals` and `objectives` arrays identical when a project has both.
- Do not add News to the nav, do not promote GitHub, do not change the
  Boston, MA location.

## 4. Verify

1. `npm run typecheck` must be clean; run `npm run build` if you touched
   imports or media.
2. Open the `portfolio-dev` preview and check each changed place: the hero,
   the project dialog (`#/project/<id>`), the post (`#/blog/<slug>`), or the
   section. Confirm new media actually load (`naturalWidth`/`videoWidth`).
3. Grep the changed text for `—`, `–`, and ` - ` to catch dashes.

## 5. Report and hand back

- Summarise per update file: what changed, where, and anything you could not
  apply or had to ask about.
- Move each fully applied file from `updates/inbox/` to `updates/applied/`,
  prefixed with today's date (`2026-12-08-pupper.md`). Leave a partly applied
  file in the inbox and say why.
- Do **not** commit or push unless Shivam says so in this conversation. Pushing
  `main` deploys the live site via GitHub Pages.
