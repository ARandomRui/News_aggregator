# Deployment Guide

## Quick Deploy Steps

### 1. Deploy Backend First

Choose one of these services:

#### Railway (Easiest)
1. Go to [railway.app](https://railway.app)
2. New Project → Deploy from GitHub
3. Select repo → Set root directory to `backend`
4. Add env vars:
   ```
   NEWSAPI_KEY=your_key_here
   ALLOW_ORIGINS=*
   PORT=8000
   ```
5. Copy the deployment URL (e.g., `https://your-app.railway.app`)

#### Render
1. Go to [render.com](https://render.com)
2. New → Web Service
3. Connect repo → Root: `backend`
4. Build: `npm install`, Start: `npm start`
5. Add same env vars as above
6. Copy URL

### 2. Deploy Frontend to Netlify

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Add new site → Import from Git
4. Select your repo
5. **Build settings** (auto-detected from `netlify.toml`):
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `frontend/dist`
6. **Environment variables:**
   - `VITE_API_BASE_URL` = your backend URL from step 1
7. Deploy!

### 3. Update CORS

After getting your Netlify URL, update backend env var:
```
ALLOW_ORIGINS=https://your-site.netlify.app
```

Redeploy backend.

## Testing

- Frontend: `https://your-site.netlify.app`
- Backend health: `https://your-backend.railway.app/health`
- Backend API: `https://your-backend.railway.app/news`

## Troubleshooting

**502 errors:**
- Check backend is running
- Verify `VITE_API_BASE_URL` is set correctly
- Check CORS settings match your Netlify domain

**No articles:**
- Verify `NEWSAPI_KEY` is set in backend
- Check backend logs for errors
- Test backend directly: `curl https://your-backend.railway.app/health`

**Build fails:**
- Check Node version (should be 18+)
- Verify all dependencies are in `package.json`
- Check Netlify build logs

