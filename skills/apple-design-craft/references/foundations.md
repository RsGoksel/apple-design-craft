# Foundations

Contents: [Type](#type) · [Color](#color) · [Contrast](#contrast) · [Hit targets](#hit-targets) · [Materials](#materials) · [Dark mode](#dark-mode) · [Layout](#layout) · [Motion](#motion) · [Icons and images](#icons-and-images)

Values were read from Apple's official HIG pages on 23 December 2026. Sizes are platform points (pt), not CSS pixels. Recheck the linked page when a decision depends on the exact number.

## Type

Source: [Typography](https://developer.apple.com/design/human-interface-guidelines/typography)

| Platform | Default text | Minimum text |
| --- | --- | --- |
| iOS, iPadOS | 17 pt | 11 pt |
| macOS | 13 pt | 10 pt |
| tvOS | 29 pt | 23 pt |
| visionOS | 17 pt | 12 pt |
| watchOS | 16 pt | 12 pt |

Built-in text styles, as size / line height in points. iOS is at the default (Large) setting:

| Style | iOS, iPadOS | macOS |
| --- | --- | --- |
| Large Title | 34 / 41 | 26 / 32 |
| Title 1 | 28 / 34 | 22 / 26 |
| Title 2 | 22 / 28 | 17 / 22 |
| Title 3 | 20 / 25 | 15 / 20 |
| Headline | 17 / 22 semibold | 13 / 16 bold |
| Body | 17 / 22 | 13 / 16 |
| Callout | 16 / 21 | 12 / 15 |
| Subheadline | 15 / 20 | 11 / 14 |
| Footnote | 13 / 18 | 10 / 13 |
| Caption 1 | 12 / 16 | 10 / 13 |
| Caption 2 | 11 / 13 | 10 / 13 medium |

- In native code use the text styles, not fixed sizes, so Dynamic Type works. macOS does not support Dynamic Type.
- Let text grow at least 200% (140% on watchOS). Stack side-by-side items and let rows grow instead of truncating.
- Prefer Regular, Medium, Semibold, and Bold. Avoid Ultralight, Thin, and Light.
- Build hierarchy from size, weight, and color together, with as few typefaces as possible.

## Color

Source: [Color](https://developer.apple.com/design/human-interface-guidelines/color)

- In native code use semantic colors (`label`, `secondaryLabel`, `separator`, `systemBackground`, the accent color). Do not hard-code their RGB values, which Apple changes between releases.
- One color, one meaning. If the accent marks interactive things, do not use it on static text.
- Never let color be the only signal. Add text, a symbol, or a shape.

Published values for reference. The increased-contrast column is a better starting point for small colored text:

| Color | Light | Dark | Increased contrast, light | Increased contrast, dark |
| --- | --- | --- | --- | --- |
| Blue | `#0088FF` | `#0091FF` | `#1E6EF4` | `#5CB8FF` |
| Red | `#FF383C` | `#FF4245` | `#E9152D` | `#FF6165` |
| Orange | `#FF8D28` | `#FF9230` | `#C55300` | `#FFA056` |
| Yellow | `#FFCC00` | `#FFD600` | `#A16A00` | `#FEDF43` |
| Green | `#34C759` | `#30D158` | `#008932` | `#4AD968` |

The older `#007AFF` blue predates the June 2025 update. White text on `#0088FF` reaches only 3.5:1, so it suits large or bold labels, not small web text. The colors in [../assets/tokens.css](../assets/tokens.css) were chosen for web contrast and are not Apple's system palette.

## Contrast

| Context | Requirement | Source |
| --- | --- | --- |
| Text up to 17 pt | 4.5:1 | [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) |
| Text 18 pt and up, or bold | 3:1 | Same |
| Custom colors, small text | Aim for 7:1 | [Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode) |
| Web text under 24px (18.67px if bold) | 4.5:1 | [WCAG 2.2, 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) |
| Web text at or above those sizes | 3:1 | Same |
| Web control borders, icons, focus rings | 3:1 against neighbors | [WCAG 2.2, 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) |

On the web, follow WCAG: small bold text still needs 4.5:1.

## Hit targets

Source: [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility), [Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)

| Platform | Default control | Minimum control |
| --- | --- | --- |
| iOS, iPadOS | 44 x 44 pt | 28 x 28 pt |
| macOS | 28 x 28 pt | 20 x 20 pt |
| tvOS | 66 x 66 pt | 56 x 56 pt |
| visionOS | 60 x 60 pt | 28 x 28 pt |
| watchOS | 44 x 44 pt | 28 x 28 pt |

- The Buttons page gives a general rule of at least 44 x 44 pt for a button's hit region, and 60 x 60 pt in visionOS. Design to that and treat the minimum column as a floor for tight spots.
- The hit region can be larger than the visible icon. Leave about 12 pt around elements with a visible edge and 24 pt around those without one.
- Web: WCAG 2.2 AA asks for 24 x 24 CSS px, with exceptions. Use about 44px for touch. A mouse-driven desktop tool can use 28 to 32px.

## Materials

Source: [Materials](https://developer.apple.com/design/human-interface-guidelines/materials)

- Liquid Glass forms the layer for controls and navigation above content. Keep it out of the content layer. Sliders and toggles may take it on briefly while being used.
- Use it sparingly on custom controls. Standard components get it automatically.
- **Regular** suits most uses, and anything with a fair amount of text. **Clear** is only for controls over rich media. If that media is bright, consider a dark dimming layer of 35% opacity.
- Inside content, use standard materials (ultra-thin, thin, regular, thick) or opaque fills. Thicker material reads better; thinner keeps more context.
- Labels on glass are monochrome by default. To stress the primary action, tint its background, and only that one.

## Dark mode

Source: [Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode)

- Follow the system setting. Avoid an app-specific switch.
- Dark is not inverted light. Backgrounds get dimmer, foregrounds brighter, and raised surfaces slightly lighter than the base.
- Test with increased contrast and reduced transparency, separately and together.
- Slightly darken images that have white backgrounds so they do not glow.

## Layout

Source: [Layout](https://developer.apple.com/design/human-interface-guidelines/layout)

- Put the most important content near the top and the leading side.
- Group with space first, then separators, then container shapes.
- Hide detail until it is wanted, and make it obvious that more exists.
- Native: decide by size class and safe area, not by device or orientation. Keep functions the same across sizes.
- Support right-to-left with leading and trailing. On the web, use logical properties such as `margin-inline-start`.

## Motion

Source: [Motion](https://developer.apple.com/design/human-interface-guidelines/motion)

- Motion explains a change or confirms an action. Keep it brief and precise, and do not animate things people do constantly.
- Things leave the way they came. People should not have to wait for an animation to finish.
- Never let motion be the only signal. With reduced motion, replace movement with a fade or an instant change.
- Web starting points (project choice): 120 to 200ms for presses and hovers, 250 to 350ms for panels, easing `cubic-bezier(0.32, 0.72, 0, 1)`.

## Icons and images

Source: [SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols), [Icons](https://developer.apple.com/design/human-interface-guidelines/icons), [Images](https://developer.apple.com/design/human-interface-guidelines/images)

- Use a familiar symbol for a familiar action. If the meaning is not obvious, use a word.
- Match icon weight to nearby text, and center it optically.
- SF Symbols, and look-alikes, may not be used in app icons, logos, or trademarks. Read Apple's terms before using them outside Apple platforms.
- Give meaningful images and icon-only buttons an accessible name. Hide decorative ones from assistive technology.
