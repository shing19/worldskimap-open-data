# WorldSkiMap Open Data

**5,783 ski resorts worldwide as an open dataset, a free query API without a key, an Agent Skill and an MCP server.**

[![Data: ODbL 1.0](https://img.shields.io/badge/data-ODbL_1.0-1f6feb)](DATA-LICENSE.md) [![Code: MIT](https://img.shields.io/badge/code-MIT-2da44e)](LICENSE) [![OpenAPI 3.1](https://img.shields.io/badge/OpenAPI-3.1-6e40c9)](openapi/openapi.json) [![Glama MCP server](https://glama.ai/mcp/servers/shing19/worldskimap-open-data/badges/score.svg)](https://glama.ai/mcp/servers/shing19/worldskimap-open-data) [![skills.sh](https://skills.sh/b/shing19/worldskimap-open-data)](https://skills.sh/shing19/worldskimap-open-data) [![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25822563.svg)](https://doi.org/10.5281/zenodo.25822563)

[Documentation and live query box](https://worldskimap.com/open-data) · [Download the data](https://github.com/shing19/worldskimap-open-data/releases/latest) · [简体中文](#简体中文) · [日本語](#日本語)

## Try it

Which resorts within 200 km of Tokyo suit beginners and have an easy run of 2 km or more?

```bash
curl 'https://worldskimap.com/api/v1/resorts/search?near=Tokyo&radius_km=200&skill_level=beginner&min_longest_easy_run_km=2&sort=longest_easy_run&limit=5'
```

| Resort | Longest easy run | Straight line from Tokyo |
| --- | ---: | ---: |
| [Ontake Ski Area](https://worldskimap.com/#resort=%E5%BE%A1%E5%B6%BD%E3%82%B9%E3%82%AD%E3%83%BC%E5%A0%B4-ontake-ski-area) | 4.59 km | 197 km |
| [Myoko Suginohara Ski Resort](https://worldskimap.com/#resort=%E5%A6%99%E9%AB%98%E6%9D%89%E3%83%8E%E5%8E%9F%E3%82%B9%E3%82%AD%E3%83%BC%E5%A0%B4-myoko-suginohara-ski-resort) | 4.16 km | 191 km |
| [Shirakaba Kogen Kokusai Ski](https://worldskimap.com/#resort=%E7%99%BD%E6%A8%BA%E9%AB%98%E5%8E%9F%E5%9B%BD%E9%9A%9B%E3%82%B9%E3%82%AD%E3%83%BC%E5%A0%B4-shirakaba-kogen-kokusai-ski-%E3%81%97) | 3.53 km | 136 km |
| [Kagura Area](https://worldskimap.com/#resort=%E3%81%8B%E3%81%90%E3%82%89%E3%82%A8%E3%83%AA%E3%82%A2-kagura-area) | 3.45 km | 157 km |
| [Shiga Kogen Yokoteyama Ski Area](https://worldskimap.com/#resort=%E5%BF%97%E8%B3%80%E9%AB%98%E5%8E%9F-%E6%A8%AA%E6%89%8B%E5%B1%B1%E3%82%B9%E3%82%AD%E3%83%BC%E5%A0%B4-shiga-kogen-yokoteyama-ski) | 3.33 km | 152 km |

(Data of 2026-12-28.)

## What you can ask

| Request | Answer |
| --- | --- |
| `GET /api/v1/resorts/search` | Resorts by place, runs, snow, pass and price |
| `GET /api/v1/resorts/{slug}` | Everything on one resort |
| `GET /api/v1/places/search` | Towns and regions with the same name, told apart |
| `GET /api/v1/resorts/compare` | 2 to 4 resorts side by side |
| `GET /api/v1/tools/pass-calculator` | A trip on each season pass and with day tickets |

`near` takes a town in any of 19 languages: `Tokyo`, `東京`, `Genf`, `Geneva, Switzerland`. All parameters are in [`openapi/openapi.json`](openapi/openapi.json).

60 requests a minute for each IP address, 20 at once. CORS is open.

## Use it with AI

**Agent Skill** for Claude Code, Codex and other agents that read skills:

```bash
npx skills add shing19/worldskimap-open-data
```

Then ask: *Find a beginner resort near Tokyo with a long easy run.*

**MCP** for Claude Desktop, Cursor and other clients:

```json
{
  "mcpServers": {
    "worldskimap": {
      "command": "npx",
      "args": ["-y", "github:shing19/worldskimap-open-data"]
    }
  }
}
```

Browse tools and test online via the [Glama MCP server listing](https://glama.ai/mcp/servers/shing19/worldskimap-open-data) or [MCP Inspector](https://glama.ai/mcp/inspector). Hosted read-only Streamable HTTP endpoint: `https://worldskimap.com/mcp`.

The skill and the MCP server are listed on [Glama](https://glama.ai/mcp/servers/shing19/worldskimap-open-data), [ClawHub](https://clawhub.ai/shing19/skills/worldskimap), [SkillsMP](https://skillsmp.com/creators/shing19/worldskimap-open-data/skills-worldskimap), [skills.sh](https://skills.sh/shing19/worldskimap-open-data).

**ChatGPT**: create a GPT, open Actions, import `https://worldskimap.com/api/v1/openapi.json`, and set authentication to None.

Scripts for [curl](examples/curl.sh), [Python](examples/python_example.py) and [TypeScript](examples/typescript_example.ts) are in [`examples/`](examples).

## What is in the data

`null` means we have no data. It never means zero.

| Data | Resorts | Source |
| --- | ---: | --- |
| Name, place, coordinates | 5,783 | OpenStreetMap, OpenSkiData |
| Runs | 5,173 | OpenStreetMap, snapshot of 2026-12-16 |
| Runs by grade | 4,542 | OpenStreetMap |
| Lifts | 5,189 | OpenStreetMap |
| Total length of pistes | 4,885 | OpenStreetMap |
| Vertical drop | 4,255 | OpenSkiData, terrain model |
| Longest run | 4,854 | Computed from OpenStreetMap |
| Longest easy run | 4,088 | Computed from OpenStreetMap |
| Known night skiing, snow park | 1,227, 702 | OpenStreetMap, official pages |
| Season passes | 510 on Epic, Ikon, Indy or Mountain Collective | Official pages, megapass.info |
| Snow and temperature forecast | 5,783 | NOAA GFS, 0.25° grid |
| Daily forecast | up to 1,420 | MET Norway |
| Average snowfall by month | 1,420 | ERA5, 2002 to 2021 |
| Day ticket price | 26 | Checked by hand |
| Season dates, transfers | 27 | Checked by hand |

What the figures do not say:

- **Longest run** is the longest continuous run of one name in OpenStreetMap. Resorts often advertise a descent over several runs, which is longer.
- **Runs** are counted from the map, pieces of one name once. Resorts count differently.
- **The forecast** is a model on a coarse grid, and its scale ends at 150 cm. It is not a snow report and does not say whether lifts run.
- **Distance** is a straight line.

## The files

Each [release](https://github.com/shing19/worldskimap-open-data/releases) has the same table twice, 5,783 rows and 22 columns:

- `worldskimap-resorts-summary.csv` (UTF-8, empty cell: no data)
- `worldskimap-resorts-summary.json` (with a note on every column)

The same dataset is on [Hugging Face](https://huggingface.co/datasets/shing1903/worldskimap-open-data), [Kaggle](https://www.kaggle.com/datasets/shing19/global-ski-resorts-open-dataset-5783-resorts) and, with a DOI, on [Zenodo](https://doi.org/10.5281/zenodo.25822562).

```python
import pandas as pd
resorts = pd.read_csv("worldskimap-resorts-summary.csv")
resorts[resorts.country_code == "JP"].nlargest(10, "longest_easy_run_km")[["name", "longest_easy_run_km"]]
```

<details><summary>Columns</summary>

| Column | Meaning |
| --- | --- |
| `slug` | Key of the resort in every address and answer. |
| `name` | Name in Latin script. |
| `country_code` | ISO 3166-1 alpha-2. |
| `country` | Country name in English. |
| `region` | State, province or region. |
| `lat` | Latitude, WGS 84. |
| `lon` | Longitude, WGS 84. |
| `base_elevation_m` | Lowest point, metres above sea level. |
| `summit_elevation_m` | Highest point, metres above sea level. |
| `vertical_drop_m` | Summit minus base, metres. |
| `lifts` | Lifts mapped in OpenStreetMap. |
| `runs` | Operating downhill runs mapped in OpenStreetMap; pieces of one name count once. |
| `pistes_km` | Total length of pistes, kilometres. |
| `easy_runs` | Novice and easy runs. |
| `easy_pct` | Novice and easy runs in percent of the runs with a known grade. |
| `longest_run_km` | Longest continuous run of one name in OpenStreetMap, kilometres. Not a figure of the resort. |
| `longest_easy_run_km` | The same for novice and easy runs. |
| `passes` | Season passes that include the resort, separated by \|: epic, ikon, indy, mountain_collective. Empty: on none of the four. |
| `adult_day_ticket_usd` | Checked price of an adult day ticket, US dollars. Known for flagship resorts only. |
| `tier` | flagship: one of the 27 resorts with checked prices, seasons and transfers. standard: all others. |
| `has_3d_game` | Whether its runs can be skied in 3D on worldskimap.com. |
| `worldskimap_url` | Page of the resort. |

</details>

## Licence

- **Code, OpenAPI description, skill, MCP server and documentation:** [MIT](LICENSE)
- **Data:** [Open Database License 1.0](DATA-LICENSE.md). Name the source; databases made from it stay under the same licence.

The text to show and all sources are in [`ATTRIBUTION.md`](ATTRIBUTION.md).

To cite it:

```bibtex
@dataset{worldskimap_open_data_2026,
  author    = {{WorldSkiMap}},
  title     = {{WorldSkiMap Open Global Ski Resort Dataset}},
  year      = {2026},
  version   = {2026.12},
  publisher = {WorldSkiMap},
  doi       = {10.5281/zenodo.25822563},
  url       = {https://worldskimap.com/open-data},
  note      = {DOI for all versions: 10.5281/zenodo.25822562}
}
```

## Something wrong?

[Report it](https://github.com/shing19/worldskimap-open-data/issues/new?template=data-correction.md) with a source. Runs and lifts are quickest to correct in OpenStreetMap itself; the next snapshot brings them here.

## 简体中文

全球 5,783 座雪场的开放数据集和免费查询接口，不需要密钥。可以按城市距离、雪道难度、最长初级道、未来 7 天降雪、历史月降雪和通票查雪场，也能比较雪场、算通票是否划算。

东京 200 公里内，适合新手、最长初级道不少于 2 公里的雪场：

```bash
curl 'https://worldskimap.com/api/v1/resorts/search?near=东京&radius_km=200&skill_level=beginner&min_longest_easy_run_km=2&sort=longest_easy_run&limit=5&lang=zh-cn'
```

- 给 AI 用：`npx skills add shing19/worldskimap-open-data`
- `null` 表示没有数据，不表示 0。
- 最长雪道指 OpenStreetMap 里最长的一条连续同名雪道，不是雪场公布的最长滑行距离。
- 代码用 MIT 许可；数据用 ODbL 1.0，使用时请署名，衍生数据库须沿用同一许可。

## 日本語

世界 5,783 か所のスキー場のオープンデータと、キー不要の無料 API です。都市からの距離、コースの難易度、最長の初級コース、7 日間の降雪予報、月別の平均降雪量、シーズンパスで検索でき、スキー場の比較やパスと 1 日券の費用比較もできます。

東京から 200 km 以内で、2 km 以上の初級コースがある初心者向けのスキー場：

```bash
curl 'https://worldskimap.com/api/v1/resorts/search?near=東京&radius_km=200&skill_level=beginner&min_longest_easy_run_km=2&sort=longest_easy_run&limit=5&lang=ja'
```

- AI エージェント用スキル：`npx skills add shing19/worldskimap-open-data`
- `null` は「データなし」です。0 ではありません。
- 最長コースは、OpenStreetMap 上で同じ名前が続く最長の 1 本です。スキー場が公表する最長滑走距離とは異なります。
- コードは MIT、データは ODbL 1.0 です。出典を表示し、派生データベースは同じライセンスで公開してください。
