# Wireframe spec — annotation blocks

Extracted verbatim from `Wireframes_dc.html`. Every `div` in that file carrying `background:#faf8f4` is an authored annotation block; each one is reproduced below, keyed by the `dv-opt` screen it sits inside. The source file is unmodified.

**16 annotation blocks across 13 screens.** Thirteen of them are one byte-identical header annotation repeated once per screen — it is written out once as **A0** below and referenced from each screen so the differences stay legible. The other three (`1a`, `1b`, `2c`) are unique to their screen and are quoted in full.

Screens also carry unbackgrounded `#b0574a` monospace notes. Those are *not* `#faf8f4` annotation blocks and are out of scope here; `docs/screen-inventory.md` marks where they sit.

---

## A0 — shared header annotation

Appears in all 13 screens (`1a`–`1e`, `2a`–`2c`, `3a`–`3e`), byte-for-byte identical, always as the third block of the card, directly under the two header rows.

> `region--header_top` · `tw-mx-auto tw-flex tw-items-center tw-max-w-screen-3xl tw-flex-wrap lg:tw-pt-4` inside a `tw-sticky tw-top-0 tw-z-50 tw-border-b tw-border-grey-light tw-bg-page` header. Four children: socials `tw-flex-1 tw-hidden tw-pl-4 lg:tw-block` (each icon `tw-aspect-square tw-px-2 tw-rounded-full hover:tw-bg-cream`) · branding `tw-flex-1 tw-max-w-4xs sm:tw-max-w-2xs xl:tw-max-w-sm`, logo 240×29 · icon-nav `tw-order-last tw-pr-6 tw-space-x-2`, labels `tw-font-serif lg:tw-font-sans lg:tw-text-xs lg:tw-font-light lg:tw-tracking-wider tw-py-3`, title `tw-leading-[0.8] tw-pl-2` · main nav `tw-w-full md:tw-order-last tw-hidden lg:tw-block` — **the `tw-w-full` is what wraps it onto its own centred row**, links `tw-px-4 tw-text-2xs xl:tw-text-xs tw-tracking-widest tw-uppercase tw-font-semibold tw-pt-2 tw-pb-5`. Then `region--header_bottom sm:tw-border-b` carries the swiper-scrollable secondary menu, links `tw-px-2 tw-py-1 tw-text-3xs lg:tw-text-2xs tw-tracking-wider`.

---

## Annotations by screen

### `1a` — Homepage — full page flow (desktop ≥1280)

Turn 1 · Consumer surfaces — homepage, archive, article, saved lists, brand directory · 2 annotation blocks

