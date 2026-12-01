"""Get an agency and its listings with the ScrapeBadger Idealista Scraper API.

Run:  SCRAPEBADGER_API_KEY=your_key python examples/python/agency.py
"""

import json
import os

import requests

API_KEY = os.environ["SCRAPEBADGER_API_KEY"]

short_name = "engel-volkers-madrid"

response = requests.get(
    f"https://scrapebadger.com/v1/idealista/agency/{short_name}",
    headers={"X-API-Key": API_KEY},
    params={
        "market": "es",
        "max_items": 10,
    },
    timeout=120,
)
response.raise_for_status()
print(json.dumps(response.json(), indent=2, ensure_ascii=False))
