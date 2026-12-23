# Reviewing a screen

Review the running interface where possible, not only the code or a screenshot. Name the platform and surface first, because the same choice can be right on a Mac and wrong on a phone.

## How to report

Lead with what stops people from finishing the task. For each finding give:

1. **Where:** file and line, or the element on screen.
2. **What happens** to the person using it.
3. **Fix:** the smallest change that solves it.
4. **Basis:** the HIG page, a WCAG criterion, or "design judgment". Keep these apart, so an opinion is not mistaken for a rule.

Order by impact: blocks the task, causes errors or excludes people, adds friction, polish. Merge findings that share a cause, and leave out polish while tasks are still blocked. List broken features, security holes, and data loss too, under their own heading, because they are not HIG matters but the person needs to know. Say what already works if a redesign might lose it. Do not change code unless asked to.

## Checklist

Skip what does not apply.

**Task and structure**
- The purpose and the main action are clear within a few seconds.
- Content is ordered by importance, and related things are grouped.
- The current location and the way back are visible.
- Each modal is short, justified, and has a clear exit.

**Visual system**
- One or two prominent actions. Accent color appears only on interactive or selected things.
- Type sizes, weights, and radii come from a small set.
- Translucent material appears only on bars and floating controls.
- Both appearances were designed, not just inverted.

**Adaptation**
- Narrow and wide layouts keep every function.
- Long words, translations, and 200% text do not clip or overlap.
- Nothing scrolls sideways except things meant to, such as a wide table.

**Access and input**
- The main task works with the keyboard alone, and focus is always visible.
- Text contrast is at least 4.5:1, or 3:1 when large. Icons, focus rings, and whatever is needed to recognize a control reach 3:1.
- Targets suit the input: about 44 for touch, 28 or more for a pointer.
- Icon-only controls have names. Fields have visible labels.
- Color, sound, hover, or a gesture is never the only way.
- Reduced motion and reduced transparency still make sense.

**States and recovery**
- Loading, empty, no results, error, and done all exist.
- Errors sit beside the problem, explain the fix, and keep the input.
- Routine deletion can be undone. Irreversible loss is confirmed with specific button labels.
- A setting that deletes data, such as a shorter retention period, says what will be lost before it applies.

**Words and trust**
- Buttons name their result. Terms are consistent.
- Permission, sign-up, and extra data are requested when needed, with a reason.
- Prices, periods, and cancellation are clear before purchase.
