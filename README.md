# News Aggregator Monorepo

This project contains:

- `frontend/` – Vue 3 + Vite client that renders the news feed.
- `backend/` – Express.js service that stores NewsAPI.org headlines in SQLite and
  exposes a `/news` endpoint tailored for the frontend.

## Prerequisites

- Node.js 18+ / npm

## Quick start

### Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```
NEWSAPI_KEY=your_newsapi_key
ALLOW_ORIGINS=http://localhost:5173
PORT=8000
```

Then start the API:

```bash
npm start
# or for development with auto-reload:
npm run dev
```

By default the backend fetches articles from the previous 36 hours using
NewsAPI's `everything` endpoint. Use `POST /refresh?category=technology` or add
`refresh=true` to `GET /news` to pull fresh data on demand.

### Frontend

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```
VITE_API_BASE_URL=http://localhost:8000
```

Run Vite:

```bash
npm run dev
```

Visit `http://localhost:5173` to see the aggregated feed powered by the Node.js
backend.

## Deployment

### Frontend (Netlify)

1. **Push your code to GitHub/GitLab/Bitbucket**

2. **Connect to Netlify:**
   - Go to [netlify.com](https://netlify.com) and sign in
   - Click "Add new site" → "Import an existing project"
   - Connect your repository
   - Netlify will auto-detect the settings from `netlify.toml`

3. **Set Environment Variables in Netlify:**
   - Go to Site settings → Environment variables
   - Add: `VITE_API_BASE_URL` = `https://your-backend-url.com`
   - (You'll set this after deploying the backend)

4. **Deploy!** Netlify will build and deploy automatically.

### Backend (Railway / Render / Fly.io)

Since the backend uses SQLite (file-based database), you'll need a service that supports persistent storage. Here are recommended options:

#### Option A: Railway (Recommended)

1. Go to [railway.app](https://railway.app) and sign in with GitHub
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository and choose the `backend` folder
4. Add environment variables:
   - `NEWSAPI_KEY` = your NewsAPI key
   - `ALLOW_ORIGINS` = `https://your-netlify-site.netlify.app`
   - `PORT` = `8000` (Railway sets this automatically, but include it)
5. Railway will auto-deploy. Copy the deployment URL
6. Update `VITE_API_BASE_URL` in Netlify with your Railway backend URL

#### Option B: Render

1. Go to [render.com](https://render.com) and sign in
2. Click "New" → "Web Service"
3. Connect your repository
4. Settings:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment:** Node
5. Add environment variables (same as Railway)
6. Deploy and copy the URL
7. Update `VITE_API_BASE_URL` in Netlify

#### Option C: Fly.io

1. Install Fly CLI: `npm install -g @fly/cli`
2. In the `backend` directory, run: `fly launch`
3. Follow the prompts and add environment variables
4. Deploy: `fly deploy`
5. Get your URL: `fly info` and update Netlify

### Important Notes

- **CORS:** Make sure `ALLOW_ORIGINS` in your backend includes your Netlify domain
- **Database:** SQLite files persist on the server, but consider migrating to PostgreSQL for production
- **API Key:** Never commit your `NEWSAPI_KEY` to Git (it's in `.gitignore`)
- **Environment Variables:** Set `VITE_API_BASE_URL` in Netlify to point to your deployed backend
