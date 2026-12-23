# Native platforms

Use standard system components first. They bring Liquid Glass, Dynamic Type, accessibility, and appearance changes with them, and they follow future releases. Check the project's deployment target before using a newer API.

## Priorities

| Platform | Design for | Watch for |
| --- | --- | --- |
| [iOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios) | Short tasks, often one-handed. Main controls in easy reach. | Large text, landscape, safe areas, resizing in iPhone Mirroring |
| [iPadOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-ipados) | Using the space for content. Touch, keyboard, pointer, and Pencil together. | Freely resized windows, multitasking, needless full-screen modals |
| [iPhone Duo](https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo) | The same functions and context on the inner and outer display | Reserved regions, smooth change between postures |
| [macOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos) | Long, focused work in several windows. Precise selection and shortcuts. | Missing menu bar commands, windows that cannot shrink, touch displays |
| [watchOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-watchos) | A glance and a tap or two. Digital Crown, complications, notifications. | Deep navigation, loading indicators |
| [tvOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-tvos) | Reading from across a room. Predictable focus movement. | Small text, typing |
| [visionOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-visionos) | Content in a comfortable field of view, little physical effort | Head-locked content, motion at the edges, 60 pt targets |

Some of these pages are recent. If a platform feature is unfamiliar, read its page instead of guessing.

## SwiftUI habits that match the HIG

- `NavigationSplitView` for list and detail, `TabView` for top-level sections, `.toolbar` with semantic placements instead of hand-built bars.
- Text styles (`.font(.body)`) and `@ScaledMetric` for spacing that should grow with text.
- Semantic colors and `.tint`. Put custom colors in the asset catalog with light, dark, and high-contrast variants.
- `Button(role: .destructive)` and `Button(role: .cancel)` so the system styles and orders them.
- `confirmationDialog` for choices about an intended action, `alert` for problems.
- `ContentUnavailableView` for empty and no-result states.
- Remove custom bar backgrounds before adding `glassEffect`. They cover the system material.
- `accessibilityLabel` on icon-only controls. Check `accessibilityReduceMotion` and `accessibilityReduceTransparency` in custom effects.

## Checking native work

Build and run it when the tools exist. Previews and simulators show what code review cannot. Check:

- The largest accessibility text size, both appearances, and Increase Contrast
- The smallest and largest window or device
- VoiceOver order and names on the main task
- On Mac, the full task from the keyboard, and the menu bar

If there is no Xcode or simulator, say so and list what still needs a run.

For SwiftUI architecture, performance, and API migration, use a dedicated SwiftUI skill or Apple's documentation. This skill covers design decisions.
