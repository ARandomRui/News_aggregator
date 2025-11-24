import sqlite3 from 'sqlite3';
import { promisify } from 'util';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'news.db');

function getConnection() {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(DB_PATH, (err) => {
      if (err) reject(err);
      else resolve(db);
    });
  });
}

function runQuery(db, query, params = []) {
  return new Promise((resolve, reject) => {
    db.run(query, params, function(err) {
      if (err) reject(err);
      else resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
}

function allQuery(db, query, params = []) {
  return new Promise((resolve, reject) => {
    db.all(query, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

export function initDb() {
  return new Promise(async (resolve, reject) => {
    try {
      const db = await getConnection();
      
      await runQuery(db, `
        CREATE TABLE IF NOT EXISTS news_articles (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          external_id TEXT,
          title TEXT NOT NULL,
          description TEXT,
          url TEXT UNIQUE,
          image_url TEXT,
          published_at TEXT,
          source TEXT,
          author TEXT,
          category TEXT DEFAULT 'general',
          fetched_at TEXT DEFAULT CURRENT_TIMESTAMP
        );
      `);
      
      await runQuery(db, `
        CREATE INDEX IF NOT EXISTS idx_news_category ON news_articles(category);
      `);
      
      await runQuery(db, `
        CREATE INDEX IF NOT EXISTS idx_news_published_at ON news_articles(published_at DESC);
      `);
      
      db.close((err) => {
        if (err) reject(err);
        else resolve();
      });
    } catch (error) {
      reject(error);
    }
  });
}

function normalizeRow(row) {
  const cleaned = { ...row };
  if (!cleaned.image_url) cleaned.image_url = null;
  if (!cleaned.description) cleaned.description = null;
  if (!cleaned.author) cleaned.author = null;
  return cleaned;
}

export function replaceArticles(items, category = null) {
  return new Promise(async (resolve, reject) => {
    try {
      const db = await getConnection();
      
      if (category) {
        await runQuery(db, 'DELETE FROM news_articles WHERE category = ?', [category]);
      } else {
        await runQuery(db, 'DELETE FROM news_articles');
      }
      
      const stmt = db.prepare(`
        INSERT OR REPLACE INTO news_articles (
          external_id, title, description, url, image_url,
          published_at, source, author, category, fetched_at
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
      `);
      
      for (const item of items) {
        await new Promise((resolve, reject) => {
          stmt.run(
            [
              item.external_id || null,
              item.title || 'Untitled article',
              item.description || null,
              item.url || null,
              item.image_url || null,
              item.published_at || null,
              item.source || null,
              item.author || null,
              item.category || 'general',
            ],
            (err) => {
              if (err) reject(err);
              else resolve();
            }
          );
        });
      }
      
      stmt.finalize();
      db.close((err) => {
        if (err) reject(err);
        else resolve();
      });
    } catch (error) {
      reject(error);
    }
  });
}

export function fetchArticles({ category = null, limit = 20 } = {}) {
  return new Promise(async (resolve, reject) => {
    try {
      const db = await getConnection();
      
      let query = 'SELECT * FROM news_articles';
      const params = [];
      
      if (category && category !== 'all') {
        query += ' WHERE category = ?';
        params.push(category);
      }
      
      query += ' ORDER BY COALESCE(published_at, fetched_at) DESC LIMIT ?';
      params.push(limit);
      
      const rows = await allQuery(db, query, params);
      db.close();
      
      resolve(rows.map(normalizeRow));
    } catch (error) {
      reject(error);
    }
  });
}

