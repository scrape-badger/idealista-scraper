#!/usr/bin/env bash
# Get property details with the ScrapeBadger Idealista Scraper API.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/property.sh

curl -sS --max-time 120 -G "https://scrapebadger.com/v1/idealista/properties/110413083" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY" \
  --data-urlencode 'market=es'
