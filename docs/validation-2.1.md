# Version 2.1 validation

Date: **23 December 2026**. This records functional regression checks and two independent forward tasks. It does not measure a preference improvement over version 2.0 or establish HIG/WCAG conformance.

## Component kit and contrast checker

- **79 browser assertions passed**, Playwright 1.66.1 with Chromium 161.0.8219.4 on macOS.
- Widths: 320, 390, 760, 761, 900, 1100, 1101, and 1280 CSS px; light/dark, phone and desktop 200% root text, normal/reduced motion.
- Covered keyboard row selection, responsive search synchronization, native dialog modality/background blocking/Escape/focus return, popover focus, validation/reset, per-item switch state, add/delete, and Undo after later edits/additions.
- No uncaught browser runtime errors in these scenarios. Screenshots of the phone and intermediate inspector were visually inspected.
- **7 Python tests passed**, including compositing, CLI failure codes, and an intermediate-background counterexample to the old black/white endpoint assumption.
- The old 2.0 kit failed the first keyboard-focus assertion of the new browser test. This establishes that regression check's relevance, not that every new assertion failed before.
- Skill Creator's `quick_validate.py` passed. Local Markdown targets and plugin metadata were checked, along with `git diff --check`.

Reproduce from the repo root (Python 3 and Node.js required):

```sh
python3 -m unittest discover -s tests -p 'test_*.py'
npm install --prefix /tmp/apple-design-craft-qa playwright@1.66.1
/tmp/apple-design-craft-qa/node_modules/.bin/playwright install chromium --only-shell
NODE_PATH=/tmp/apple-design-craft-qa/node_modules node tests/kit.browser.cjs
```

Set `KIT_ARTIFACTS=/tmp/kit-artifacts` to retain kit screenshots. The tests load local HTML; no application accounts or external records are changed.

## Independent forward tasks

The agents received the skill path, a realistic request, and only the task's raw inputs. They were not given the audit's suspected failures or an expected answer. These were working-draft probes, not a frozen randomized experiment. Generated examples and recorded checks are retained under [evaluations/2.1](../evaluations/2.1/README.md).

1. **Author registration:** a Turkish standalone page, conditional IBAN, explicit Save/Cancel, adjacent errors, retained input, and phone support. This checks whether a long form can follow its task instead of being forced into the kit's list/inspector or autosave pattern.
2. **Reference recreation:** an original synthetic App Console screenshot at 1280×800, with editable fields and Save feedback. The agent received the PNG, not its generating HTML. This checks whether the supplied flat reference takes priority over the kit's current macOS-inspired appearance.

Detailed results and limitations are in the archived task reports. Both packaged examples were then copied to a different temporary directory: a clean `npm ci` and all 25 author checks passed with bundled Chromium 161.0.8219.4, and all 18 reference assertions passed again. This checks tool/path portability; it is not an additional independent task or a different browser engine. Neither task had a skill-free baseline or human preference judge.

## Limits

Browser layout emulation is not real iPhone testing. Safari, Firefox, VoiceOver, native SwiftUI compilation, and a complete accessibility audit were not run. The registration example uses local browser storage rather than a backend. The reference task covers the supplied desktop state; it does not establish all hidden states or cross-platform pixel identity. Visual spot checks were by an agent, not a human panel.

The historical 24/24 and 14/16 ratings belong to the earlier iterative development exercise described in [evaluation.md](evaluation.md). They are not results for this revision.
