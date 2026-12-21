# ROADMAP.md

## Status convention
Each item ends with `[][]`.

- First bracket: fill with `STARTED` (optional) or `DONE` when completed
- Second bracket: fill with completion date (`YYYY-MM-DD`)

Example:
- Add link-check workflow [DONE][2025-12-15]

---

## Now (highest priority)
- Integrate the centred mass-transfer animation below the navigation bar with a static fallback [DONE][2026-12-21]
- Update website dependencies and verify the Jekyll CI build on Ubuntu 26.04 [DONE][2026-11-10]
- Rename the first/second-author tab to "Featured" and include third-author papers [DONE][2026-10-14]
- Keep the full homepage hero name on one line on mobile [DONE][2026-09-24]
- Add a pull-before-editing rule to the project guidelines [DONE][2026-09-24]
- Clarify that the target branch should be pulled once per session [DONE][2026-09-25]
- Use the approved face edit for the profile picture while preserving the original image [DONE][2026-09-24]
- Fix icon display in section 'Contact' and in the footer (only Bluesky icon showing) [DONE][2025-12-24]
- Publications: Start with the Title, then authors (Currently the other way around). Add hovering effect in title. [DONE][2025-12-24]
- Homepage hero copy: upgrade `site.description` + CTA (make it specific and scannable) [DONE][2025-12-24]
- Navigation polish: anchors from subpages + mobile menu behavior [DONE][2025-12-24]
- Publications: verify data quality + tags + stable links (DOI/ADS/arXiv) [DONE][2025-12-24]
- Performance quick wins: compress large images + lazy-load below-the-fold media [DONE][2025-12-24]
- Projects: ensure each project page has role, key results, and links (paper/code) [DONE][2025-12-24]
- Blog: start document to put ideas about future blog entries [DONE][2025-12-24]

## Next
- Re-style the "About" section. Follow instructions in `about-revamp.md`. This will need a new branch to work on these changes. [DONE][2025-12-30]
    - About title should be larger, in line with Research and Resume sections.
    - Profile picture should span the column width.
    - Header text: "Building survey-to-inference pipelines to constrain massive-binary evolution and uncover compact companions at scale." sounds a bit off. It's a good description but it could use some rephrasing. Give me 3 different options to choose from. 
- After the revamp of the about section, fine tune the text and layout [DONE][2026-03-01]
    - Final editorial two-column About layout with portrait, biography, and research-question panels
    - Rewritten About copy around scientific trajectory, research focus, and motivation
    - Final tagline: "Uncovering the lives of massive binary stars"
    - Extracted styles to dedicated `_sass/_about.scss` partial
    - Created CLAUDE.md symlink to AGENTS.md
- Align homepage and navbar name with the full site-wide form (`Jaime I. Villaseñor`) [DONE][2026-03-12]
- Refresh Publications data and metrics from ADS [DONE][2026-03-12]
- Automate the weekly ADS refresh workflow [DONE][2026-03-31]
- Harden weekly ADS sync for detached-worktree automation runs [DONE][2026-04-07]
- Repair stale-base handling in the detached-worktree ADS automation [DONE][2026-08-03]
- Repair the GitHub Actions Jekyll build environment [DONE][2026-08-03]
- Tighten the y-axis scale in the "Indices per year" plot [DONE][2026-03-12]
- Research section layout and background aligned with the full-height home-page sections [DONE][2026-03-12]
- Update README file and remove the remaining WhatATheme material [DONE][2026-03-12]
- Update "key results" section of the SDSS-V project with some punchy lines/results from the Zari+2025 paper [DONE][2026-03-12]
- Add extra buttons to display publications: [DONE][2025-12-24]
    - latest 10 (default)
    - More cited
    - First/second author
- Add "All (ADS)" button next to "first/second author" [DONE][2025-12-24]
- Add research metrics: [DONE][2025-12-24]
    - Total papers
    - total citations
    - h-index
    - g-index
    Add and upward green arrow with the number giving by how much each number increased from 2024 to 2025.
- Add plots of: [DONE][2025-12-24]
    1. papers per year
    2. Citations per year
    3. Reads per year
    4. Indices per year: h-index, g-index, i10-index, read10-index.
    Use data from ADS.
- Dedicated publications page no longer needed after the Resume publications refresh [DONE][2026-03-12]
- [BUG] "Research" is the only button in the nav bar that doesn't stay highlighted [DONE][2026-03-01]
- Google Search Console verification and sitemap submission [DONE][2026-03-12]
- SEO/social previews sanity check (remove duplicate `<title>`, confirm OpenGraph image, add per-page descriptions) [DONE][2026-03-12]
- Analytics: migrate from Universal Analytics to GA4 [DONE][2026-03-12]
- Add automated link checking (GitHub Action) [][]
- Add student supervision to Resume with the three most recent students and their current institutions, using compact responsive profiles with larger text [DONE][2026-10-16]
- Polish the BLOeM project page with additional punchy key results [][]

## Later
- Add “Talks / Posters” page [][]
- Add bilingual support (EN/ES) [][]
- Section "For students" or "Opportunities", where I can post PhD positions, internships, conferences, jobs, tips on applications, proposal writing (although those can go into a blog post too) [][]
- Create a Readthedocs page for MINATO (will be done as part of the minato repo: `/Users/villasenor/science/github/jvillasr/MINATO/minato`)
- Add “Teaching / Outreach” page (optional) [][]
- Add HTML validation / accessibility smoke checks (lightweight) [][]
- Discuss visits metrics; I'd like to have stats of how many people visit the webpage, what do they click on, etc.

## Ideas parking lot
- Dark mode toggle (only if it stays simple and consistent) [][]
- Better publication search (client-side, small, no heavy deps) [][]
- “Featured highlights” strip for top 3 papers/projects [][]
