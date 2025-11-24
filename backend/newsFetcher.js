import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const NEWS_API_KEY = process.env.NEWSAPI_KEY;
const NEWS_API_BASE_URL = 'https://newsapi.org/v2';

const CATEGORY_QUERIES = {
  business: 'business OR finance',
  entertainment: 'entertainment OR celebrity',
  general: 'news OR headlines',
  health: 'health OR wellness OR medicine',
  science: 'science OR research OR discovery',
  sports: 'sports OR game OR match',
  technology: 'technology OR tech OR startup',
};

export class NewsAPIError extends Error {
  constructor(message) {
    super(message);
    this.name = 'NewsAPIError';
  }
}

function defaultQuery(category) {
  if (category && CATEGORY_QUERIES[category]) {
    return CATEGORY_QUERIES[category];
  }
  if (category && !['all', '', null, undefined].includes(category)) {
    return category;
  }
  return null;
}

function normalize(articles, category) {
  return articles
    .filter((article) => article.url)
    .map((article) => ({
      external_id: article.url,
      title: article.title || 'Untitled article',
      description: article.description || null,
      url: article.url,
      image_url: article.urlToImage || null,
      published_at: article.publishedAt || null,
      source: article.source?.name || null,
      author: article.author || null,
      category: category || 'general',
    }));
}

export async function fetchTopHeadlines({ category = null, country = 'us', pageSize = 40 } = {}) {
  const params = {
    country,
    pageSize: Math.min(pageSize, 100),
  };
  
  if (category && !['all', '', null, undefined].includes(category)) {
    params.category = category;
  }
  
  try {
    const response = await axios.get(`${NEWS_API_BASE_URL}/top-headlines`, {
      params,
      headers: { 'X-Api-Key': NEWS_API_KEY },
      timeout: 15000,
    });
    
    if (response.status !== 200) {
      throw new NewsAPIError(`NewsAPI error (${response.status}): ${JSON.stringify(response.data)}`);
    }
    
    return normalize(response.data.articles || [], category);
  } catch (error) {
    if (error.response) {
      throw new NewsAPIError(
        `NewsAPI error (${error.response.status}): ${JSON.stringify(error.response.data)}`
      );
    }
    throw new NewsAPIError(error.message);
  }
}

export async function fetchRecentArticles({
  category = null,
  hoursBack = 36,
  language = 'en',
  pageSize = 50,
} = {}) {
  if (!NEWS_API_KEY) {
    throw new NewsAPIError('Missing NEWSAPI_KEY environment variable.');
  }
  
  // If no category is specified, use top-headlines (doesn't require query parameter)
  if (!category || category === 'all') {
    return await fetchTopHeadlines({ category: null, pageSize });
  }
  
  const start = new Date();
  start.setHours(start.getHours() - hoursBack);
  const fromDate = start.toISOString().replace(/\.\d{3}Z$/, 'Z');
  
  const query = defaultQuery(category);
  
  // If we still don't have a query, fallback to top-headlines
  if (!query) {
    return await fetchTopHeadlines({ category, pageSize });
  }
  
  const params = {
    q: query,
    from: fromDate,
    sortBy: 'publishedAt',
    language,
    pageSize: Math.min(pageSize, 100),
  };
  
  try {
    const response = await axios.get(`${NEWS_API_BASE_URL}/everything`, {
      params,
      headers: { 'X-Api-Key': NEWS_API_KEY },
      timeout: 15000,
    });
    
    if (response.status !== 200) {
      throw new NewsAPIError(`NewsAPI error (${response.status}): ${JSON.stringify(response.data)}`);
    }
    
    const articles = response.data.articles || [];
    
    // Fallback to top-headlines if everything returns no results
    if (articles.length === 0) {
      return await fetchTopHeadlines({ category, pageSize });
    }
    
    return normalize(articles, category);
  } catch (error) {
    // If /everything fails due to missing parameters, fallback to top-headlines
    if (error.response?.status === 400 && error.response?.data?.code === 'parametersMissing') {
      console.warn('NewsAPI /everything requires parameters, falling back to top-headlines');
      return await fetchTopHeadlines({ category, pageSize });
    }
    
    if (error.response) {
      throw new NewsAPIError(
        `NewsAPI error (${error.response.status}): ${JSON.stringify(error.response.data)}`
      );
    }
    if (error instanceof NewsAPIError) {
      throw error;
    }
    throw new NewsAPIError(error.message);
  }
}

