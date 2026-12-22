# aaravdc.com.np

My portfolio: a static Next.js site with a search over its own sentences.

The hero ranks the page's passages with BM25 in the browser. Following a result scrolls to the exact sentence and marks it, the way [ARA](https://github.com/Aarav562/Academic-Research-Assistant) marks a cited passage in a PDF.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # static site in out/
```

A push to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`.

## Change the content

| What | Where |
|---|---|
| Projects | `src/content/projects.ts` |
| Bio, experience, skills, links | `src/content/profile.ts` |
| Skill icons | `public/icons/skills.svg`, one symbol per icon (Simple Icons, CC0, and Lucide, ISC) |
| What the search can find | `src/content/passages.ts`, built from the two files above |
| Search index | `src/lib/search.ts` |
| Colors and type | `src/app/globals.css` |
| Résumé | `public/resume.pdf` |

Only projects with a public repository are listed. A project's `skills` list decides what lights up for it in the skills section.

Each sentence on the page is wrapped in `PassageText` with the id it has in `passages.ts`. A new passage needs both, or its search result leads nowhere.
