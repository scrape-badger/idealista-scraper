// Search rentals in Lisbon with the ScrapeBadger Idealista Scraper API.
//
// The same search on idealista.pt, for flats and houses to rent in the municipality of
// Lisbon.
//
// Run:  SCRAPEBADGER_API_KEY=your_key node examples/nodejs/search-rent.mjs  (Node.js 18+)

const params = new URLSearchParams({
  location: '0-EU-PT-11-06',
  market: 'pt',
  operation: 'rent',
  max_items: '20',
});

const response = await fetch(`https://scrapebadger.com/v1/idealista/search?${params}`, {
  headers: { 'X-API-Key': process.env.SCRAPEBADGER_API_KEY },
  signal: AbortSignal.timeout(120000),
});
if (!response.ok) {
  throw new Error(`HTTP ${response.status}: ${await response.text()}`);
}
console.log(JSON.stringify(await response.json(), null, 2));
