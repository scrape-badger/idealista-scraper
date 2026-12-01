"""Find the agency behind a phone number with the ScrapeBadger Idealista Scraper API.

Run:  SCRAPEBADGER_API_KEY=your_key python examples/python/agency-by-phone.py
"""

import json
import os

import requests

API_KEY = os.environ["SCRAPEBADGER_API_KEY"]

phone = "919386811"

response = requests.get(
    f"https://scrapebadger.com/v1/idealista/agency/by-phone/{phone}",
    headers={"X-API-Key": API_KEY},
    params={
        "market": "es",
        "include_listings": False,
    },
    timeout=120,
)
response.raise_for_status()
print(json.dumps(response.json(), indent=2, ensure_ascii=False))
