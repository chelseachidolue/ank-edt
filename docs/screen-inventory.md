# Screen inventory

Every `dv-opt` screen in `Wireframes_dc.html`, with its ID, its label, and the sections inside it in document order. Sections are the direct child blocks of the screen's `dv-card`. The source file is unmodified.

13 screens across 3 turns. Sections marked **Annotation** are the `#faf8f4` blocks transcribed in `docs/wireframe-spec.md`; sections marked *Inline note* are the unbackgrounded `#b0574a` monospace notes, listed here for position only.

## Summary

| Screen | Turn | Label | Card width | Sections | `#faf8f4` annotations |
|---|---|---|---|---|---|
| [`1a`](#1a) | 1 | Homepage — full page flow (desktop ≥1280) | 1280px | 24 | 2 |
| [`1b`](#1b) | 1 | Category / pillar archive — sub-nav + hero + paginated 3-up index | 1280px | 14 | 2 |
| [`1c`](#1c) | 1 | Article detail — split intro + 12-col body with sticky rail | 1280px | 8 | 1 |
| [`1d`](#1d) | 1 | User saved lists dashboard — the `flag-favourites` heart, given a home | 1280px | 6 | 1 |
| [`1e`](#1e) | 1 | Brand directory hub — 240px sticky filter rail + 3-up index | 1280px | 6 | 1 |
| [`2a`](#2a) | 2 | Article detail — shopping round-up (`articleDetailpage`): overlay hero, no sidebar, width-alternating body | 1280px | 8 | 1 |
| [`2b`](#2b) | 2 | Category / pillar archive (`categoryPage`) — sticky lead column + 2-up satellite grid, then continuous 3-up | 1280px | 14 | 1 |
| [`2c`](#2c) | 2 | Interview / day-in-the-life detail (`interviewDetailpage-1`) — base overlay intro, sticky portrait against a run of timestamped answers | 1280px | 12 | 2 |
| [`3a`](#3a) | 3 | About Us — centred narrow prose closed by a full-bleed black mission statement | 1280px | 8 | 1 |
| [`3b`](#3b) | 3 | Advertising With Us — narrow prose alternating with media-pack image rows | 1280px | 10 | 1 |
| [`3c`](#3c) | 3 | Sitemap — the one page that abandons the chassis entirely | 1280px | 6 | 1 |
| [`3d`](#3d) | 3 | Privacy Policy — narrow measure, one unbroken prose field | 1280px | 7 | 1 |
| [`3e`](#3e) | 3 | Terms & Conditions — same block, **double the measure** | 1280px | 7 | 1 |

---

## Turn 1 — Consumer surfaces — homepage, archive, article, saved lists, brand directory

### `1a`

**Label:** Homepage — full page flow (desktop ≥1280)  
**Card width:** 1280px  
**Sections:** 24, of which 2 are `#faf8f4` annotation blocks

| # | Section | Source comment |
|---|---|---|
| 1 | Header — masthead, socials, icon nav, main nav (`region--header_top`) | `<!-- region--header_top · sticky top-0 z-50 · border-b border-grey-light · bg-page -->` |
| 2 | Secondary menu rail (`region--header_bottom`) | — |
| 3 | **Annotation** — header regions | — |
| 4 | Hero — `full-width-hero`, overlaid centred title block | `<!-- hero -->` |
| 5 | 3-up teaser row 1 | `<!-- 3-up row -->` |
| 6 | Community CTA band — WhatsApp channel join | `<!-- community CTA -->` |
| 7 | Full-bleed partnership promo band | `<!-- full bleed promo -->` |
| 8 | `inset-title` teaser pair — offset two-column | `<!-- inset-title pair -->` |
| 9 | Inline note — `inset-title` teaser pair | — |
| 10 | 3-up teaser row 2 | `<!-- 3-up row 2 -->` |
| 11 | Video band — autoplaying `video-article` | `<!-- video band -->` |
| 12 | Inline note — `video-article` / `node-article-video_homepage` | — |
| 13 | “Our Daily Edit” product carousel | `<!-- SL Edit carousel -->` |
| 14 | Cream subscribe band | `<!-- cream subscribe band -->` |
| 15 | Inline note — cream subscribe band | — |
| 16 | `title-right` full-width teaser | `<!-- title-right full-width teaser -->` |
| 17 | Inline note — `title-right` teaser | — |
| 18 | 3-up teaser row 3 | `<!-- 3-up row 3 -->` |
| 19 | 3-up teaser row 4 | `<!-- 3-up row 4 -->` |
| 20 | Pager — ‹ Prev / 1 2 3 / Next › | — |
| 21 | Instagram strip heading — “Connect with @AnikaraOfficial” | `<!-- instagram strip -->` |
| 22 | Instagram 8-up image grid | `<!-- footer -->` |
| 23 | Footer link bar + copyright | — |
| 24 | **Annotation** — footer | — |

The `<!-- footer -->` comment in the source sits one block early, above the Instagram image grid rather than above the footer link bar; the table reports the comment where it actually appears.

### `1b`

**Label:** Category / pillar archive — sub-nav + hero + paginated 3-up index  
**Card width:** 1280px  
**Sections:** 14, of which 2 are `#faf8f4` annotation blocks

| # | Section | Source comment |
|---|---|---|
| 1 | Header — masthead, socials, icon nav, main nav (`region--header_top`) | `<!-- region--header_top · sticky top-0 z-50 · border-b border-grey-light · bg-page -->` |
| 2 | Secondary menu rail (`region--header_bottom`) | — |
| 3 | **Annotation** — header regions | — |
| 4 | Pillar header — “Fashion” H1 + flattened sub-nav rail | `<!-- pillar header -->` |
| 5 | **Annotation** — taxonomy term page / sub-nav rail | — |
| 6 | Lead article, asymmetric (image 7/12, copy 5/12) | `<!-- lead article, asymmetric -->` |
| 7 | Inline note — lead row | — |
| 8 | 3-up teaser rows 1–2 | `<!-- 3-up rows -->` |
| 9 | Brand interruption band — “Our Brand Directory” | `<!-- brand interruption band -->` |
| 10 | Inline note — interruption band as pacing device | — |
| 11 | 3-up teaser row 3 | — |
| 12 | Pager — ‹ Prev / 1 2 3 … 48 / Next › | — |
| 13 | Inline note — pager markup | — |
| 14 | Footer link bar + copyright | — |

### `1c`

**Label:** Article detail — split intro + 12-col body with sticky rail  
**Card width:** 1280px  
**Sections:** 8, of which 1 is a `#faf8f4` annotation block

| # | Section | Source comment |
|---|---|---|
| 1 | Header — masthead, socials, icon nav, main nav (`region--header_top`) | `<!-- region--header_top · sticky top-0 z-50 · border-b border-grey-light · bg-page -->` |
| 2 | Secondary menu rail (`region--header_bottom`) | — |
| 3 | **Annotation** — header regions | — |
| 4 | Intro header, 2-col themed band (`article_intro_style_supplement_gold`) | `<!-- intro header, 2-col -->` |
| 5 | Inline note — themed intro band | — |
| 6 | Body — 12-col grid, text column ~6/12 + sticky rail | `<!-- body 12 col -->` |
| 7 | “Read More From Lucy Miller” author rail | — |
| 8 | Footer link bar + copyright | — |

### `1d`

**Label:** User saved lists dashboard — the `flag-favourites` heart, given a home  
**Card width:** 1280px  
**Sections:** 6, of which 1 is a `#faf8f4` annotation block

| # | Section | Source comment |
|---|---|---|
| 1 | Header — masthead, socials, icon nav, main nav (`region--header_top`) | `<!-- region--header_top · sticky top-0 z-50 · border-b border-grey-light · bg-page -->` |
| 2 | Secondary menu rail (`region--header_bottom`) | — |
| 3 | **Annotation** — header regions | — |
| 4 | Account page header — “My Favourites”, + New List, Lists / All Saved / Settings tabs | — |
| 5 | Two-column body — 240px sticky lists + filter rail, saved-items 3-up grid (carries an inline note) | — |
| 6 | Footer link bar + copyright | — |

### `1e`

**Label:** Brand directory hub — 240px sticky filter rail + 3-up index  
**Card width:** 1280px  
**Sections:** 6, of which 1 is a `#faf8f4` annotation block

| # | Section | Source comment |
|---|---|---|
| 1 | Header — masthead, socials, icon nav, main nav (`region--header_top`) | `<!-- region--header_top · sticky top-0 z-50 · border-b border-grey-light · bg-page -->` |
| 2 | Secondary menu rail (`region--header_bottom`) | — |
| 3 | **Annotation** — header regions | — |
| 4 | Directory page header — “Brand Directory” + standfirst + Suggest A Brand | — |
| 5 | Two-column body — 240px sticky filter rail, brand index (carries an inline note) | — |
| 6 | Footer link bar + copyright | — |

---

## Turn 2 — Long-form templates — round-up article, category page, interview

### `2a`

**Label:** Article detail — shopping round-up (`articleDetailpage`): overlay hero, no sidebar, width-alternating body  
**Card width:** 1280px  
**Sections:** 8, of which 1 is a `#faf8f4` annotation block

| # | Section | Source comment |
|---|---|---|
| 1 | Header — masthead, socials, icon nav, main nav (`region--header_top`) | `<!-- region--header_top · sticky top-0 z-50 · border-b border-grey-light · bg-page -->` |
| 2 | Secondary menu rail (`region--header_bottom`) | — |
| 3 | **Annotation** — header regions | — |
| 4 | Overlay hero intro (`article_intro_style_base_sl`) + Save To My Favourites | — |
| 5 | Inline note — overlay intro | — |
| 6 | Width-alternating body — prose + affiliate product grids (carries inline notes) | — |
| 7 | “more from Fashion” carousel | `<!-- more from carousel -->` |
| 8 | Footer link bar + copyright | — |

### `2b`

**Label:** Category / pillar archive (`categoryPage`) — sticky lead column + 2-up satellite grid, then continuous 3-up  
**Card width:** 1280px  
**Sections:** 14, of which 1 is a `#faf8f4` annotation block

| # | Section | Source comment |
|---|---|---|
| 1 | Header — masthead, socials, icon nav, main nav (`region--header_top`) | `<!-- region--header_top · sticky top-0 z-50 · border-b border-grey-light · bg-page -->` |
| 2 | Secondary menu rail (`region--header_bottom`) | — |
| 3 | **Annotation** — header regions | — |
| 4 | Pillar header — bare “Fashion” H1 band, no sub-nav | — |
| 5 | Inline note — pillar header is the whole header | — |
| 6 | Hero columns — sticky lead left, nested 2-up satellite grid right | `<!-- hero columns -->` |
| 7 | Inline note — `hero-columns__right-col` nested grid | — |
| 8 | Cream subscribe band | `<!-- cream subscribe band -->` |
| 9 | Inline note — subscribe band interrupts the feed at row 2 | — |
| 10 | Continuous 3-up feed | `<!-- continuous 3-up -->` |
| 11 | Inline note — one continuous `grid-cols-6` feed | — |
| 12 | Pager — ‹ Prev / 1 2 3 … 48 / Next › | — |
| 13 | 8-up image strip | — |
| 14 | Footer link bar + copyright | — |

### `2c`

**Label:** Interview / day-in-the-life detail (`interviewDetailpage-1`) — base overlay intro, sticky portrait against a run of timestamped answers  
**Card width:** 1280px  
**Sections:** 12, of which 2 are `#faf8f4` annotation blocks

| # | Section | Source comment |
|---|---|---|
| 1 | Header — masthead, socials, icon nav, main nav (`region--header_top`) | `<!-- region--header_top · sticky top-0 z-50 · border-b border-grey-light · bg-page -->` |
| 2 | Secondary menu rail (`region--header_bottom`) | — |
| 3 | **Annotation** — header regions | — |
| 4 | Overlay hero intro (`article_intro_style_base_sl dark light`) + Save To My Favourites | `<!-- overlay hero intro -->` |
| 5 | Inline note — standard, not supplement, intro | — |
| 6 | Morning cluster — text left, `sticky-region-right` portrait (carries inline notes) | — |
| 7 | Narrow centred interlude portrait (`section-width-narrow`, `vertical-align-middle`) | `<!-- narrow centred interlude -->` |
| 8 | Afternoon cluster — `sticky-region-left` portrait, text right (carries inline notes) | — |
| 9 | Inline note — full page pattern | — |
| 10 | “more from Life” carousel | `<!-- more from carousel -->` |
| 11 | Footer link bar + copyright | — |
| 12 | **Annotation** — footer | — |

---

## Turn 3 — Utility pages — the `basic_page` chassis and its four variants

### `3a`

**Label:** About Us — centred narrow prose closed by a full-bleed black mission statement  
**Card width:** 1280px  
**Sections:** 8, of which 1 is a `#faf8f4` annotation block

| # | Section | Source comment |
|---|---|---|
| 1 | Header — masthead, socials, icon nav, main nav (`region--header_top`) | `<!-- region--header_top · sticky top-0 z-50 · border-b border-grey-light · bg-page -->` |
| 2 | Secondary menu rail (`region--header_bottom`) | — |
| 3 | **Annotation** — header regions | — |
| 4 | Page title — “About Us” | — |
| 5 | Narrow centred prose field (`section-width-narrow`, centred paragraphs) (carries an inline note) | — |
| 6 | Full-bleed black mission statement | — |
| 7 | Inline note — mission statement block | — |
| 8 | Footer link bar + copyright | — |

### `3b`

**Label:** Advertising With Us — narrow prose alternating with media-pack image rows  
**Card width:** 1280px  
**Sections:** 10, of which 1 is a `#faf8f4` annotation block

| # | Section | Source comment |
|---|---|---|
| 1 | Header — masthead, socials, icon nav, main nav (`region--header_top`) | `<!-- region--header_top · sticky top-0 z-50 · border-b border-grey-light · bg-page -->` |
| 2 | Secondary menu rail (`region--header_bottom`) | — |
| 3 | **Annotation** — header regions | — |
| 4 | Page title — “Advertising With Us” | — |
| 5 | Narrow prose block — audience / network copy | — |
| 6 | Media-pack image row — “ANIKARA Media Pack” / “ANIKARA STUDIO Media Pack” (carries an inline note) | — |
| 7 | “More From Anikara” prose block | — |
| 8 | 3-up image row | — |
| 9 | 3-up image row + contact line | — |
| 10 | Footer link bar + copyright | — |

### `3c`

**Label:** Sitemap — the one page that abandons the chassis entirely  
**Card width:** 1280px  
**Sections:** 6, of which 1 is a `#faf8f4` annotation block

| # | Section | Source comment |
|---|---|---|
| 1 | Header — masthead, socials, icon nav, main nav (`region--header_top`) | `<!-- region--header_top · sticky top-0 z-50 · border-b border-grey-light · bg-page -->` |
| 2 | Secondary menu rail (`region--header_bottom`) | — |
| 3 | **Annotation** — header regions | — |
| 4 | Bare H1 — “A Complete List Of Our Articles” (carries an inline note) | — |
| 5 | Sitemap groupings — pillar H2 / sub-category H3 / item list (carries an inline note) | — |
| 6 | Footer link bar + copyright | — |

### `3d`

**Label:** Privacy Policy — narrow measure, one unbroken prose field  
**Card width:** 1280px  
**Sections:** 7, of which 1 is a `#faf8f4` annotation block

| # | Section | Source comment |
|---|---|---|
| 1 | Header — masthead, socials, icon nav, main nav (`region--header_top`) | `<!-- region--header_top · sticky top-0 z-50 · border-b border-grey-light · bg-page -->` |
| 2 | Secondary menu rail (`region--header_bottom`) | — |
| 3 | **Annotation** — header regions | — |
| 4 | Page title — “Privacy Policy” | — |
| 5 | Narrow prose field (`section-width-narrow`, ~75ch) (carries an inline note) | — |
| 6 | Inline note — zero navigational scaffolding | — |
| 7 | Footer link bar + copyright | — |

### `3e`

**Label:** Terms & Conditions — same block, **double the measure**  
**Card width:** 1280px  
**Sections:** 7, of which 1 is a `#faf8f4` annotation block

| # | Section | Source comment |
|---|---|---|
| 1 | Header — masthead, socials, icon nav, main nav (`region--header_top`) | `<!-- region--header_top · sticky top-0 z-50 · border-b border-grey-light · bg-page -->` |
| 2 | Secondary menu rail (`region--header_bottom`) | — |
| 3 | **Annotation** — header regions | — |
| 4 | Page title — “Terms & Conditions” | — |
| 5 | Wide prose field (`section-width-normal`, ~150ch) (carries an inline note) | — |
| 6 | Inline note — side-by-side comparison with 3d | — |
| 7 | Footer link bar + copyright | — |

