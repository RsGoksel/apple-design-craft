# Apple Design Craft

An agent skill for designing, building, and reviewing interfaces in Apple's design language. One folder works in both **Claude Code** and **Codex**, and in other tools that support the [Agent Skills](https://agentskills.io) format.

[Türkçe](README.tr.md)

> Independent project. Not made, sponsored, or endorsed by Apple. It contains original guidance with links to Apple's public [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines), and no Apple fonts, symbols, stylesheets, or images.

## What it does

"Make it look like Apple" usually produces a generic web template with rounder corners, or a giant headline and glass cards on a settings page. This skill gives the agent three things instead: a composition that fits the task, working parts with the current macOS and iOS look, and a step where it looks at its own result and fixes it.

![The component kit on a wide screen: floating sidebar, list with a selected row, inspector](skills/apple-design-craft/assets/kit-desktop.png)

![The component kit on a phone: list, details, new item sheet, dark appearance](skills/apple-design-craft/assets/kit-phone.png)

- **Web apps** can reuse the relevant kit parts, in light and dark; existing systems and exact references take priority.
- **Product pages** get their own layout and type guidance.
- **Native apps** get platform priorities and SwiftUI habits that match the guidelines.
- **Reviews** separate HIG rules, WCAG criteria, and design judgment, so an opinion is not presented as a rule.

It also includes:

| File | Purpose |
| --- | --- |
| [`references/`](skills/apple-design-craft/references) | Foundations, components, web, platforms, review checklist |
| [`hig-index.md`](skills/apple-design-craft/references/hig-index.md) | The official page for each of 158 HIG topics |
| [`kit.css`](skills/apple-design-craft/assets/kit.css) | Original component kit and color tokens: light, dark, more contrast, less transparency, less motion |
| [`kit.html`](skills/apple-design-craft/assets/kit.html) | The kit as one small working app. Open it in a browser |
| [`contrast.py`](skills/apple-design-craft/scripts/contrast.py) | Contrast checker that handles text on translucent surfaces |

## Development comparisons

![Codex’s vet appointment screen from the 2.0 development round, without and with the skill](docs/codex-without-and-with.png)

Earlier 2.0 development rounds compared **6 app pairs from two briefs** and **4 product-page pairs from two briefs**. Two AI judges rated both image orders, yielding 24/24 app ratings and 14/16 product ratings in favor of the skill. These are repeated ratings, not 40 independent experiments; the skill changed between rounds and outputs were rerun. Screenshot preferences do not establish functionality or the quality of version 2.1. [Method and limits](docs/evaluation.md).

## What changed in 2.1

- Separate paths for reference recreation, original Apple-inspired UI, native work, and review.
- Forms, navigation, and save behavior follow the task rather than forcing the kit’s sample composition.
- Same-scale screenshot comparison, intermediate widths, keyboard/modal focus, and actual interaction checks.
- Fixes and regression checks for the kit’s search, editing, narrow layouts, and contrast calculations.

[Validation record](docs/validation-2.1.md) · [Related Apple design skills found on the web](docs/apple-design-skills.md)

## Install

**Claude Code and Codex together**

```sh
npx skills add RsGoksel/apple-design-craft
```

**Claude Code, as a plugin**

```text
/plugin marketplace add RsGoksel/apple-design-craft
/plugin install apple-design-craft@apple-design-craft
```

**By hand**

```sh
git clone https://github.com/RsGoksel/apple-design-craft ~/skills/apple-design-craft
mkdir -p ~/.claude/skills ~/.codex/skills
ln -s ~/skills/apple-design-craft/skills/apple-design-craft ~/.claude/skills/apple-design-craft
ln -s ~/skills/apple-design-craft/skills/apple-design-craft ~/.codex/skills/apple-design-craft
```

Both tools then read the same files, so `git pull` updates both. Start a new session after installing.

## Use

Ask in your own words, or call it by name:

```text
Claude Code   /apple-design-craft Build the settings screen for this app
Codex         $apple-design-craft Check this page against the HIG
```

## Sources and limits

Sizes, colors, and rules were read from Apple's official pages in December 2026. The skill tells the agent to reopen the official page when an exact or current rule matters. Pixel values in `web.md` and `kit.css` are project choices or observations, not published Apple values. CSS can imitate a translucent bar, but it cannot reproduce Liquid Glass.

Passing the checklist does not prove HIG or WCAG conformance, or App Review approval.

## License

[MIT](LICENSE). Apple, SwiftUI, SF Symbols, San Francisco, and other names are trademarks of Apple Inc.
