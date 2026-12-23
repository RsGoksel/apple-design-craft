# Recreating a supplied interface

Use this workflow when the user supplies screenshots, a live URL, or a precise existing design. The reference defines the visual target. HIG advice is a separate observation; do not silently modernize the reference.

## Establish comparable evidence

1. Inspect the reference at its original dimensions. For a URL, inspect the rendered page and available assets/styles through authorized tools. Note viewport, browser zoom, device scale, appearance, scroll position, and open state when known.
2. Inventory header, navigation, content columns, inspector, footer, and overlays. Identify fixed/sticky/scrolling regions. A full-page image alone does not establish which region is sticky.
3. Record the visible typography: font family if known, size, weight, line height, wrapping; then column widths, content maximum, row heights, padding, borders, radii, and icon sizes. Keep measured values separate from estimates.
4. Use the real content and available licensed assets. If a source font or image is unavailable, use the closest permitted substitute and disclose the difference. A system font renders differently on macOS, Windows, and Linux.

Do not crop out a sidebar, stretch an image, or zoom out the implementation to make two screenshots seem to agree. White margins may be intentional maximum-width layout; remove them only when the user requests it or the reference supports it. A crop supplied by the user is the target for that crop, not proof of the full page's geometry.

## Implement structure before skin

Use HTML elements and real controls, not an image of the entire page. Implement navigation, selection, fields, menus, and dialogs with semantic elements and state. Preserve the requested framework. Prefer locally scoped tokens for measured values so one spacing correction can be applied consistently.

Build the broad regions and realistic content first. Compare before polishing shadows. Match layout and font metrics before adjusting individual margins: a wrong font or column width changes many downstream line breaks.

## Compare at the same scale

Capture the implementation with the same CSS viewport, content, theme, scroll position, and state. Compare the upper viewport and full page separately; full-page height can conceal a wrong sticky header or a clipped sidebar. Inspect the narrow adaptation only if a reference or requirement defines one; otherwise make it usable and describe it as an adaptation.

Where tools permit, use side-by-side screenshots or an overlay/difference image. A numerical pixel difference is diagnostic, not a perceptual score: font antialiasing and platform rendering cause differences even with matching CSS.

Correct the largest visible mismatch first:

| Pass | Compare |
| --- | --- |
| Geometry | Region boundaries, sidebar and column widths, vertical rhythm, page length, scroll containers |
| Typography | Font availability, weight, baseline, line breaks, label/value alignment |
| Details | Controls, icons, borders, backgrounds, selected/disabled/focus/error states |
| Behavior | Main task, keyboard, overlays, resizing, content beyond the initial viewport |

Re-render after corrections. Report the actual viewport and checks, remaining differences, and any substituted asset. Use "matched the supplied reference" with concrete limits rather than an unsupported percentage. A screenshot does not prove inaccessible states, persistence, or mobile behavior.
