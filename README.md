# Shipping News Aggregator

A Google News RSS feed aggregator that tracks and displays news for shipping industry keywords in real-time.

## Features

- 🔍 **Multi-Keyword Search**: Track multiple shipping companies and keywords simultaneously
- 🕐 **Scheduled Polling**: Automatically fetches news every hour
- 💾 **Persistent Storage**: Stores articles in JSON format for historical tracking
- 🌐 **HTML Dashboard**: Beautiful web interface to view aggregated news
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile devices
- 🔗 **JSON API**: Access articles programmatically via REST API
- ⚡ **Real-time Updates**: Immediate aggregation available via API endpoint

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

## Usage

### Start the Server

```bash
npm start
```

The server will start on `http://localhost:3000` and begin scheduling hourly news aggregation.

### Access the Application

- **Web Dashboard**: Open `http://localhost:3000` in your browser to see the aggregated news
- **Status Check**: `http://localhost:3000/api/status` - Get scheduler and article count
- **Get Articles (JSON)**: `http://localhost:3000/api/articles` - Retrieve all articles as JSON
- **Trigger Aggregation**: `POST http://localhost:3000/api/aggregate` - Manually trigger an immediate aggregation

### Customize Keywords

Edit `src/index.js` and modify the `KEYWORDS` array:

```javascript
const KEYWORDS = [
  'Mediterranean Shipping Company',
  'Maersk',
  // Add more keywords here
];
```

Then restart the server.

## Project Structure

```
shipping-news-aggregator/
├── src/
│   ├── index.js              # Main application entry point
│   ├── lib/
│   │   ├── rssFetcher.js     # RSS feed fetching logic
│   │   ├── aggregator.js     # Article management and persistence
│   │   ├── htmlGenerator.js  # HTML page generation
│   │   └── scheduler.js      # Scheduled polling logic
│   └── views/                # (Future) Template storage
├── data/                     # Stores aggregated articles (JSON)
├── package.json              # Project dependencies
└── README.md                 # This file
```

## How It Works

1. **RSS Fetching**: The app fetches Google News RSS feeds for each configured keyword
2. **Article Aggregation**: All articles are collected and duplicates are removed
3. **Persistence**: Articles are stored in `data/articles.json`
4. **Scheduling**: A cron job runs every hour to fetch fresh articles
5. **Display**: Articles are displayed in a beautiful HTML dashboard or accessible via JSON API

## API Endpoints

### GET /
Returns the HTML dashboard with aggregated news articles.

### GET /api/articles
Returns articles as JSON.

**Query Parameters:**
- `keyword` (optional): Filter articles by keyword
- `limit` (optional): Limit the number of results

**Example:**
```bash
curl "http://localhost:3000/api/articles?keyword=Maersk&limit=10"
```

### GET /api/status
Returns the current scheduler status and article statistics.

### POST /api/aggregate
Triggers an immediate news aggregation run.

### GET /health
Health check endpoint.

## Configuration

### Change Polling Interval

Edit `src/index.js` and modify the cron pattern in the `startScheduler` call:

```javascript
// Every hour (default)
scheduler.startScheduler(KEYWORDS, '0 * * * *');

// Examples:
// Every 30 minutes: '*/30 * * * *'
// Every 6 hours: '0 */6 * * *'
// Every day at 9 AM: '0 9 * * *'
```

## Data Storage

Articles are stored in `data/articles.json` with the following structure:

```json
[
  {
    "title": "Article Title",
    "link": "https://news.google.com/...",
    "pubDate": "2024-01-15T10:30:00Z",
    "source": "Source Name",
    "description": "Article excerpt...",
    "keyword": "Maersk",
    "fetchedAt": "2024-01-15T10:30:00Z"
  }
]
```

## Articles Retention

By default, articles are kept for 7 days. Articles older than 7 days are automatically removed during aggregation. This can be modified in `src/lib/aggregator.js`.

## Error Handling

The aggregator includes:
- Automatic retry logic for failed feed requests
- Graceful error handling for network issues
- Duplicate detection and removal
- Old article cleanup

## Requirements

- Node.js 12+
- npm or yarn
- Internet connection for fetching Google News feeds

## Dependencies

- **express**: Web framework
- **rss-parser**: RSS feed parsing
- **node-cron**: Scheduled job execution
- **axios**: HTTP requests
- **moment**: Date/time formatting

## Troubleshooting

### No articles appearing?
1. Check your internet connection
2. Verify keywords are spelled correctly
3. Try manually triggering aggregation via `POST /api/aggregate`
4. Check console logs for errors

### Too many/too few articles?
- Adjust the cron schedule in `src/index.js`
- Modify the retention period in `src/lib/aggregator.js`
- Check the keyword relevance

### Memory issues?
- Reduce the article retention period
- Limit the number of keywords
- Run the cleanup function manually

## Future Enhancements

- [ ] Database integration (SQLite/PostgreSQL)
- [ ] Advanced filtering and search
- [ ] RSS feed export
- [ ] Email notifications
- [ ] Slack integration
- [ ] Keyword management UI
- [ ] Article sentiment analysis
- [ ] Containerization (Docker)

## License

ISC
