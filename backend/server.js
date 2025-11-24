import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initDb, fetchArticles, replaceArticles } from './database.js';
import { fetchRecentArticles, NewsAPIError } from './newsFetcher.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

const ALLOWED_ORIGINS = process.env.ALLOW_ORIGINS
  ? process.env.ALLOW_ORIGINS.split(',')
  : ['*'];

app.use(cors({
  origin: ALLOWED_ORIGINS.includes('*') ? true : ALLOWED_ORIGINS,
  credentials: true,
}));

app.use(express.json());

// Initialize database on startup
initDb().catch(console.error);

app.get('/', (req, res) => {
  res.json({ 
    message: 'News Aggregator API',
    endpoints: {
      'GET /health': 'Check server health',
      'GET /news': 'Get news articles (query params: category, limit, refresh)',
      'POST /refresh': 'Refresh news from NewsAPI (query params: category)'
    }
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/refresh', async (req, res) => {
  try {
    const category = req.query.category || null;
    const items = await fetchRecentArticles({ category });
    
    if (!items || items.length === 0) {
      return res.status(502).json({ 
        detail: 'No articles returned from NewsAPI. Check your NEWSAPI_KEY and try again.' 
      });
    }
    
    await replaceArticles(items, category);
    res.json({ stored: items.length, category: category || 'all' });
  } catch (error) {
    console.error('Error in /refresh endpoint:', error);
    if (error instanceof NewsAPIError) {
      return res.status(502).json({ 
        detail: `NewsAPI error: ${error.message}. Make sure NEWSAPI_KEY is set correctly.` 
      });
    }
    res.status(500).json({ detail: error.message });
  }
});

app.get('/news', async (req, res) => {
  try {
    const category = req.query.category || 'all';
    const limit = parseInt(req.query.limit) || 20;
    const refresh = req.query.refresh === 'true';
    
    if (refresh) {
      try {
        const items = await fetchRecentArticles({ category: category === 'all' ? null : category });
        if (items && items.length > 0) {
          await replaceArticles(items, category === 'all' ? null : category);
        } else {
          console.warn('NewsAPI returned no articles, using cached data');
        }
      } catch (error) {
        console.error('Error fetching from NewsAPI:', error.message);
        // Fall through to return cached data instead of failing
      }
    }
    
    const articles = await fetchArticles({
      category: category === 'all' ? null : category,
      limit: Math.min(Math.max(limit, 1), 50),
    });
    
    res.json({ articles });
  } catch (error) {
    console.error('Error in /news endpoint:', error);
    res.status(500).json({ detail: error.message });
  }
});

// 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Not Found',
    message: `Cannot ${req.method} ${req.path}`,
    availableEndpoints: {
      'GET /': 'API information',
      'GET /health': 'Check server health',
      'GET /news': 'Get news articles',
      'POST /refresh': 'Refresh news from NewsAPI'
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

