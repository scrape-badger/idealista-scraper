// Resolve a place to a location code with the ScrapeBadger Idealista Scraper API.
//
// Run:  SCRAPEBADGER_API_KEY=your_key node examples/nodejs/suggest.mjs  (Node.js 18+)

const params = new URLSearchParams({
  query: 'madrid',
  market: 'es',
});

const response = await fetch(`https://scrapebadger.com/v1/idealista/suggest?${params}`, {
  headers: { 'X-API-Key': process.env.SCRAPEBADGER_API_KEY },
  signal: AbortSignal.timeout(120000),
});
if (!response.ok) {
  throw new Error(`HTTP ${response.status}: ${await response.text()}`);
}
console.log(JSON.stringify(await response.json(), null, 2));
