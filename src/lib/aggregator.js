const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../../data');
const ARTICLES_FILE = path.join(DATA_DIR, 'articles.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function loadArticles() {
  try {
    if (fs.existsSync(ARTICLES_FILE)) {
      const data = fs.readFileSync(ARTICLES_FILE, 'utf8');
      return JSON.parse(data);
    }
    return [];
  } catch (error) {
    console.error('Error loading articles:', error.message);
    return [];
  }
}

function saveArticles(articles) {
  try {
    fs.writeFileSync(ARTICLES_FILE, JSON.stringify(articles, null, 2), 'utf8');
    console.log(`Saved ${articles.length} articles to ${ARTICLES_FILE}`);
  } catch (error) {
    console.error('Error saving articles:', error.message);
  }
}

function mergeArticles(newArticles, maxAge = 7) {
  const existingArticles = loadArticles();
  const now = new Date();
  const maxAgeMs = maxAge * 24 * 60 * 60 * 1000;

  // Filter out old articles
  const recentArticles = existingArticles.filter(article => {
    const articleDate = new Date(article.fetchedAt);
    return now - articleDate < maxAgeMs;
  });

  // Merge new articles with recent ones
  const merged = [...newArticles, ...recentArticles];

  // Remove duplicates (by link)
  const uniqueArticles = Array.from(
    new Map(merged.map(article => [article.link, article])).values()
  );

  // Sort by publication date (newest first)
  uniqueArticles.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));

  return uniqueArticles;
}

function updateArticles(newArticles) {
  const mergedArticles = mergeArticles(newArticles);
  saveArticles(mergedArticles);
  return mergedArticles;
}

function getArticles(keyword = null, limit = null) {
  let articles = loadArticles();

  if (keyword) {
    articles = articles.filter(article =>
      article.keyword.toLowerCase().includes(keyword.toLowerCase())
    );
  }

  if (limit) {
    articles = articles.slice(0, limit);
  }

  return articles;
}

function clearOldArticles(maxAge = 7) {
  const articles = loadArticles();
  const now = new Date();
  const maxAgeMs = maxAge * 24 * 60 * 60 * 1000;

  const recentArticles = articles.filter(article => {
    const articleDate = new Date(article.fetchedAt);
    return now - articleDate < maxAgeMs;
  });

  saveArticles(recentArticles);
  return recentArticles;
}

module.exports = {
  loadArticles,
  saveArticles,
  mergeArticles,
  updateArticles,
  getArticles,
  clearOldArticles
};