- **Block 3 of 24** — A0 (shared header annotation) · source line 49 · annotates: both header rows (blocks 1–2)
  <br>Text: see [A0](#a0--shared-header-annotation) above — verbatim identical.

- **Block 24 of 24** — unique to `1a` · source line 198 · annotates: Footer link bar + copyright

  > footer is `position:fixed inset-x-0 bottom-0` while the page scrolls, releasing to static at the end · text-4xs tracking-wider

### `1b` — Category / pillar archive — sub-nav + hero + paginated 3-up index

Turn 1 · Consumer surfaces — homepage, archive, article, saved lists, brand directory · 2 annotation blocks

- **Block 3 of 14** — A0 (shared header annotation) · source line 221 · annotates: both header rows (blocks 1–2)
  <br>Text: see [A0](#a0--shared-header-annotation) above — verbatim identical.

- **Block 5 of 14** — unique to `1b` · source line 230 · annotates: Pillar header — “Fashion” H1 + flattened sub-nav rail

  > taxonomy term page · sub-nav is the level-1 mega-menu list flattened into a horizontal rail, `text-3xs tracking-widest uppercase` — no colour, active state is a 1px underline only

### `1c` — Article detail — split intro + 12-col body with sticky rail

Turn 1 · Consumer surfaces — homepage, archive, article, saved lists, brand directory · 1 annotation block

- **Block 3 of 8** — A0 (shared header annotation) · source line 292 · annotates: both header rows (blocks 1–2)
  <br>Text: see [A0](#a0--shared-header-annotation) above — verbatim identical.

### `1d` — User saved lists dashboard — the `flag-favourites` heart, given a home

Turn 1 · Consumer surfaces — homepage, archive, article, saved lists, brand directory · 1 annotation block

- **Block 3 of 6** — A0 (shared header annotation) · source line 383 · annotates: both header rows (blocks 1–2)
  <br>Text: see [A0](#a0--shared-header-annotation) above — verbatim identical.

### `1e` — Brand directory hub — 240px sticky filter rail + 3-up index

Turn 1 · Consumer surfaces — homepage, archive, article, saved lists, brand directory · 1 annotation block

- **Block 3 of 6** — A0 (shared header annotation) · source line 465 · annotates: both header rows (blocks 1–2)
  <br>Text: see [A0](#a0--shared-header-annotation) above — verbatim identical.

### `2a` — Article detail — shopping round-up (`articleDetailpage`): overlay hero, no sidebar, width-alternating body

Turn 2 · Long-form templates — round-up article, category page, interview · 1 annotation block

- **Block 3 of 8** — A0 (shared header annotation) · source line 547 · annotates: both header rows (blocks 1–2)
  <br>Text: see [A0](#a0--shared-header-annotation) above — verbatim identical.

### `2b` — Category / pillar archive (`categoryPage`) — sticky lead column + 2-up satellite grid, then continuous 3-up

Turn 2 · Long-form templates — round-up article, category page, interview · 1 annotation block

- **Block 3 of 14** — A0 (shared header annotation) · source line 652 · annotates: both header rows (blocks 1–2)
  <br>Text: see [A0](#a0--shared-header-annotation) above — verbatim identical.

### `2c` — Interview / day-in-the-life detail (`interviewDetailpage-1`) — base overlay intro, sticky portrait against a run of timestamped answers

Turn 2 · Long-form templates — round-up article, category page, interview · 2 annotation blocks

- **Block 3 of 12** — A0 (shared header annotation) · source line 729 · annotates: both header rows (blocks 1–2)
  <br>Text: see [A0](#a0--shared-header-annotation) above — verbatim identical.

- **Block 12 of 12** — unique to `2c` · source line 830 · annotates: Footer link bar + copyright

  > standard master footer here — `bg-page text-4xs tracking-wider py-5`, fixed-to-viewport at ≥md. No supplement override.

### `3a` — About Us — centred narrow prose closed by a full-bleed black mission statement

Turn 3 · Utility pages — the `basic_page` chassis and its four variants · 1 annotation block

- **Block 3 of 8** — A0 (shared header annotation) · source line 862 · annotates: both header rows (blocks 1–2)
  <br>Text: see [A0](#a0--shared-header-annotation) above — verbatim identical.

### `3b` — Advertising With Us — narrow prose alternating with media-pack image rows

Turn 3 · Utility pages — the `basic_page` chassis and its four variants · 1 annotation block

- **Block 3 of 10** — A0 (shared header annotation) · source line 926 · annotates: both header rows (blocks 1–2)
  <br>Text: see [A0](#a0--shared-header-annotation) above — verbatim identical.

### `3c` — Sitemap — the one page that abandons the chassis entirely

Turn 3 · Utility pages — the `basic_page` chassis and its four variants · 1 annotation block

- **Block 3 of 6** — A0 (shared header annotation) · source line 996 · annotates: both header rows (blocks 1–2)
  <br>Text: see [A0](#a0--shared-header-annotation) above — verbatim identical.

### `3d` — Privacy Policy — narrow measure, one unbroken prose field

Turn 3 · Utility pages — the `basic_page` chassis and its four variants · 1 annotation block

- **Block 3 of 7** — A0 (shared header annotation) · source line 1070 · annotates: both header rows (blocks 1–2)
  <br>Text: see [A0](#a0--shared-header-annotation) above — verbatim identical.

### `3e` — Terms & Conditions — same block, **double the measure**

Turn 3 · Utility pages — the `basic_page` chassis and its four variants · 1 annotation block

- **Block 3 of 7** — A0 (shared header annotation) · source line 1120 · annotates: both header rows (blocks 1–2)
  <br>Text: see [A0](#a0--shared-header-annotation) above — verbatim identical.

