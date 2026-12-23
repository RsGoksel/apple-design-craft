# Apple Design Craft

An agent skill for designing, building, and reviewing interfaces in Apple's design language. One folder works in both **Claude Code** and **Codex**, and in other tools that support the [Agent Skills](https://agentskills.io) format.

[Türkçe](README.tr.md)

> Independent project. Not made, sponsored, or endorsed by Apple. It contains original guidance with links to Apple's public [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines), and no Apple fonts, symbols, stylesheets, or images.

## What it does

"Make it look like Apple" usually produces a generic web template with rounder corners, or a giant headline and glass cards on a settings page. This skill gives the agent three things instead: a composition that fits the task, working parts with the current macOS and iOS look, and a step where it looks at its own result and fixes it.

![The component kit on a wide screen: floating sidebar, list with a selected row, inspector](skills/apple-design-craft/assets/kit-desktop.png)

![The component kit on a phone: list, details, new item sheet, dark appearance](skills/apple-design-craft/assets/kit-phone.png)

- **Web apps** start from the component kit above, in light and dark.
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

## Does it help?

The same request, the same model (Codex), without the skill above and with it below:

![A vet clinic's appointment screen made by Codex, without and with the skill](docs/codex-without-and-with.png)

Claude Code and Codex got the same requests with and without the skill. Two AI judges then compared the screenshots without knowing which was which. They preferred the version made with the skill in 24 of 24 comparisons of app screens and in 14 of 16 comparisons of product pages. The test was small, the judges were AI, and some wording changed after the runs, so treat this as a good sign and not as proof.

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
