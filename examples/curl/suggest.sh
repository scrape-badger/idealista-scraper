#!/usr/bin/env bash
# Resolve a place to a location code with the ScrapeBadger Idealista Scraper API.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/suggest.sh

curl -sS --max-time 120 -G "https://scrapebadger.com/v1/idealista/suggest" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY" \
  --data-urlencode 'query=madrid' \
  --data-urlencode 'market=es'
