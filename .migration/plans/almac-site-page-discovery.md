# Almac Group Homepage Migration Plan

## Overview

**Source Page:** https://www.almacgroup.com/  
**Target:** AEM Edge Delivery Services  
**Template Type:** Homepage  
**Platform:** WordPress with Yoast SEO → AEM EDS

---

## Source Page Analysis

### Page Sections (from site inspection)

| # | Section | Description |
|---|---------|-------------|
| 1 | Header / Navigation | Logo, primary nav (7 service units with mega-menu dropdowns), secondary nav (About, Careers, Knowledge, Contact, Client Login), region selector (GB/JP/KR/US) |
| 2 | Hero Carousel | Rotating banner with 5+ slides — headlines, supporting text, CTA buttons, background imagery |
| 3 | Key Metrics Strip | Statistics: 7800+ employees, ~50% approved NMEs, 55+ years, Top 25 BioPharma, 18 facilities |
| 4 | Company Overview | "We will be exceptional, always" — tagline + supporting copy |
| 5 | Business Unit Cards | 4 cards highlighting Discovery, Diagnostics, Pharma Development & Manufacturing, Galen |
| 6 | News Feed | ~14 recent news items with dates, titles, excerpts |
| 7 | Events Listing | Upcoming conferences/events with dates and locations |
| 8 | Newsletter Signup CTA | "Stay up-to-date" email signup call-to-action |
| 9 | Footer | 5 columns: Quick Links, Contact (regional), Social Media, Legal, Cookie notice |

---

## Migration Strategy

### Phase 1: Site Analysis & Block Mapping
- Analyze the homepage DOM structure in detail
- Identify which EDS blocks map to each section
- Create page template definition in `page-templates.json`

### Phase 2: Import Infrastructure
- Generate block parsers for each identified block variant
- Generate page transformers (cleanup + sections)
- Create the import script combining parsers + transformers

### Phase 3: Content Import
- Run the import script against the homepage URL
- Generate the content HTML file in `/workspace/content/`
- Verify the imported content renders correctly

### Phase 4: Design & Styling
- Extract design tokens (colors, fonts, spacing) from the original
- Apply global styles and block-specific CSS
- Visual comparison and refinement

---

## Expected Block Mapping (Preliminary)

| Source Section | Likely EDS Block | Notes |
|---------------|-----------------|-------|
| Hero Carousel | `carousel` or `hero` | Multi-slide with CTA buttons |
| Key Metrics | `stats` or `columns` | Animated counters |
| Company Overview | Default content | Heading + paragraph |
| Business Unit Cards | `cards` | 4-up card grid with icons/images |
| News Feed | `cards` or `news-list` | Date + title + excerpt cards |
| Events | `cards` or `events` | Date + title + location |
| Newsletter CTA | `form` or `cta` | Email signup |
| Header | `header` (auto-block) | Navigation handled separately |
| Footer | `footer` (auto-block) | Multi-column footer |

---

## Checklist

- [ ] Run detailed page analysis on homepage (DOM inspection, screenshots, cleaned HTML)
- [ ] Map homepage sections to EDS blocks using block catalog
- [ ] Create page template in `page-templates.json`
- [ ] Generate block parsers for each homepage block variant
- [ ] Generate page transformers (cleanup.js + sections.js)
- [ ] Bundle import script
- [ ] Execute content import for homepage
- [ ] Verify imported content renders in local dev server
- [ ] Migrate navigation structure (header/nav)
- [ ] Migrate footer structure
- [ ] Extract and apply site design (colors, fonts, spacing)
- [ ] Apply block-specific CSS styling
- [ ] Visual comparison against original and iterate fixes

---

## Dependencies

- Local AEM dev server running at localhost:3000
- Block catalog available via EDS tools
- Import infrastructure tooling ready

---

*To begin execution, switch to Execute mode.*
