# Citation Standard

## Source metadata

Every source record includes:

- Stable lowercase hyphenated `id`.
- `title` and `publisher`.
- Absolute `url`.
- ISO-compatible `accessedAt` date.
- `sourceType`: `primary`, `secondary`, or `dataset`.
- Optional license/usage note.

Use the publisher's canonical source URL. Record licenses and retrieval/access dates accurately; do not invent missing information.

## Inline citations

Reference sources in body text in source-list order using a numbered Markdown link to the matching ID anchor:

```markdown
The cited source supports this statement [1](#source-central-bank-report).
```

The ID must match an item in the entry's `sources` array. The article template renders the source list in that order and creates the matching `source-<id>` anchor. Use a distinct stable ID for each source in an entry.

## Evidence and attribution

- Cite the source nearest to the claim it supports.
- Distinguish source-reported facts, calculations, analyst interpretation, and forecasts.
- Attribute datasets and derived calculations, including units, time periods, and transformations in the article.
- Disclose material research limitations and relevant source licensing.
- Do not publish an article with no source references; the schema rejects it.

The citation renderer is structural only: editors remain responsible for claim-level accuracy and correct attribution.
