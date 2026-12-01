#!/usr/bin/env bash
# Find the agency behind a phone number with the ScrapeBadger Idealista Scraper API.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/agency-by-phone.sh

curl -sS --max-time 120 -G "https://scrapebadger.com/v1/idealista/agency/by-phone/919386811" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY" \
  --data-urlencode 'market=es' \
  --data-urlencode 'include_listings=false'
