# Editorial Image and Graph Inventory

All media candidates are kept in `docs/phase-b/`, outside the site's public asset directory. They are not linked from article frontmatter or a public page, and the graphs are original editorial illustrations. Do not copy them to `public/` until the related article and asset are separately authorized for release.

## Photographic candidates

| File | Source / rights | Treatment and status | Proposed alt text / caption |
| --- | --- | --- | --- |
| `assets/india-market-neutral.webp` | [Village vegetables market](https://commons.wikimedia.org/wiki/File:Village_vegetables_market.jpg), creator RonRubs, CC0 1.0. | 1440px-wide derivative; converted to WebP quality 82; no compositing. Illustrative only, not evidence for Indian CPI. | Alt: “Produce displayed at a market.” Caption: “Illustrative market scene; not a representation of the CPI basket or a measured price series.” |
| `assets/suez-transit.webp` | [CMA CGM Puget in Suez Canal](https://commons.wikimedia.org/wiki/File:CMA_CGM_Puget_(ship,_2002)_001.jpg), Vyacheslav Argenberg, CC BY 2.0. | 1440px-wide WebP derivative; no compositing. Photograph dates to 2007. | Alt: “Container vessel transiting the Suez Canal.” Caption: “Illustrative 2007 photograph; not documentary evidence of the 2024–25 rerouting episode.” |
| `assets/rare-earth-processing.webp` | [Mountain Pass rare earth mine and processing facility](https://commons.wikimedia.org/wiki/File:Mountain_Pass_Rare_Earth_Mine_%26_Processing_Facility.jpg), Tmy350, CC BY-SA 4.0. | 1440px-wide WebP derivative; no compositing. US facility image, not evidence of IEA global shares or a leading supplier. | Alt: “Rare-earth mining and processing facility at Mountain Pass, California.” Caption: “Illustrative US facility; does not represent global production shares.” |
| `assets/semiconductor-cleanroom.webp` | [Clean room](https://commons.wikimedia.org/wiki/File:Clean_room.jpg), Aileen Devlin / NASA Glenn, public domain in the United States; original [NASA image GRC-1998-C-01261](https://images.nasa.gov/details/GRC-1998-C-01261). | 1440px-wide WebP derivative; historic image, no compositing. | Alt: “Technician working in a semiconductor cleanroom.” Caption: “Illustrative historic cleanroom image; not a current Indian facility or evidence of current output.” |

At release, place the appropriate creator, source link, license, change notice (“resized and converted to WebP”), and non-endorsement statement in a visible caption or credits record. Confirm source-page terms and image match again before publication. No claims about the pictured geography, article period, company or observation should be derived from these images.

## Original graph candidates

Four accessible SVG source files are in `graphs/`. SVGs contain labels, source/date and non-live-data notes. They use only observations in the register; no interpolation, inferred geopolitical activity, risk color scale or fabricated observation is added.

| Graph | Input and visual encoding | Limitation / release note |
| --- | --- | --- |
| `graphs/india-cpi-annual-2020-2025.svg` | World Bank annual India CPI inflation values for 2020–25; line and y-axis labeled in %; dates are six annual observations. | Annual rates, not monthly CPI; 35.8% compound illustration is not plotted as an official price index. Credit World Bank WDI, CC BY 4.0, retrieved 2026-12-11. |
| `graphs/red-sea-unctad-2024-indicators.svg` | Horizontal bars on a common zero baseline, separately labeled as Suez −70%, Gulf of Aden −76%, Cape arrivals +89%, vessel tonne-miles +3%, container ship demand +12%; reported comparisons are marked as the report's mid-2024 period. | Indicators have different denominators and comparison definitions; separate labels and a methodological note prevent interpreting these as one series. UNCTAD 2024 facts; no 2026 status. |
| `graphs/critical-minerals-top-supplier-2020-2025.svg` | IEA-reported average top refined-supplier share, 68% (2020) and 70% (2025), y-axis percent. | Two dated values only; top-one metric from 2026 overview, not the 2025 top-three metric. IEA attribution and non-endorsement required. |
| `graphs/semicon-project-status-oct-2026.svg` | A 12-unit graphic with five highlighted units to represent the government-reported count of projects commencing commercial production. | Units are a count of approved projects, not production volumes. The other seven are “not counted as commenced in this reported tally”; do not label them inactive. PIB status is not audited. |

These graph candidates are not embedded in public articles in this PR. Their source notes and alt descriptions travel with each SVG. Any editorial revision to source observations requires regenerating and rechecking the graph before release.
