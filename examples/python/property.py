"""Get property details with the ScrapeBadger Idealista Scraper API.

Run:  SCRAPEBADGER_API_KEY=your_key python examples/python/property.py
"""

import json
import os

import requests

API_KEY = os.environ["SCRAPEBADGER_API_KEY"]

property_code = "110413083"

response = requests.get(
    f"https://scrapebadger.com/v1/idealista/properties/{property_code}",
    headers={"X-API-Key": API_KEY},
    params={
        "market": "es",
    },
    timeout=120,
)
response.raise_for_status()
print(json.dumps(response.json(), indent=2, ensure_ascii=False))
