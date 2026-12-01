// Find the agency behind a phone number with the ScrapeBadger Idealista Scraper API.
//
// Run:  SCRAPEBADGER_API_KEY=your_key node examples/nodejs/agency-by-phone.mjs  (Node.js 18+)

const phone = '919386811';
const params = new URLSearchParams({
  market: 'es',
  include_listings: 'false',
});

const response = await fetch(`https://scrapebadger.com/v1/idealista/agency/by-phone/${encodeURIComponent(phone)}?${params}`, {
  headers: { 'X-API-Key': process.env.SCRAPEBADGER_API_KEY },
  signal: AbortSignal.timeout(120000),
});
if (!response.ok) {
  throw new Error(`HTTP ${response.status}: ${await response.text()}`);
}
console.log(JSON.stringify(await response.json(), null, 2));
