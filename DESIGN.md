# Design direction

**Reading this as:** a personal portfolio placeholder for peers and hiring managers, in a Swiss index style with a strict grid, bold grotesque headlines, structural whitespace, and one signal-orange accent.

**Dial:** ENERGY 2 / RHYTHM 3 / MOTION 1

## Reasons for the major decisions

- **Palette:** warm newsprint (#f2eee4) and near-black ink (#11110f) keep long text calm and readable; signal orange (#ff4d1f) is the single accent, used only for index tags, the full stop motif, and hover states. Rust (#a82c0a) carries small accent text on paper so contrast stays above 4.5:1.
- **Dark theme:** the same ink and paper swap roles, with the orange lifted slightly (#ff7a4d, #ff5c2b) to hold contrast. A toggle is shipped because a portfolio is read in both lighting conditions.
- **Typography:** Archivo is a grotesque with a width axis, so display lines can be heavy and tight without turning into a novelty face. IBM Plex Mono is limited to small index labels, dates, and metadata where plain alignment matters.
- **Identity motif:** every section opens with a small orange square holding its index number (01 to 05), and the display headings end with an orange square full stop. The square is the only recurring graphic shape; it needs no illustration or icon set.
- **Hero:** the name is the single focal point. The copy sits in the right-hand grid columns on desktop and drops below the name on narrow screens, so the type never collides with it.
- **Section rhythm:** Projects is a ruled list, Experience is a full-bleed inverted chapter with a sticky heading, Education is a quieter two-column record, and Channels is a stack of oversized rows. The compositions differ because the content types differ, not just the background colors.
- **Motion:** restrained entrance reveals: the hero settles in on load, section headings and rows fade up in small staggered steps as they enter the viewport, and replay from the start whenever they leave the viewport and scroll back in. An opened photo panel rises in. Hover and focus feedback and smooth anchor scrolling complete the movement. With `prefers-reduced-motion: reduce` nothing animates, and without JavaScript all content stays visible.
- **Rounded map pill:** the Education "Open in Google Maps" link is the single pill-shaped control, added at the user's request and set in the bottom-right corner of each education entry; every other corner stays square.
- **Bottom vignette:** a shallow fixed gradient along the bottom edge softly grounds the viewport, added at the user's request. It uses 6% ink on paper and 28% black in dark mode, sits below the header, and ignores pointer events so it never blocks content.
- **Placeholders:** every unverified fact is bracketed or visibly marked as a placeholder. Social rows stay non-interactive with a "Coming soon" label until a real HTTPS profile URL is added in `src/data/profile.ts`.

## Contrast checks

Measured with sRGB relative luminance:

| Pair | Ratio |
| --- | --- |
| Ink on paper | 16.32:1 |
| Muted text on paper | 6.73:1 |
| Rust accent text on paper | 5.98:1 |
| Ink on orange block | 5.70:1 |
| Paper on inverse surface | 15.92:1 |
| Inverse muted text on inverse surface | 8.84:1 |
| Light accent text on dark page | 7.15:1 |
| Ink on dark-theme orange block | 6.14:1 |
