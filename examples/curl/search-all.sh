#!/usr/bin/env bash
# Get every listing in an area with the ScrapeBadger Idealista Scraper API.
# This example asks for up to 100 rentals in Madrid from €5,000 a month.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/search-all.sh

curl -sS --max-time 180 -G "https://scrapebadger.com/v1/idealista/search/all" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY" \
  --data-urlencode 'location=0-EU-ES-28-07-001-079' \
  --data-urlencode 'market=es' \
  --data-urlencode 'operation=rent' \
  --data-urlencode 'min_price=5000' \
  --data-urlencode 'max_results=100'
