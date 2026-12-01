#!/usr/bin/env bash
# List markets with the ScrapeBadger Idealista Scraper API.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/markets.sh

curl -sS --max-time 120 -G "https://scrapebadger.com/v1/idealista/markets" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY"
