# Architecture Brief Builder

World-class static SaaS toolkit for ai-architect.com — a flagship architecture
brief builder plus 20+ genuinely functional design calculators, in-depth
guides, and a reference library.

- Custom domain: https://brief.ai-architect.com/
- GitHub repo: kingboss568/tool-architecture-brief-builder-aiarchitect
- Tool family: AI Architecture
- Pages: **52** (generated)
- AdSense: account meta + auto-ads script on every page, plus in-content ad units

## Structure

```
index.html              Home / dashboard landing
styles.css              Design system (responsive, illustrated, world-class UI)
app.js                  Tool engines: calculator, builder, schedule, checklist,
                        matrix, prompt, contrast, library, converter
saas.js                 Local save/export, settings, mobile nav
build.js                Static site generator — defines & emits every page
sitemap.xml             Auto-generated from build.js

/tool/                  Flagship Architecture Brief Builder
/tools/                 21 pages: index + 20 working calculators/builders
/guides/                12 pages: index + 11 in-depth guides
/library/ /checklists/  Searchable reference + readiness scoring tools
/workspace/ /templates/ /reports/ /integrations/ /settings/
/plans/ /faq/ /glossary/ /resources/ /about/ /contact/ /changelog/
/privacy/ /terms/
```

## Build

All HTML is generated. Edit content/data in `build.js`, then:

```bash
node build.js
```

This rewrites every `index.html` and regenerates `sitemap.xml`.

## Tools (real functionality, not filler)

Cost & quantities · Building geometry · Performance & compliance ·
Design & documentation. Each tool runs entirely in the browser with copy,
local save, and JSON/CSV export. Calculations use transparent,
industry-standard formulas (cost, area, concrete, paint, stairs, tiles,
parking, occupancy, R-value, daylight, ramp slope, unit conversion, decision
matrix, materials schedule, contrast, render prompts, room program, scope of
work, sustainability and code-compliance scoring).

## Notes

Illustrations are inline SVG (no binary assets) for performance and crisp
rendering. Outputs are planning aids only and never replace a qualified
professional or formal code review.
