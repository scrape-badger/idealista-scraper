#!/usr/bin/env bash
# Get an agency and its listings with the ScrapeBadger Idealista Scraper API.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/agency.sh

curl -sS --max-time 120 -G "https://scrapebadger.com/v1/idealista/agency/engel-volkers-madrid" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY" \
  --data-urlencode 'market=es' \
  --data-urlencode 'max_items=10'
