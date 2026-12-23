# Apple Design Craft

An agent skill for designing, building, and reviewing interfaces in Apple's design language. One folder works in both **Claude Code** and **Codex**, and in other tools that support the [Agent Skills](https://agentskills.io) format.

[Türkçe](README.tr.md)

> Independent project. Not made, sponsored, or endorsed by Apple. It contains original guidance with links to Apple's public [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines), and no Apple fonts, symbols, stylesheets, or images.

## What it does

"Make it look like Apple" usually produces a giant headline and glass cards, even for a settings page. This skill makes the agent decide which kind of Apple interface is meant, then apply the rules for that kind:

- **Web apps, consoles, and product pages** each get their own layout, density, and type guidance.
- **Native apps** get platform priorities and SwiftUI habits that match the guidelines.
- **Reviews** separate HIG rules, WCAG criteria, and design judgment, so an opinion is not presented as a rule.

It also includes:

| File | Purpose |
| --- | --- |
| [`references/`](skills/apple-design-craft/references) | Foundations, components, web, platforms, review checklist |
| [`hig-index.md`](skills/apple-design-craft/references/hig-index.md) | The official page for each of 158 HIG topics |
| [`tokens.css`](skills/apple-design-craft/assets/tokens.css) | Starter CSS tokens: light, dark, more contrast, less transparency, less motion |
| [`contrast.py`](skills/apple-design-craft/scripts/contrast.py) | Contrast checker that handles text on translucent surfaces |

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

Sizes, colors, and rules were read from Apple's official pages in December 2026. The skill tells the agent to reopen the official page when an exact or current rule matters. The console measurements in `web.md` are observations of App Store Connect, not published Apple values.

Passing the checklist does not prove HIG or WCAG conformance, or App Review approval.

## License

[MIT](LICENSE). Apple, SwiftUI, SF Symbols, San Francisco, and other names are trademarks of Apple Inc.
