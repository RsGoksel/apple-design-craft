# 2.1 forward-task artifacts

These two isolated tasks tested the 2.1 working draft. No skill-free baseline, human preference judging, or performance uplift was measured. See [validation](../../docs/validation-2.1.md) and the [historical evaluation limitations](../../docs/evaluation.md).

| Task | Output | Evidence |
| --- | --- | --- |
| [Author registration brief](author-registration/task.md) | [Standalone page](author-registration/index.html) · [desktop](author-registration/desktop-empty.png) · [phone](author-registration/phone-filled.png) | [Report](author-registration/REPORT.md), 25 checks; headless Brave/Chromium 159.0.8154.107 |
| [Reference recreation brief](reference-recreation/task.md) | [Standalone page](reference-recreation/index.html) · [reference](reference-recreation/reference.png) · [render](reference-recreation/render.png) · [overlay](reference-recreation/overlay.png) | [Report](reference-recreation/REPORT.md), 18 assertions; headless Chromium 161.0.8219.4 |

Both agents read the installed skill and only the task's allowed inputs, then implemented, rendered, and corrected their own results. The root agent inspected representative screenshots. The reference task revealed a scope ambiguity about checking extra viewports, so the final skill explicitly prioritizes the supplied viewport/states for reference recreation. These are development probes, not a frozen benchmark. The source hashes in [skill-manifest.json](skill-manifest.json) record the final packaged files, not a claim that every probe ran against byte-identical final text.

The pages are examples with synthetic data and local behavior, not production apps. Scripts require Playwright 1.66.1 as test tooling. The author task includes its own pinned package files; for the reference task, install Playwright using the commands in the validation document and run with `NODE_PATH=/tmp/apple-design-craft-qa/node_modules node check.cjs` from its directory. `node compare.cjs` generates diagnostic overlay/difference evidence. Re-running checks may overwrite their generated screenshots/results.
