const moment = require('moment');

function generateHTML(articles, keywords) {
  const keywordsList = keywords.join(', ');
  const lastUpdated = new Date().toLocaleString();
  const articleCount = articles.length;

  let articlesHTML = '';

  if (articles.length === 0) {
    articlesHTML = '<div class="no-articles"><p>No articles found for the selected keywords.</p></div>';
  } else {
    articlesHTML = articles.map(article => {
      const pubDate = moment(article.pubDate).format('MMMM D, YYYY [at] h:mm A');
      const fetchedAt = moment(article.fetchedAt).fromNow();

      return `
        <article class="news-article">
          <div class="article-header">
            <h2><a href="${article.link}" target="_blank" rel="noopener noreferrer">${escapeHTML(article.title)}</a></h2>
            <div class="article-meta">
              <span class="source">${escapeHTML(article.source)}</span>
              <span class="keyword-badge">${escapeHTML(article.keyword)}</span>
              <span class="published-date">Published: ${pubDate}</span>
              <span class="fetched-date">(Fetched ${fetchedAt})</span>
            </div>
          </div>
          <div class="article-content">
            <p>${escapeHTML(article.description.substring(0, 300))}${article.description.length > 300 ? '...' : ''}</p>
          </div>
        </article>
      `;
    }).join('');
  }

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Shipping News Aggregator</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      padding: 20px;
    }

    .container {
      max-width: 900px;
      margin: 0 auto;
    }

    header {
      background: white;
      border-radius: 12px;
      padding: 30px;
      margin-bottom: 30px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    h1 {
      color: #333;
      margin-bottom: 10px;
      font-size: 2.5em;
    }

    .header-info {
      color: #666;
      font-size: 0.95em;
      line-height: 1.6;
    }

    .header-info p {
      margin-bottom: 8px;
    }

    .keywords-section {
      background: #f0f0f0;
      padding: 15px;
      border-radius: 8px;
      margin-top: 15px;
    }

    .keywords-label {
      font-weight: 600;
      color: #333;
      margin-bottom: 10px;
    }

    .keywords-list {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    .keyword-item {
      background: #667eea;
      color: white;
      padding: 8px 16px;
      border-radius: 20px;
      font-size: 0.9em;
      font-weight: 500;
    }

    .stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 15px;
      margin-top: 15px;
    }

    .stat {
      background: #e8e8e8;
      padding: 12px;
      border-radius: 8px;
      text-align: center;
    }

    .stat-value {
      font-size: 1.8em;
      font-weight: bold;
      color: #667eea;
    }

    .stat-label {
      font-size: 0.85em;
      color: #666;
      margin-top: 5px;
    }

    .news-grid {
      display: grid;
      gap: 20px;
    }

    .news-article {
      background: white;
      border-radius: 12px;
      padding: 25px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .news-article:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 12px rgba(0, 0, 0, 0.15);
    }

    .article-header {
      margin-bottom: 15px;
    }

    h2 {
      margin-bottom: 10px;
    }

    h2 a {
      color: #667eea;
      text-decoration: none;
      font-size: 1.3em;
    }

    h2 a:hover {
      text-decoration: underline;
      color: #764ba2;
    }

    .article-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      font-size: 0.85em;
      color: #888;
    }

    .source {
      font-weight: 600;
      color: #555;
    }

    .keyword-badge {
      background: #f0f0f0;
      padding: 4px 10px;
      border-radius: 12px;
      font-weight: 500;
      color: #667eea;
    }

    .published-date, .fetched-date {
      color: #999;
    }

    .article-content {
      color: #555;
      line-height: 1.6;
    }

    .article-content p {
      margin-bottom: 10px;
    }

    .no-articles {
      background: white;
      border-radius: 12px;
      padding: 40px;
      text-align: center;
      color: #999;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    footer {
      text-align: center;
      color: rgba(255, 255, 255, 0.8);
      margin-top: 40px;
      font-size: 0.9em;
    }

    .last-updated {
      background: rgba(255, 255, 255, 0.1);
      padding: 12px;
      border-radius: 8px;
      color: white;
      margin-top: 20px;
      text-align: center;
      font-size: 0.9em;
    }

    @media (max-width: 600px) {
      h1 {
        font-size: 1.8em;
      }

      header {
        padding: 20px;
      }

      .keywords-list {
        gap: 8px;
      }

      .keyword-item {
        padding: 6px 12px;
        font-size: 0.85em;
      }

      .stats {
        grid-template-columns: 1fr;
      }

      .article-meta {
        flex-direction: column;
        gap: 6px;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>🚢 Shipping News Aggregator</h1>
      <div class="header-info">
        <p>Real-time news aggregation from Google News for shipping industry keywords</p>
        <div class="keywords-section">
          <div class="keywords-label">Keywords Being Tracked:</div>
          <div class="keywords-list">
            ${keywords.map(kw => `<span class="keyword-item">${escapeHTML(kw)}</span>`).join('')}
          </div>
        </div>
        <div class="stats">
          <div class="stat">
            <div class="stat-value">${articleCount}</div>
            <div class="stat-label">Articles</div>
          </div>
          <div class="stat">
            <div class="stat-value">${keywords.length}</div>
            <div class="stat-label">Keywords</div>
          </div>
        </div>
      </div>
    </header>

    <div class="news-grid">
      ${articlesHTML}
    </div>

    <div class="last-updated">
      Last updated: ${lastUpdated}
    </div>

    <footer>
      <p>Shipping News Aggregator | Updates every hour</p>
    </footer>
  </div>
</body>
</html>
  `;

  return html;
}

function escapeHTML(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

module.exports = {
  generateHTML
};
