# Choosing components

Contents: [Navigation](#navigation) · [Presenting something](#presenting-something) · [Actions](#actions) · [Input](#input) · [Lists and tables](#lists-and-tables) · [States](#states) · [Interface text](#interface-text) · [Trust](#trust)

Each name links to its official page. The rules also work as behavior guidance for web equivalents.

## Navigation

| Need | Use | Limits |
| --- | --- | --- |
| Move between top-level sections | [Tab bar](https://developer.apple.com/design/human-interface-guidelines/tab-bars) | Navigation only, never actions. Label every tab, and keep tabs visible even when their content is empty. Avoid overflow tabs. |
| Many sections or a hierarchy | [Sidebar](https://developer.apple.com/design/human-interface-guidelines/sidebars) | At most two levels. On iPhone and iPad consider a tab bar first. |
| Work through items and their details | [Split view](https://developer.apple.com/design/human-interface-guidelines/split-views) | Keep the selected item highlighted. Collapse to one column when narrow. |
| Switch between related panes in one window | [Tab view](https://developer.apple.com/design/human-interface-guidelines/tab-views) | Six tabs at most. Controls affect only their own pane. |
| Switch a small view mode or filter | [Segmented control](https://developer.apple.com/design/human-interface-guidelines/segmented-controls) | No more than about five to seven segments on wide screens, five on iPhone. Text or icons, not a mix. |

## Presenting something

Start from the least disruptive option that works: in place, then popover, then sheet, then full screen. An alert is for problems, not for ordinary tasks.

| Need | Use | Limits |
| --- | --- | --- |
| A little information or a few controls tied to one element | [Popover](https://developer.apple.com/design/human-interface-guidelines/popovers) | One at a time, for wide layouts only. Save work if it closes by itself. Not for warnings. |
| A short, focused side task | [Sheet](https://developer.apple.com/design/human-interface-guidelines/sheets) | One at a time. Pair Done with Cancel. Confirm before discarding edits. |
| A long or immersive task | Full-screen [modal](https://developer.apple.com/design/human-interface-guidelines/modality) or its own page | Clear title and an obvious way out. |
| Choices about something the person just started | [Action sheet](https://developer.apple.com/design/human-interface-guidelines/action-sheets) | Four buttons at most, including Cancel. Destructive choice at the top and styled as such. |
| A critical problem that needs a decision | [Alert](https://developer.apple.com/design/human-interface-guidelines/alerts) | Not for information, not at launch, not for common actions that can be undone. |

Do not stack independent task sheets; return to the parent context between tasks. A confirmation alert for an action inside a modal needs separate care: keep the parent state, make only the top dialog interactive, and return focus if canceled. On the web, use `<dialog>` with `showModal()` for sheets and alerts, which supplies modal background blocking, focus containment, and Escape behavior in supporting browsers. Give it a label, choose appropriate initial focus, verify focus return, and test the actual browser. A nonmodal popover does not provide these modal guarantees.

For a destructive alert, name the specific thing ("Delete 128 recordings?") and use a specific action verb. Destructive style and default activation are separate decisions; Apple distinguishes an intentionally requested deletion from unexpected loss. The HIG puts Cancel on the leading side and the likely choice on the trailing side, and advises against making Cancel the default button. If people should stop and read, give the alert no default button. As a conservative choice for a custom web confirmation, open with focus on Cancel or the dialog itself and do not bind an unfocused destructive action to Return. This is a project safety choice, not a claim that native macOS alerts always focus Cancel.

## Actions

- [Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons): the label says what happens, starting with a verb ("Save Changes", not "OK"). Use one or two prominent buttons per view. Peer buttons share a size and differ in style.
- Destructive actions get the destructive style but never the primary role, even when they are the likely choice.
- Show progress inside the button for short waits, and change its label ("Checking out…").
- [Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars): three groups at most, the primary action at the trailing end, titles under about 15 characters. Decide what moves into the More menu as space shrinks.
- [Menus](https://developer.apple.com/design/human-interface-guidelines/menus): verbs first, related items together, one level of submenu. Add "…" when the command needs more input. Dim unavailable items instead of removing them, so people learn what exists.
- [Context menus](https://developer.apple.com/design/human-interface-guidelines/context-menus) are shortcuts. Everything in them must also be reachable elsewhere. Unlike regular menus, leave out items that do not apply.
- Mac apps: every toolbar command also appears in the menu bar, and standard shortcuts keep their meaning.

## Input

- Offer choices before asking for typing. Fill in sensible defaults.
- [Text fields](https://developer.apple.com/design/human-interface-guidelines/text-fields) keep a visible label. A placeholder disappears when typing starts, so it can only be a hint. Size the field to the expected answer.
- Validate when it helps: format errors on leaving the field, password rules while typing, everything on submit. Put the message beside the field.
- Use the right keyboard and autofill: `inputmode`, `autocomplete`, and `type` on the web.
- [Toggles](https://developer.apple.com/design/human-interface-guidelines/toggles) take effect at once, and switches belong in list rows. Use a checkbox when the choice is submitted with a form. Apple's default "on" color is green, and the accent color is a fine alternative. The "off" state needs a visible edge too.
- [Search](https://developer.apple.com/design/human-interface-guidelines/search-fields): show results while typing, start broad, then let people narrow. Say what can be searched. Provide a clear button.
- [Focus and selection](https://developer.apple.com/design/human-interface-guidelines/focus-and-selection) are different things. Use a ring for a focused field and a highlight for a selected row. Do not move focus unless the person acted.

## Lists and tables

Source: [Lists and tables](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables)

- Text-heavy items belong in rows. Use a grid for items people recognize by picture.
- Keep row text short. Let it wrap, or offer the full text, before cutting off something people need.
- Use noun headings, and sort when a heading is clicked. On the web, show the order with `aria-sort`.
- Align text to the leading edge and numbers to the trailing edge with `font-variant-numeric: tabular-nums`.

## States

Design these before polishing the filled state:

| State | Shows |
| --- | --- |
| Loading | Whatever is ready, at once. Real progress if it can be measured. The rest of the interface stays usable. |
| Empty | What belongs here and the action that creates it. |
| No results | The query, and how to widen it. |
| Error | What happened, how to fix it, and a retry, next to the problem. Keep what the person typed. |
| Done | Quiet confirmation in place. Save stronger feedback for significant actions. |
| Offline or no permission | What still works and how to restore the rest. |

Sources: [Loading](https://developer.apple.com/design/human-interface-guidelines/loading), [Feedback](https://developer.apple.com/design/human-interface-guidelines/feedback), [Undo and redo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo). On the web, announce changes with `role="status"`, or `role="alert"` for errors that need attention now.

## Interface text

Source: [Writing](https://developer.apple.com/design/human-interface-guidelines/writing)

- Put the important word first and cut the rest. Plain words, active voice, one term per concept.
- Errors say what to do and do not blame. "Enter a date after today" is better than "Invalid date".
- Drop "my" and "your" when the meaning is already clear.
- Choose one capitalization style and keep to it.
- Avoid "Oops", exclamation marks, and marketing language inside a tool.

## Trust

- Ask for [permission](https://developer.apple.com/design/human-interface-guidelines/privacy) when the feature needs it, and say what it is for. Never imitate a system prompt.
- Delay sign-up until it gives the person something. Make account deletion easy to find.
- Say when content comes from [generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai). Let people edit, undo, and retry, and confirm before it does something irreversible.
- For [purchases](https://developer.apple.com/design/human-interface-guidelines/apple-in-app-purchase), show the total price, the period, and how to cancel before the person commits.
