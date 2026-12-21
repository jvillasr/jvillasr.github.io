# CHANGELOG.md

All notable changes to this website will be documented here.

Format inspired by "Keep a Changelog".
This project does not need strict SemVer; entries are grouped by release date.

## Unreleased
### Added
- Centred homepage introduction over an 18-second massive binary animation. Added muted looping, a portrait layout and a static image for reduced motion and data saving (2026-12-21).
- Student supervision section in Resume with projects, dates, and current PhD institutions for Farah Wallauer, Henry Willems, and Ludovica Carbone, maintained in `_data/supervision.yml` (2026-10-16). Uses compact responsive rows with larger text: 16px projects, 18px current institutions, 14px dates and countries, and 20.8px names. Verified with `bundle exec jekyll build --future` and browser checks at 1440, 768, 640, 390, and 320 pixels, including keyboard focus and publication-tab behaviour.
- `notes/blog-ideas.md` (repo-only; excluded from site build)
- New blog post: `The Universe's Power Couples: Why Massive Binary Stars Run the Show`
- Resume publications dashboard with filters, metrics, and ADS plots
- ADS metrics dataset for resume publications (`_data/ads_metrics.yml`)
- Dedicated About stylesheet (`_sass/_about.scss`) extracted from inline styles
- CLAUDE.md symlink to AGENTS.md for agent instruction synchronisation

