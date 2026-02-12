const cron = require('node-cron');
const rssFetcher = require('./rssFetcher');
const aggregator = require('./aggregator');

let currentKeywords = [];
let scheduledJob = null;

async function runAggregation() {
  if (currentKeywords.length === 0) {
    console.log('No keywords configured. Skipping aggregation.');
    return;
  }

  console.log(`\n[${new Date().toLocaleString()}] Starting news aggregation...`);

  try {
    const newArticles = await rssFetcher.fetchNewsForMultipleKeywords(currentKeywords);
    const allArticles = aggregator.updateArticles(newArticles);
    console.log(`Aggregation complete. Total articles: ${allArticles.length}`);
  } catch (error) {
    console.error('Error during aggregation:', error.message);
  }
}

function startScheduler(keywords, interval = '0 * * * *') {
  currentKeywords = keywords;

  if (scheduledJob) {
    console.log('Scheduler already running. Stopping previous job...');
    scheduledJob.stop();
  }

  console.log(`Starting scheduler for keywords: ${keywords.join(', ')}`);
  console.log(`Cron pattern: ${interval}`);

  // Run immediately once
  runAggregation();

  // Schedule the job
  scheduledJob = cron.schedule(interval, runAggregation);
  console.log('Scheduler started.');
}

function stopScheduler() {
  if (scheduledJob) {
    scheduledJob.stop();
    scheduledJob = null;
    console.log('Scheduler stopped.');
  }
}

function updateKeywords(keywords) {
  currentKeywords = keywords;
  console.log(`Keywords updated: ${keywords.join(', ')}`);
}

function getScheduleStatus() {
  return {
    running: scheduledJob !== null,
    keywords: currentKeywords
  };
}

module.exports = {
  startScheduler,
  stopScheduler,
  updateKeywords,
  getScheduleStatus,
  runAggregation
};
