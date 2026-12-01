"""Search listings with the ScrapeBadger Idealista Scraper API.

`location` is an Idealista location code; get it from the suggest endpoint below. This
one is the city of Madrid.

Run:  SCRAPEBADGER_API_KEY=your_key python examples/python/search.py
"""

import json
import os

import requests

API_KEY = os.environ["SCRAPEBADGER_API_KEY"]

response = requests.get(
    "https://scrapebadger.com/v1/idealista/search",
    headers={"X-API-Key": API_KEY},
    params={
        "location": "0-EU-ES-28-07-001-079",
        "market": "es",
        "operation": "sale",
    },
    timeout=120,
)
response.raise_for_status()
print(json.dumps(response.json(), indent=2, ensure_ascii=False))
