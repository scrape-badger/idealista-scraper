// Get property details with the ScrapeBadger Idealista Scraper API.
//
// Run:  SCRAPEBADGER_API_KEY=your_key node examples/nodejs/property.mjs  (Node.js 18+)

const propertyCode = '110413083';
const params = new URLSearchParams({
  market: 'es',
});

const response = await fetch(`https://scrapebadger.com/v1/idealista/properties/${encodeURIComponent(propertyCode)}?${params}`, {
  headers: { 'X-API-Key': process.env.SCRAPEBADGER_API_KEY },
  signal: AbortSignal.timeout(120000),
});
if (!response.ok) {
  throw new Error(`HTTP ${response.status}: ${await response.text()}`);
}
console.log(JSON.stringify(await response.json(), null, 2));
