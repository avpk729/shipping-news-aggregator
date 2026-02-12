const express = require('express');
const path = require('path');
const scheduler = require('./lib/scheduler');
const aggregator = require('./lib/aggregator');
const htmlGenerator = require('./lib/htmlGenerator');

const app = express();
const PORT = process.env.PORT || 3000;

// Keywords configuration
const KEYWORDS = [
  'Mediterranean Shipping Company',
  'Maersk'
];

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Routes

// Main page - display aggregated news
app.get('/', (req, res) => {
  const articles = aggregator.getArticles();
  const html = htmlGenerator.generateHTML(articles, KEYWORDS);
  res.send(html);
});

// API endpoint to get articles as JSON
app.get('/api/articles', (req, res) => {
  const keyword = req.query.keyword;
  const limit = req.query.limit ? parseInt(req.query.limit) : null;

  const articles = aggregator.getArticles(keyword, limit);
  res.json({
    success: true,
    count: articles.length,
    keywords: KEYWORDS,
    articles: articles
  });
});

// API endpoint to get scheduler status
app.get('/api/status', (req, res) => {
  const status = scheduler.getScheduleStatus();
  const articles = aggregator.getArticles();

  res.json({
    success: true,
    scheduler: status,
    totalArticles: articles.length,
    lastArticles: articles.slice(0, 5)
  });
});

// API endpoint to trigger immediate aggregation
app.post('/api/aggregate', async (req, res) => {
  try {
    await scheduler.runAggregation();
    const articles = aggregator.getArticles();

    res.json({
      success: true,
      message: 'Aggregation completed',
      totalArticles: articles.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Start the server
app.listen(PORT, () => {
  console.log(`\n╔════════════════════════════════════════════╗`);
  console.log(`║   Shipping News Aggregator                 ║`);
  console.log(`║   Server running on http://localhost:${PORT}   ║`);
  console.log(`╚════════════════════════════════════════════╝\n`);

  // Start the scheduler
  // Every hour: '0 * * * *'
  scheduler.startScheduler(KEYWORDS, '0 * * * *');

  console.log('\nAvailable endpoints:');
  console.log(`  GET  /                - View aggregated news (HTML)`);
  console.log(`  GET  /api/articles    - Get articles as JSON`);
  console.log(`  GET  /api/status      - Get scheduler status`);
  console.log(`  POST /api/aggregate   - Trigger immediate aggregation`);
  console.log(`  GET  /health          - Health check\n`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\nShutting down gracefully...');
  scheduler.stopScheduler();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\nTerminating...');
  scheduler.stopScheduler();
  process.exit(0);
});

module.exports = app;
