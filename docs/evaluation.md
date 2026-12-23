# Evaluation and limits

## Historical visual development checks (2.0)

The original development artifacts were inspected on 23 December 2026. The reported arithmetic is supported, but the ratings are not independent experiments:

| Reported result | Actual sample |
| --- | --- |
| App screens: skill preferred in 24/24 ratings | 2 briefs (publisher panel, vet appointments) × 3 generators (Codex, Claude Opus, Claude Sonnet) = 6 pairs; each judged by 2 AI judges in both image orders |
| Product pages: skill preferred in 14/16 ratings | 2 briefs (lamp, timer) × 2 generators (Codex, Claude Opus) = 4 latest pairs; each judged by 2 AI judges in both orders |
| Codex app Apple-likeness: 5.625 without, 8.5 with | AI scores on that small app sample; not a human rating or task-completion measure |

The skill changed between rounds. An earlier Claude lamp run lost all four ratings; a revised run later won four against the earlier baseline. Some Codex app outputs were also rerun against existing baselines. These are iterative development comparisons, not a frozen, held-out benchmark. Image-order balancing reduces one bias but does not create independent samples.

Judges saw screenshots and short task descriptions, not a complete interactive product test. The capture script opened an item and captured views; it did not establish validation, keyboard support, persistence, or reliable CRUD. The public repository has the comparison image but does not include the original prompts, full generated outputs, raw judge records, or a reproducible historical run manifest. The underlying artifacts were local development files; their continued availability is not guaranteed.

The image in the README illustrates version 2.0. It is not an evaluation of 2.1 or a promise of visual identity.

## Evaluating changes

Keep functional checks separate from visual preference. For a new comparison:

1. Freeze the skill revision and retain the exact prompts, model/settings, tools, time/token budget, assets, and generated outputs. Use unseen briefs and the same conditions in both arms.
2. Test the full requested task: navigation, input, validation, save behavior, recovery, keyboard, responsive layouts, and appearance. Record what could not be run.
3. Capture comparable screenshots at recorded CSS viewport, appearance, state, and zoom. Compare the supplied reference when the task is recreation; otherwise use a stated visual rubric.
4. Randomize or counterbalance presentation order. Retain pair-level decisions and raw scores, including losses and failed runs. Do not count repeated judges/order swaps as distinct examples.
5. Have a person review visual quality. Report sample size, limitations, and functional failures alongside preference. A preference percentage does not establish HIG/WCAG conformance.

Version 2.1 validation is recorded in [validation-2.1.md](validation-2.1.md). No new claim that 2.1 is more Apple-like has been measured.
