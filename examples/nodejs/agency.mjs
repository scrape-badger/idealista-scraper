// Get an agency and its listings with the ScrapeBadger Idealista Scraper API.
//
// Run:  SCRAPEBADGER_API_KEY=your_key node examples/nodejs/agency.mjs  (Node.js 18+)

const shortName = 'engel-volkers-madrid';
const params = new URLSearchParams({
  market: 'es',
  max_items: '10',
});

const response = await fetch(`https://scrapebadger.com/v1/idealista/agency/${encodeURIComponent(shortName)}?${params}`, {
  headers: { 'X-API-Key': process.env.SCRAPEBADGER_API_KEY },
  signal: AbortSignal.timeout(120000),
});
if (!response.ok) {
  throw new Error(`HTTP ${response.status}: ${await response.text()}`);
}
console.log(JSON.stringify(await response.json(), null, 2));
