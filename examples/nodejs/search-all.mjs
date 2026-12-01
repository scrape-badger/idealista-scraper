// Get every listing in an area with the ScrapeBadger Idealista Scraper API.
//
// This example asks for up to 100 rentals in Madrid from €5,000 a month.
//
// Run:  SCRAPEBADGER_API_KEY=your_key node examples/nodejs/search-all.mjs  (Node.js 18+)

const params = new URLSearchParams({
  location: '0-EU-ES-28-07-001-079',
  market: 'es',
  operation: 'rent',
  min_price: '5000',
  max_results: '100',
});

const response = await fetch(`https://scrapebadger.com/v1/idealista/search/all?${params}`, {
  headers: { 'X-API-Key': process.env.SCRAPEBADGER_API_KEY },
  signal: AbortSignal.timeout(180000),
});
if (!response.ok) {
  throw new Error(`HTTP ${response.status}: ${await response.text()}`);
}
console.log(JSON.stringify(await response.json(), null, 2));
