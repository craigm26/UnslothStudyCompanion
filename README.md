# Unsloth Path (Astro, local-first)

A static, self-hosted study path with light gamification, local-only progress, and opt-in export.

## Quick start

```bash
# Node 18+ recommended
npm i
npm run dev
# open http://localhost:4321
```

## Privacy
- Progress (XP, streaks, badges, checklists, quiz history) is stored in `localStorage` only.
- Use **Export progress** to create `progress.json`. Share or commit it if you want others to see your path.

## Add lessons
Create a new file under `src/pages/lessons/your-lesson.mdx`. Import `Check` and `Quiz` to build checklists and quizzes.
