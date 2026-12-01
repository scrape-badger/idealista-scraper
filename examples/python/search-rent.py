"""Search rentals in Lisbon with the ScrapeBadger Idealista Scraper API.

The same search on idealista.pt, for flats and houses to rent in the municipality of
Lisbon.

Run:  SCRAPEBADGER_API_KEY=your_key python examples/python/search-rent.py
"""

import json
import os

import requests

API_KEY = os.environ["SCRAPEBADGER_API_KEY"]

response = requests.get(
    "https://scrapebadger.com/v1/idealista/search",
    headers={"X-API-Key": API_KEY},
    params={
        "location": "0-EU-PT-11-06",
        "market": "pt",
        "operation": "rent",
        "max_items": 20,
    },
    timeout=120,
)
response.raise_for_status()
print(json.dumps(response.json(), indent=2, ensure_ascii=False))
