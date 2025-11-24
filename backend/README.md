## Node.js News API Backend

Express service that caches results from [NewsAPI.org](https://newsapi.org/) into SQLite and exposes a `/news` endpoint compatible with the Vue frontend.

### Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```
NEWSAPI_KEY=your_newsapi_key
ALLOW_ORIGINS=http://localhost:5173
PORT=8000
```

Run the server:

```bash
npm start
# or for development with auto-reload:
npm run dev
```

### Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET /health` | Quick status check |
| `POST /refresh?category=technology` | Pulls fresh (last 36h) headlines from NewsAPI and stores them |
| `GET /news?category=general&limit=20&refresh=false` | Returns cached articles (optional refresh query) |

The SQLite database (`news.db`) is created automatically inside the backend folder. Adjust retention or categories by editing `newsFetcher.js`.
