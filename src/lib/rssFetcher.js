const Parser = require('rss-parser');
const axios = require('axios');

const parser = new Parser();

// Google News RSS feed URL for keywords
function getGoogleNewsUrl(keyword) {
  const encodedKeyword = encodeURIComponent(keyword);
  return `https://news.google.com/rss/search?q=${encodedKeyword}&hl=en-US&gl=US`;
}

async function fetchNewsForKeyword(keyword, retries = 3) {
  try {
    const url = getGoogleNewsUrl(keyword);
    const feed = await parser.parseURL(url);

    const articles = feed.items.map(item => ({
      title: item.title,
      link: item.link,
      pubDate: item.pubDate,
      source: item.source?.title || 'Google News',
      description: item.content || item.contentSnippet || '',
      keyword: keyword,
      fetchedAt: new Date().toISOString()
    }));

    return articles;
  } catch (error) {
    if (retries > 0) {
      console.log(`Retry fetching news for "${keyword}" (${retries} retries left)...`);
      await new Promise(resolve => setTimeout(resolve, 2000));
      return fetchNewsForKeyword(keyword, retries - 1);
    }
    console.error(`Error fetching news for "${keyword}":`, error.message);
    return [];
  }
}

async function fetchNewsForMultipleKeywords(keywords) {
  console.log(`Fetching news for keywords: ${keywords.join(', ')}`);

  const results = await Promise.all(
    keywords.map(keyword => fetchNewsForKeyword(keyword))
  );

  // Flatten the results and remove duplicates
  const allArticles = results.flat();
  const uniqueArticles = Array.from(
    new Map(allArticles.map(article => [article.link, article])).values()
  );

  // Sort by publication date (newest first)
  uniqueArticles.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));

  return uniqueArticles;
}

module.exports = {
  fetchNewsForKeyword,
  fetchNewsForMultipleKeywords,
  getGoogleNewsUrl
};
