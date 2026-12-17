# Zyntara AI website

English site for [Zyntara AI](https://zyntaraai.com.au) — Forward Deployed AI Engineering for Australian businesses.

## Stack

- React, ReactDOM, TypeScript, Vite, Tailwind CSS
- **Extra dependency (not in the original single-page spec):** `react-router-dom`, added so the site can be a real multi-page property (Home, Solutions, Industries, Work, Approach, About, Contact)

Lucide is not used.

## Local development

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

## Deployment and Chinese support

Production runs on Vercel with the Vite preset, `npm run build`, and output directory `dist`. A push to `main` deploys production.

The bottom-right "中文客服" launcher (`src/components/ChineseSupport.tsx`) opens the Chinese-language support agent, which is hosted separately on Render (`blueberry-agent-demo`). `vercel.json` forwards `/cs`, `/promos/`, `/posters/`, `/report` and `/ib-report` to it, so it runs on this site's own address and its sign-in cookie works. The SPA fallback must stay the last rewrite.

`npm run dev` and `npm run preview` serve the site only. To try the launcher locally, run the support service and set `VITE_CS_URL` to its address (for example `http://localhost:8766/?embed=1`).
