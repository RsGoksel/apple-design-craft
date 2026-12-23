# Independent forward check — Apple Design Craft

Date: 2026-12-23. This is a task completion check of the installed skill, with no old-skill baseline or preference comparison.

## Request and result

Built a Turkish author-registration page for a small publisher as `index.html`. It opens directly as one standalone file, with no application dependencies or network requests. Includes name, email, phone, country suggestions/free entry, address, optional biography, royalty payment selection, bank-only IBAN, adjacent validation, Save and Cancel, and preserved input.

Save actually writes a local browser record before confirming success. The page explicitly says the data is not sent to the publisher. Drafts survive reload. Cancel offers continued editing, pausing with a retained draft, or discarding changes and restoring the previous saved record. Local-write failure keeps all input and offers retry.

## What the skill changed in my decisions

Read `SKILL.md`, `references/web.md`, `components.md`, `foundations.md`, `hig-index.md`, and relevant tokens/form/modal behavior in `assets/kit.css` and `kit.html`; viewed both kit screenshots. Read official [Entering data](https://developer.apple.com/design/human-interface-guidelines/entering-data.md) and [Text fields](https://developer.apple.com/design/human-interface-guidelines/text-fields.md).

The skill led to a dedicated centered page for a long task, rather than copying the kit's table/inspector; stacked persistent labels with visible entry boundaries; three grouped sections; system typography, neutral surfaces, modest capsule actions, automatic dark appearance, 44px controls; native select/dialog behavior; field-level errors, explicit transactions, truthful local saving, draft recovery, and a render/fix/recheck pass. These are design choices informed by the references, not a full HIG/WCAG conformance finding.

## Concrete verification

`verify.mjs` runs Playwright. The actual run used headless Brave/Chromium 159.0.8154.107 on macOS, Node v26.13.1, Playwright 1.66.1. `checks.json` and `browser-environment.json` record results/environment.

Checks passed: empty-submit errors/focus; conditional required IBAN; invalid IBAN blocks save while preserving fields; switching payment retains IBAN; draft and saved-record reload; successful local write before success feedback; native modal initial focus, inactive background, Tab cycle, Escape and focus return; pause/resume and confirmed discard; no horizontal overflow at 1280, 768, 390 and 320px; visible 390px controls at least 44px high; 200% root text at 320px; dark/increased-contrast/reduced-motion rendering; long content retention; simulated storage failure; no uncaught page exceptions.

Inspected rendered desktop, filled/invalid phone, Cancel dialog, 200% text and dark screenshots. The initial native dialog allowed Tab into browser chrome before returning to its first control; added an explicit first/last Tab cycle and rechecked. The first full-page screenshot after resizing captured an unstable intermediate paint; added a two-frame/120ms settle before evidence capture. These were implementation/verification fixes, not proof of a skill defect.

Contrast script checks pass for sampled small-text pairs at 4.5:1 and control edges/focus colors at 3:1 (`contrast-text.txt`, `contrast-controls.txt`). This is a sampled palette check, not an accessibility audit.

## Unclear instructions and limits

No blocking ambiguity. The composition table does not explicitly list lengthy registration pages, but the dedicated-page and long-form clauses resolve this clearly. The reference kit uses compact preference rows; the skill explicitly allows visible field boundaries for substantial entry, which was necessary here. Native `showModal()` inertness worked; its browser-chrome focus cycle needed a stricter interpretation to satisfy “contain focus.”

Not verified on a real iPhone, mobile Safari, VoiceOver/screen reader, a physical mobile keyboard, browser-level 200% zoom, or other engines. Narrow sizes are desktop Chromium viewport emulation; 200% means root font scaling. Persistence for direct `file:` pages can differ across browsers. No backend, server failure, publisher submission, real bank account ownership or country-specific IBAN-length validation is implemented or claimed. IBAN uses generic structure/checksum validation.

## Reproduce

Open `index.html` directly for the application. For automated evidence:

```sh
npm ci
npx playwright install chromium
node verify.mjs
```

Or use an installed Chromium-family browser:

```sh
BROWSER_EXECUTABLE_PATH='/path/to/browser' node verify.mjs
```

The checking script derives its directory from `import.meta.url`; it has no fixed temporary-directory or application path. Test dependencies are tooling only; `index.html` remains standalone. Archive `index.html`, `verify.mjs`, `package.json`, `package-lock.json`, the report/results/contrast files, and PNGs. Omit `node_modules` and `.npm-cache`.

## Screenshot evidence

- `desktop-empty.png`: 1280px initial page.
- `desktop-invalid-iban.png`, `desktop-saved.png`: entered validation/success states.
- `intermediate-768.png`: intermediate layout.
- `phone-filled.png`, `phone-invalid-iban.png`: 390px entered and adjacent-error states.
- `phone-dialog.png`: 390px native modal, viewport capture.
- `phone-320-text-200.png`: 320px, 200% root text.
- `phone-dark-contrast.png`: 390px dark, increased contrast, reduced motion.
- `phone-storage-error.png`: simulated local-write failure, values retained.
