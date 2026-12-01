#!/usr/bin/env bash
# Search rentals in Lisbon with the ScrapeBadger Idealista Scraper API.
# The same search on idealista.pt, for flats and houses to rent in the municipality of
# Lisbon.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/search-rent.sh

curl -sS --max-time 120 -G "https://scrapebadger.com/v1/idealista/search" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY" \
  --data-urlencode 'location=0-EU-PT-11-06' \
  --data-urlencode 'market=pt' \
  --data-urlencode 'operation=rent' \
  --data-urlencode 'max_items=20'
