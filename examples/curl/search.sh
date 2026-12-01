#!/usr/bin/env bash
# Search listings with the ScrapeBadger Idealista Scraper API.
# `location` is an Idealista location code; get it from the suggest endpoint below. This
# one is the city of Madrid.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/search.sh

curl -sS --max-time 120 -G "https://scrapebadger.com/v1/idealista/search" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY" \
  --data-urlencode 'location=0-EU-ES-28-07-001-079' \
  --data-urlencode 'market=es' \
  --data-urlencode 'operation=sale'
