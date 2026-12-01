// Search listings with the ScrapeBadger Idealista Scraper API.
//
// `location` is an Idealista location code; get it from the suggest endpoint below. This
// one is the city of Madrid.
//
// Run:  SCRAPEBADGER_API_KEY=your_key node examples/nodejs/search.mjs  (Node.js 18+)

const params = new URLSearchParams({
  location: '0-EU-ES-28-07-001-079',
  market: 'es',
  operation: 'sale',
});

const response = await fetch(`https://scrapebadger.com/v1/idealista/search?${params}`, {
  headers: { 'X-API-Key': process.env.SCRAPEBADGER_API_KEY },
  signal: AbortSignal.timeout(120000),
});
if (!response.ok) {
  throw new Error(`HTTP ${response.status}: ${await response.text()}`);
}
console.log(JSON.stringify(await response.json(), null, 2));
