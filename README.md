# PSK I Practice Exam (Angular)

Practice app for the Professional Scrum with Kanban I exam, in the look of the e-book series. Sibling project of `psm1-exam`.

- 94 questions: 12 situation questions written for this app and 82 term questions generated from the refresher of the book series; each run draws 45
- 60-minute timer, bookmarks, free navigation, review list, result by area, 85 % pass mark
- Default: the correct answer and an explanation appear right after each question; switch it off on the start page for a realistic exam
- Exam data (number of questions, time, pass mark, tips): `src/app/exam.config.ts`

## Open in WebStorm

*File → Open…* and choose this folder, then `npm install`. Run configurations: **Start (ng serve)**, **Angular Application** (debug), **Build**.

## Run from the terminal

```bash
npm install
npx ng serve --open
```

## Online

Every push to `main` builds the app and deploys it to GitHub Pages (workflow `.github/workflows/deploy.yml`):
https://bojanantonovic.github.io/psk1-exam/ – in the repository settings, *Pages → Source* must be set to «GitHub Actions».

## Notes

Independent practice app, not affiliated with Scrum.org. The questions are not questions from the real exam.

## License

Explanations adapted from «The Scrum Guide» (2020) by Ken Schwaber and Jeff Sutherland are licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); the question files are therefore licensed CC BY-SA 4.0 as well.
