# Apple-style web interfaces

Contents: [Shared base](#shared-base) · [App shell](#app-shell) · [Console](#console) · [Product page](#product-page) · [Glass in CSS](#glass-in-css) · [Common mistakes](#common-mistakes)

Everything measured in CSS pixels on this page is a project recommendation or an observation. Apple does not publish a web standard. Sources for platform rules are in [foundations.md](foundations.md) and [components.md](components.md).

## Shared base

**Type.** Use the system stack. It shows San Francisco on Apple devices and a good native font elsewhere, with nothing to license or download:

```css
font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
```

Set sizes in `rem` so browser text settings work. Use weights 400 to 700; light weights are hard to read when small. Large headings (28px and up) can take slight negative tracking, about -0.01 to -0.02em. Leave body text at normal tracking.

**Icons.** SF Symbols are for apps on Apple platforms. On the web use an open set with even strokes, such as Lucide or Phosphor. Match the stroke to the text weight beside it, and use one set throughout.

**Language.** Set `lang` on the document. In Turkish, `text-transform: uppercase` needs `lang="tr"` to turn "i" into "İ". Title Case for buttons and menus is an English convention; use sentence case in Turkish and most other languages.

**Radius.** Nested corners look right when concentric: inner radius = outer radius - padding. Use a small set of radii.

## App shell

For tools, settings, editors, and libraries.

- **Structure:** sidebar for sections, toolbar for actions on the current content, then the content. Add a list column between sidebar and detail when the hierarchy goes past two levels.
- **Sidebar:** about 220 to 280px. Group items under short headings, show the current item with a filled row, and mark it with `aria-current="page"`. Keep critical actions away from the bottom edge.
- **Toolbar:** at most three groups. Put the one prominent action at the trailing end. The title names the content, not the app.
- **Density:** 13 to 15px interface text, 15 to 17px reading text, rows of about 32 to 44px. On touch screens, make the hit area at least 44px tall.
- **Narrow widths:** the sidebar becomes a bottom tab bar when there are up to five peer sections, or a drawer when there are more. Lists push to detail, and a visible Back control returns. No function disappears.
- **Few sections:** a sidebar needs enough sections to be worth it. With only a handful of groups, use one centered column of about 640 to 720px and no sidebar.

### Settings screens

- Group rows on opaque rounded surfaces over `--bg-grouped`, with a short heading above each group. Put an explanation under the group when it covers every row, or under the label when it concerns one row.
- Keep rows quiet. The label leads. The current value trails as plain text with a small up-down chevron, and the whole row or value opens the choice. A filled gray button in every row makes the screen look like a form.
- Actions such as "Disconnect" are text in the link color, on their own row.
- Put a destructive action in its own last group, as red text, away from the settings people change often.
- Apply changes at once when they are easy to reverse. Use Save when several fields depend on each other.
- If a change deletes data, such as a shorter retention period, say how much will be lost and ask before applying it.

## Console

For admin, account, and record-keeping screens. App Store Connect is the reference: it is dense, plain, and almost without decoration. The following was measured on its pages at 1440px width in late 2026:

| Element | Observed |
| --- | --- |
| Body text | 13px on an 18px line, `#333` |
| Page title | 24px bold on a detail page, 34px bold on a top-level list |
| Section title | 20px bold |
| Table header | 12px medium, uppercase, `#666` |
| Table row | About 51px high, 16px vertical padding, hairline separators |
| Sidebar | 225px wide, 30px rows, 4px radius on the selected row |
| Save button | 28px high, 4px radius, top right, disabled until something changes |
| Select | 30px high, 1px border, 3px radius, near-white fill |
| Links and actions | One blue, no underline until hover |

Treat these as a record of that product, not as targets. Match them only when someone wants the App Store Connect look itself. Otherwise use the project's tokens or `tokens.css`, at 13 to 14px body text for density, with sentence-case table headers.

What makes it work, and is worth keeping:

- White page, hairline dividers, and whitespace do the grouping. There are no card shadows.
- One blue means "you can click this". Status is a small colored dot or symbol with a text label.
- Page title and Save share a line, so the main action never moves.
- Read-only facts sit in two columns as label over value. Only editable things look like fields.
- Notices are full-width tinted bars with an icon, a bold title, one sentence, and a link.

What to improve when you build your own:

- Its 12px `#888` secondary text has a contrast of 3.5:1 on white, below WCAG AA. Use `#6e6e73` (5.1:1) or darker.
- Give fields a border of at least 3:1 so they can be found without hovering.
- Show the selected filter, segment, or sidebar row with more than a pale fill: add weight, a border, a shadow, or a checkmark, and expose it with `aria-pressed`, `aria-selected`, or `aria-current`.
- Say what is missing near a disabled Save, or keep it enabled and show errors at the fields.
- Give wide tables a scroll container with a visible edge, or turn rows into stacked label and value pairs on phones.

## Product page

For launches and marketing.

- Each section makes one point: short headline, one supporting sentence, one large visual. The visual must show the real product. If there is no image yet, build an honest interface mockup or leave a labeled placeholder; do not fill the space with gradients.
- Headline about `clamp(2.5rem, 6vw, 5rem)`, weight 600 to 700, line height 1.05 to 1.1, balanced wrapping. Supporting text 19 to 24px in the secondary color.
- One filled button and one text link per section at most.
- Alternate white, light gray, and black bands to separate sections instead of using boxes. Use a tile grid only when there are several equal facts to compare.
- Motion follows scroll or marks a change of state, runs on `transform` and `opacity`, and never hides text until a script runs. With reduced motion, show the final state.
- Do not reuse Apple's product names, photography, logo, or page copy.

## Glass in CSS

CSS can imitate a translucent bar. It cannot reproduce Liquid Glass, which refracts and adapts to what is behind it. Describe it as a translucent material, and use it only for bars and controls that content scrolls under.

```css
.bar {
  position: sticky; top: 0; z-index: 10;
  color: var(--text);
  background: var(--material-solid);              /* fallback */
}
@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .bar {
    background: var(--material);
    -webkit-backdrop-filter: saturate(180%) blur(20px);
    backdrop-filter: saturate(180%) blur(20px);
  }
}
@media (prefers-reduced-transparency: reduce), (prefers-contrast: more) {
  .bar {
    background: var(--material-solid);
    -webkit-backdrop-filter: none; backdrop-filter: none;
  }
}
```

- Match the bar to the page behind it: on a grouped gray page, tint the material gray instead of white.
- Use the primary text color on glass. Secondary gray and accent-colored text can fall below 4.5:1 when dark content passes behind a light bar. Check with `scripts/contrast.py`, using the `over` form.
- Do not stack translucent layers, and do not nest one `backdrop-filter` inside another. The inner one will not sample the page behind.
- Separate the bar from content with a hairline or a soft edge, not a heavy shadow.
- `position: sticky` stops working inside an ancestor with `overflow: hidden`. Check it by scrolling.

## Common mistakes

| Mistake | Instead |
| --- | --- |
| Every card is frosted glass | Opaque content, glass on the bar only |
| Hero headline on a dashboard | A 24 to 28px title with the task directly below |
| Purple or blue gradient background | Neutral background, color from content |
| `#007aff` with small white text | `#0071e3` or darker; check the ratio |
| Several filled blue buttons | One filled, the others plain or gray |
| Big red "Delete" as the main button | Plain red text button, with undo or a clear confirmation |
| Light and dark toggle in the header | Follow `prefers-color-scheme` |
| Focus outline removed | `:focus-visible` ring of 2px or more |
| Hover-only row actions | Visible, or also reachable by focus and touch |
| Breakpoints named after iPhone models | Break where the content stops fitting |
