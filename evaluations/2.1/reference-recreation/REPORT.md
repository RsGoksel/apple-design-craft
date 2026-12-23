# Reference recreation check

`index.html` is a self-contained HTML/CSS/JS recreation built from `reference.png` only. No source for the reference was inspected. The supplied reference takes precedence over the Apple-style kit: no native/macOS redesign, new fonts, external assets, dependencies or backend were added.

## Comparable render

- Reference and implementation: 1280×800 CSS px, Chromium, light appearance, device scale factor 1, 100% page scale, initial scroll position.
- `render.png` is the initial state; `saved.png` shows edited fields and visible save feedback. `overlay.png` overlays the reference and implementation; `diff.png` marks unequal pixels for diagnosis. Pixel inequality is not a perceptual quality score.
- Concrete aligned boundaries: upper bar ends at y=62; left navigation is 225 px wide; main content starts at x=263 and ends at x=1242; heading separator is y=158; form separator is y=412; form controls are 32 px high with tops at y=245 and y=350. The form and table retain all supplied labels, values, dates and version statuses.
- Remaining visible differences: small text baseline/weight differences in navigation and the version section, dark gray shades, tiny native select/rasterization differences, and the table status dot/text spacing. These are visible in the overlay/difference image; no pixel-identity claim is made.

## Behavior

`check.cjs` passes **18 assertions in 11 check groups**: name/subtitle editing, language/category changes, visible local-save feedback, reload persistence for all four fields, whitespace-only name validation and focus, error recovery, keyboard version dialog activation, modal focus containment/Escape/focus return, honest local navigation previews, no page horizontal overflow at the reference viewport, and no page JavaScript errors.

Saving writes to browser `localStorage`; feedback explicitly says it is saved in this browser. Other sections show an explanatory local preview dialog, and version links show the supplied version metadata. No server or backend behavior is implied. Only the requested Chromium desktop viewport was verified; narrow layout CSS exists but was not visually audited.

## Skill observations

- Read `SKILL.md`, `references/visual-matching.md`, and `references/components.md`. The reference-specific route clearly prevents replacing the supplied design with the Apple kit.
- Scope ambiguity: the general workflow asks to inspect official HIG examples and wide/intermediate/narrow sizes, while `visual-matching.md` says the screenshot defines the target and a narrow layout is only an adaptation without a reference. For this task, supplied screenshot fidelity and the explicit 1280×800 requirement governed the verification scope.
- Behavioral guidance adds useful validation/status/focus checks. A single screenshot cannot specify other navigation destinations, so those destinations use honest local preview dialogs rather than invented backend data.

## Reproduce

Open `index.html`, or run the following from this directory with Playwright available:

```sh
node check.cjs
node compare.cjs
```

Both scripts derive paths from `__dirname`, use Playwright's bundled Chromium by default, and accept `CHROMIUM_EXECUTABLE_PATH` if needed. The comparison requires both `reference.png` and the generated `render.png` in this folder.
