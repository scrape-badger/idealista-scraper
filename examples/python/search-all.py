"""Get every listing in an area with the ScrapeBadger Idealista Scraper API.

This example asks for up to 100 rentals in Madrid from €5,000 a month.

Run:  SCRAPEBADGER_API_KEY=your_key python examples/python/search-all.py
"""

import json
import os

import requests

API_KEY = os.environ["SCRAPEBADGER_API_KEY"]

response = requests.get(
    "https://scrapebadger.com/v1/idealista/search/all",
    headers={"X-API-Key": API_KEY},
    params={
        "location": "0-EU-ES-28-07-001-079",
        "market": "es",
        "operation": "rent",
        "min_price": 5000,
        "max_results": 100,
    },
    timeout=180,
)
response.raise_for_status()
print(json.dumps(response.json(), indent=2, ensure_ascii=False))
