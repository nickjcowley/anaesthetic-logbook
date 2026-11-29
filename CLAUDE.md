# Rules for coding sessions on this repo

This repo is **public** and is served as a public website by GitHub Pages. Anything committed here can be seen by anyone, and stays in the git history even after it's deleted.

## Case data never goes in this repo

- Never commit logbook data, theatre-system exports, appraisal reports, backups or screenshots that show real cases. This covers anything derived from them, including PDFs, CSVs, spreadsheets, JSON and images.
- Real case data lives only on the user's phone and in the **private** `logbook-data` repo. Read it from there for testing if you need to, and delete your local copy when you've finished.

## Testing with real data

- Put test scripts and **all** of their output (PDFs, screenshots, CSVs) in a scratch folder **outside** this repo, such as `../work/`.
- Write outputs to absolute paths, never bare filenames. A script run from inside this repo writes bare filenames into the repo.
- Prefer made-up demo cases for screenshots that will be committed. If a screenshot must be committed, it may show only the interface, never case rows.

## Before every commit

- Don't use `git add -A` or `git add .`. Stage the files you changed by name.
- Run `git status --short` and `git diff --cached --stat` and check every file listed before committing. If anything besides app code, styles, icons or docs is staged, stop and unstage it.
- `.gitignore` blocks `*.pdf`, `*.csv`, `*.xlsx`, `*.xls` and `*.json`. Don't remove those lines or force-add those files (`git add -f`).

## If case data is ever committed

Stop and tell the user straight away. Don't just delete the file in a new commit: it has to be removed from the history (`git filter-repo`) and GitHub Support asked to purge the old commits.
