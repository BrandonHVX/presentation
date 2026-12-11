# Growing Together: Oliver Gilbert and District 24

Next.js version of the caption study in `~/Documents/OliverGilbertCaptions`. A local draft: not deployed, and marked noindex.

- `npm run dev` then open http://localhost:3000
- `/` is the home page; the shared Growing Together hero links to the site's three main pages.
- `/case-study` is the full caption study; `/posts/1` to `/posts/20` are the single-post pages.
- `/videos` shows Brandon's past videos and how each can help. It reads `data/videos.json` (fields in `lib/videos.ts`); files go in `public/videos/`. With no videos listed the page returns 404.

## Where things live

- `data/*.json` and `public/thumbs/` are copies from the study folder. Edit the rewrites there (`build/write_rewrites.py`), then copy `data/` across again.
- `lib/study.ts` loads the data and fails the build if a rewrite or handle is inconsistent.
- `components/PostArticle.tsx` is one post; `components/Text.tsx` renders captions (the "more" cut, call-to-action highlights, profile links).
- `app/globals.css` holds all styles. New pages go in `app/<name>/page.tsx`.
