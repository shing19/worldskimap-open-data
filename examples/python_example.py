"""Beginner resorts near Tokyo. Python 3.8 or later, no packages."""
import json
from urllib.parse import urlencode
from urllib.request import Request, urlopen

API = "https://worldskimap.com/api/v1"


def get(path, **params):
    request = Request(f"{API}{path}?{urlencode(params)}", headers={"User-Agent": "worldskimap-example"})
    with urlopen(request, timeout=20) as answer:
        return json.load(answer)


found = get("/resorts/search", near="Tokyo", radius_km=200, skill_level="beginner",
            min_longest_easy_run_km=2, sort="longest_easy_run", limit=5)
for resort in found["results"]:
    print(f"{resort['name']}: {resort['longest_easy_run_km']} km, {resort['distance_km']} km away")
    print(f"  {resort['urls']['map_3d']}")