### Changed
- Publications dataset and metrics refreshed from ADS on 2026-12-21 (`_data/papers_all.yml`, `_data/ads_metrics.yml`)
- Publications dataset and metrics refreshed from ADS on 2026-12-14 (`_data/papers_all.yml`, `_data/ads_metrics.yml`)
- Publications dataset and metrics refreshed from ADS on 2026-12-07 (`_data/papers_all.yml`, `_data/ads_metrics.yml`)
- Publications dataset and metrics refreshed from ADS on 2026-11-30 (`_data/papers_all.yml`, `_data/ads_metrics.yml`)
- Publications dataset and metrics refreshed from ADS on 2026-11-23 (`_data/papers_all.yml`, `_data/ads_metrics.yml`)
- Publications dataset and metrics refreshed from ADS on 2026-11-16 (`_data/papers_all.yml`, `_data/ads_metrics.yml`)
- Update CommonMarker to 0.23.12 and run the Jekyll CI build on Ubuntu 26.04 (2026-11-10).
- Pin the Jekyll CI runner to Ubuntu 24.04 to restore the locked Ruby dependencies build (2026-11-10).
- Publications dataset and metrics refreshed from ADS on 2026-11-10 (`_data/papers_all.yml`, `_data/ads_metrics.yml`)
- Publications dataset and metrics refreshed from ADS on 2026-10-26 (`_data/papers_all.yml`, `_data/ads_metrics.yml`)
- Resume publication tab renamed to "Featured" and expanded to include first-, second-, and third-author papers (2026-10-14). Verified with `bundle exec jekyll build --future` and browser checks at desktop and mobile widths.
- Publications dataset and metrics refreshed from ADS on 2026-10-12 (`_data/papers_all.yml`, `_data/ads_metrics.yml`)
- Publications dataset and metrics refreshed from ADS on 2026-10-05 (`_data/papers_all.yml`, `_data/ads_metrics.yml`)
- Publications dataset and metrics refreshed from ADS on 2026-09-28 (`_data/papers_all.yml`, `_data/ads_metrics.yml`)
- Homepage hero name now scales on mobile and stays on one line.
- Project guidelines now require pulling the target branch once per session before editing and preserving existing local changes.
- Publications dataset and metrics refreshed from ADS on 2026-09-14 (`_data/papers_all.yml`, `_data/ads_metrics.yml`)
- Publications dataset and metrics refreshed from ADS on 2026-09-07 (`_data/papers_all.yml`, `_data/ads_metrics.yml`)
- Publications dataset and metrics refreshed from ADS on 2026-08-31 (`_data/papers_all.yml`, `_data/ads_metrics.yml`)
- Publications dataset and metrics refreshed from ADS on 2026-08-03 (`_data/papers_all.yml`, `_data/ads_metrics.yml`)
- Weekly ADS sync now fetches and aligns with the current remote branch before generating a refresh
- Publications dataset and metrics refreshed from ADS on 2026-06-29 (`_data/papers_all.yml`, `_data/ads_metrics.yml`)
- Publications dataset and metrics refreshed from ADS on 2026-06-15 (`_data/papers_all.yml`, `_data/ads_metrics.yml`)
- Publications dataset and metrics refreshed from ADS on 2026-06-01 (`_data/papers_all.yml`, `_data/ads_metrics.yml`)
- Publications dataset and metrics refreshed from ADS on 2026-04-07 (`_data/papers_all.yml`, `_data/ads_metrics.yml`)
- ADS sync workflow now resolves the default branch when the automation runs from a detached worktree and pushes with an explicit refspec
- Website profile picture now uses the approved face edit; the original portrait is preserved as `assets/images/profilepic.png`.
- ADS sync wrapper now refreshes metrics, verifies the ADS snapshot date/year, updates the changelog, builds the site, and pushes in one scripted workflow
- Publications dataset and metrics refreshed from ADS on 2026-03-31 (`_data/papers_all.yml`, `_data/ads_metrics.yml`)
- Resume publication metric deltas now use `2026` as the selected comparison year in `_data/ads_metrics.yml`
- About section redesigned into a cleaner editorial two-column layout with portrait, short biography, and research-question panels
- About copy rewritten around Jaime's scientific trajectory, current research focus, and binary-star motivation
- About tagline updated to `Uncovering the lives of massive binary stars`
- About actions simplified to Resume, Research, and Contact
- README rewritten for this site and leftover WhatATheme config references removed
- SDSS-V project page now highlights punchier published results from Zari et al. (2025)
- Roadmap updated: dedicated publications page dropped; BLOeM project polish added as a future task
- Site now supports Google Search Console verification via a config-driven meta tag
- Google Search Console verification token added to the live site config
- SEO baseline improved: duplicate titles removed, internal repo pages excluded from the public build, structured data added, and footer links corrected
- Universal Analytics removed; site is now ready for a GA4 measurement ID
- GA4 measurement ID added to the live site config
- Site title now matches the full name used elsewhere (`Jaime I. Villaseñor`) in the homepage hero and navbar
- Publications dataset and metrics refreshed from ADS on 2026-03-12 (`_data/papers_all.yml`, `_data/ads_metrics.yml`)
- Research section now uses a full-height hero wrapper and the same pale background tone as About for a more consistent home-page rhythm
- Homepage hero tagline and CTA (`site.description`, hero button points to Research)
- Navbar links use relative `/#section` anchors; improved mobile menu close behavior
- Publications dataset refreshed from ADS (`_data/papers_all.yml`)
- Publications UI: show title first; improved title hover/focus styling
- Publications badges: stronger hover/focus affordance (ADS/arXiv/DOI/Cited)
- Publications data: strip ADS HTML from titles; include page ranges when present
- Publications resume panel: add Latest/Most cited/First-author filters and sparkline plots
- ADS sync script now exports metrics/plots (`scripts/update_ads_pubs.py --metrics`)
- ADS sync script now defaults to the standard YAML paths and library name (no need to pass file names)
- ADS sync script now supports a manual delta year for metrics (stored in `_data/ads_metrics.yml`)
- Resume publications layout: metrics title + filters below publications heading + plots in 2x2 grid
- Resume publications list: stronger title/author hierarchy and lighter author/journal styling
- Resume publication metrics now append the year to each delta value
- Resume publication plots now use an explicit SVG height so lines render consistently
- Resume publication plots now include padding so baseline lines stay visible
- Resume publication plot point lists now use comma separators to survive HTML compression
- Resume publication plots now include axes, yearly ticks, and markers
- Resume publication index chart now scales read10 by 10 for balance
- Resume publication plots now rotate year labels and show hover tooltips per marker
- Resume publication plots now tighten the left axis spacing, boost marker hover size, and recolor index lines
- Resume publication plot tooltips now render as inline labels on hover
- Resume publication plot tooltips now use styled pill labels and index legend colors match line colors
- Index plot hover labels now use the "label: value" format
- Resume publication plots now place y-axis ticks/labels inside to reduce left gutter
- Resume publication plots now pull the y-axis closer to the left edge
- Resume publication plot cards now reduce left padding to minimize extra whitespace
- Resume publication plots now align viewbox and aspect ratio to remove extra horizontal padding
- Resume publication plots now place y-axis labels outside and bring x-labels closer
- Resume publication plots now allocate more left margin for y-axis labels and tighten x-label spacing
- Resume publication plots now anchor y-axis labels to the left of the axis
- Resume publication plots now reserve extra space for larger y-axis labels
- Resume publication plots now abbreviate large y-axis labels with k-suffixes
- Resume publication plot ticks now round to multiples of 10 (midpoints align on 5s)
- Resume publication indices plot now rounds its y-axis ceiling to the next multiple of 5 for a tighter scale
- Resume publication section subtitles now use a larger font size
- Resume publications ADS button now matches the black filter styling
- Resume publications ADS button now keeps the full pill border
- Resume publications section now uses a top-level "Publications" heading with a list subtitle and ADS button
- Homepage hero background now uses a local, smaller image (`heroimage: /assets/images/30dor.jpeg`)
- Images resized and lazy-loaded in About/footer for faster loads
- Project pages: added “Key results (so far)” where missing
- Roadmap reprioritised to reflect current site state
- Sample theme posts are kept locally but removed from the published blog
- Blog post layout: constrain header width for readability
- Blog post layout: single-column hero + left-aligned metadata

### Fixed
- GitHub Actions now installs the locked Ruby bundle instead of relying on the incompatible `jekyll/builder:latest` image
- Weekly ADS automation no longer creates unpublishable commits from a stale detached worktree
- Navbar scroll-spy now highlights About and Research when scrolling (selector changed from `.hero[id]` to `section[id]`)
- Jekyll Sass build failure caused by non-ASCII characters in SCSS
- Stray closing `</a>` in hero section markup
- Contact/footer icon sizing and alignment (switch key icons to inline SVG so they render without Font Awesome)
- Missing About illustrations (`research`/`how`) replaced with lightweight SVGs
- Blog listing and search links now use relative URLs (local preview stays on localhost)
- Cache-bust `assets/css/style.css` per build revision to avoid stale CSS on GitHub Pages
- Footer Contact link now points to the homepage `#contact` section
- Resume publication metrics totals updated and plots rendered correctly

---

## 2025-12-24
### Added
- Repository workflow files: AGENTS.md, CHANGELOG.md, ROADMAP.md

### Changed
- (initial baseline)

### Fixed
- (initial baseline)
