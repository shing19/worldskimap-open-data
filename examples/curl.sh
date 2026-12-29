#!/bin/sh
# Beginner resorts within 200 km of Tokyo, longest easy run first
curl -s 'https://worldskimap.com/api/v1/resorts/search?near=Tokyo&radius_km=200&skill_level=beginner&min_longest_easy_run_km=2&sort=longest_easy_run&limit=5'
