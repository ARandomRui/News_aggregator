# Orbit News – Vue Frontend

Opinionated Vue 3 + Vite UI for the news aggregator. It ships with pinia
state, vue-router, Axios client, and placeholder cards so you can connect your
existing API quickly.

## Getting started

```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:5173` to view the feed.

## Environment

| Key | Description |
| --- | --- |
| `VITE_API_BASE_URL` | Base URL for your API (e.g. `https://api.example.com`) |

Create a `.env` file in `frontend/` and set the key above before running the
app so Axios can reach your backend.

The articles store calls `GET /news` and expects a JSON payload with an
`articles` array. Adjust `src/stores/articles.js` if your contract differs.

## Commands

| Script | Usage |
| --- | --- |
| `npm run dev` | Start Vite dev server |
| `npm run build` | Produce production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Project structure

- `src/api/client.js` – pre-configured Axios instance with error handling
- `src/stores/articles.js` – pinia store for fetching/filtering articles
- `src/views/HomeFeed.vue` – main page with filters, skeletons, empty states
- `src/components/*` – feed UI building blocks

Feel free to extend the router, add auth, or drop in additional views such as
bookmarks and topic dashboards.
