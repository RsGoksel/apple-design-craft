# Apple-style interfaces on the web

Contents: [Compositions](#compositions) · [Anatomy](#anatomy) · [Phone](#phone) · [Signs of a generic web page](#signs-of-a-generic-web-page) · [Product page](#product-page) · [App Store Connect look](#app-store-connect-look) · [CSS notes](#css-notes)

Pixel values here are project recommendations or observations. Apple does not publish a web standard. Class names in `code` are from [../assets/kit.css](../assets/kit.css).

## Compositions

Choose by what people do, before drawing anything.

| People… | Compose it as | Like |
| --- | --- | --- |
| Go through items and change a few values | Sidebar, list or table with a selected row, **inspector** at the trailing side | Reminders, Finder, Numbers |
| Read or work on one item for a while | Sidebar, narrow list column, wide detail | Mail, Notes |
| Recognize items by picture | Sidebar, grid of covers or photos with a short caption, detail on click | Photos, Books |
| Set preferences | List of categories, one centered column of grouped rows, about 640px | System Settings |
| Plan over time | Day, week, or month as the main view, with a `.popover` beside the selected event that leaves the event and the column headings visible | Calendar |
| Check how things are going | One or two charts that answer a question, then the list behind them | Health, Screen Time |
| Write or draw | The document fills the window, tools in a toolbar, options in an inspector | Pages, Freeform |
| Do one short thing | A single sheet | Any share or add sheet |

Starting choices for new Apple-inspired apps (adapt to the task; these are not universal HIG rules):

- With one or two peer views, consider a title and segmented control instead of a permanent sidebar. Keep navigation when it represents destinations or a hierarchy.
- A **sheet** can suit short creation tasks; an inspector or detail can suit item editing. Save as people type only when the data layer supports it and failures can be recovered. Use explicit Save/Cancel for transactional changes, lengthy entry, or publication. Show "Saved" only after a successful write.
- An overview is not a row of four statistic cards. Show what needs attention now, in words people can act on ("2 books are waiting for a cover"), and link each to its place.
- Nothing selected: hide the inspector so the list gets the room, or show a short line in a permanent detail column. Do not leave a column of empty fields.

## Anatomy

**Sidebar** (`.sidebar`, `.nav-item`). The kit uses a light gray panel that floats 8px inside the window with its own rounded corners. Icon and label rows about 32px high under small gray headings. Icons take the accent color. The current row is a soft gray rounded fill, not a colored bar. Counts are plain gray numbers at the trailing edge. Avoid decorative logo/profile blocks. A product may need account controls; place them deliberately. Use the dark appearance tokens when appropriate.

**Toolbar** (`.toolbar`, `.capsule`). It has no box and no border. Title and a short count lead. Search and actions trail. Related icon buttons share one white capsule with a faint shadow, a lone icon sits in a circle, and the one prominent action is a filled capsule at the end. Content scrolls under a soft fade.

**Buttons** (`.button`). The kit uses capsules about 34px high and a filled main action. These are project choices; use the reference or existing components when they differ.

**Filters** (`.segmented`, `.menu`). A segmented control for two to five views of the same list, with a white pill in a gray track. More options go in a menu behind one button, with a checkmark on the current choice. Avoid a row of dropdowns above the table.

**Rows** (`.table`, `.status`). A thumbnail or none, a semibold name, a gray second line, then one or two columns that matter. About 44 to 56px high with hairline separators, sentence-case headers, no zebra, no vertical lines, no box around the table. The selected row is a rounded tint. Status is a small dot with a word, not a filled badge. Row actions appear in the inspector or a menu, not as buttons repeated on every row.

**Grouped form** (`.group`, `.row`, `.value`, `.switch`). White rounded groups on a light gray background. Label at the leading edge, value at the trailing edge, hairline between rows. Choices show their value with an up-down chevron. A long text gets a `.row.stacked` of its own. Rows that can be edited tint on hover, so a value does not look read-only. An explanation goes under the group in small gray text. A destructive action is red text alone in the last group.

**Sheet** (`.sheet`). Rounded about 26px, light gray, with a centered title. A round ✕ leads and a round filled ✓ trails, or text buttons when the action needs a name, such as "Send". Grouped rows below. Keep actions reachable when content or text grows; allow scrolling and use an explicit footer when the task needs one.

**Alert** (`.alert`). Small, with a title that names the thing ("Delete “Brompton C Line”?"), one sentence, and two equal capsules.

**Type.** System font. 14px interface text on desktop and 17px on phones. Window title 16px semibold. Large titles of 28 to 34px only at the top of a scrolling page. Hierarchy comes from weight and gray, not from many sizes. Avoid decorative uppercase labels with wide tracking in a new app; preserve them when matching a reference such as App Store Connect.

**Corners can be concentric.** For visibly nested shapes, the kit starts with inner radius = outer radius minus the gap; clamp to a sensible nonnegative value. This is a geometric heuristic, not an Apple-wide requirement. A 26px window with an 8px gap holds an 18px panel, which holds 10px rows.

## Phone

- For a few top-level destinations, the sidebar can become a floating tab bar capsule (`.tabbar`) with up to five sections. Preserve a larger hierarchy through an appropriate compact navigation pattern. The selected tab is a soft pill with an accent icon. Search may sit beside it as a separate circle.
- A large title starts the page. Search and the segmented control sit under it. Add is a round + at the top trailing corner.
- Rows stack to two lines: name and key value, then status and date. Nothing scrolls sideways.
- The kit presents its short inspector as a bottom sheet on phones. A longer editor may need a full detail page with a clear route back. Preserve the draft and selection when changing layout.
- Every function on the wide layout can still be reached.

## Signs of a generic web page

Use these as design questions for a new Apple-inspired app, not automatic replacements in reference recreation, an existing system, or a task that benefits from the current pattern.

| If you see | Change it to |
| --- | --- |
| A short item edit unnecessarily loses the list context | Consider an inspector or detail column; keep a dedicated page for long tasks |
| Compact preferences look like a lengthy entry form | Consider grouped rows with label and trailing value; keep visible labeled fields for substantial entry |
| Select styling conflicts with the chosen visual system | Style a native select; build a custom menu only when its keyboard and focus behavior are implemented |
| Sidebar flush to the edge with a border line | Floating rounded panel |
| Top bar with a border, breadcrumb, avatar, and bell | Title, search, capsules; no account decoration |
| Four statistic cards in a row | What needs attention, or one chart |
| Colored badges on every row | Dot and word |
| Edit and Delete buttons on every row | Select the row; actions in the inspector or a menu |
| Cards with border and shadow around everything | Whitespace and hairlines; gray background only behind forms |
| Corners of 6 to 8px on everything | Capsules for controls, 14 to 26px for containers |
| Icons in colored rounded squares as decoration | Plain line icons, or the content's own image |
| Frosted glass on content cards, purple gradients | Opaque content, neutral background |
| Welcome heading, emoji, helper text everywhere | Start with the content |
| Save button far from the fields it saves | Keep an explicit Save near the edited group, or use honest recoverable autosave when supported |

## Product page

For launches and marketing. Do not use the app kit's sidebar or forms here; its tokens and buttons still work.

**Plan the main visual.** Many Apple product pages lead with one strong visual. Choose an asset that explains this product and fits the available time and tools; a simple truthful interface preview is better than a costly unrelated render. Choose the strongest suitable source you have:

1. **Real photos or screenshots**, if they exist.
2. **An image generator**, if you have one: a studio shot on a plain backdrop, one soft light source, no text in the image.
3. **A 3D render that you bake to an image**, only when a suitable renderer, product geometry, and a need for it exist. Do not add a rendering toolchain for an ordinary UI request. For a physical product, model it from simple shapes and render it with real light: a path tracer or ray marcher in WebGL or a script, with physical materials, large soft lights, contact shadows, and slight grain. Let it converge at twice the display size, save the frame as WebP or PNG, and embed that, so the page loads an image and not a renderer. Look at the edges at full size: jagged outlines, speckles, or streaks in reflections mean it needs more samples.
4. **The real interface**, for software: build an actual working screen of the product with believable content, at full quality, inside a plain device frame. This is a second small design job, so follow the app parts of this file for it.
5. **Vector drawing** only for subjects that are flat by nature, such as an icon or a diagram. Gradients on SVG shapes read as clip art when the subject is metal, glass, wood, or fabric.

Tell the person when a picture is generated or rendered, so they can replace it before launch.

**Hero.** One image, the name, one sentence, one action. The image sits in a calm setting of one color family, and the page background and the top bar continue that color, so there is no seam or white strip above a dark scene. Leave a lot of empty space. The headline is about `clamp(2.75rem, 8vw, 6rem)`, weight 600 to 700, tracking about -0.02em. Check that light in the picture falls off softly, with no hard edge.

**Sections.** Each makes one point with a short headline, one or two plain sentences, and one visual of its own. Do not repeat the hero picture small. Good second visuals are a close crop that shows the material, the product in the dark, the product at real scale, or a number people can play with, such as a slider for how long a charge lasts. Change the scale and the background between sections: full width, then a pair of tiles, then a quiet statement.

**Text.** Section headlines 40 to 64px, supporting text 19 to 24px in gray. Sentence case. No small uppercase label with wide letter spacing above headlines, no row of icons with captions, no feature card grid. Use a tile grid only for several equal facts, with tiles of about 28px radius and the visual cropped by the tile edge. End with a plain specification list.

**Actions.** Make the main next step visually clear; a filled capsule and a secondary text link are a useful starting point. A slim sticky bar holds the name, the price, and the action. The button says what it does ("Buy", not just the price), and the price is next to it at every point on the page.

**Honesty.** Use only facts you were given. Do not invent reviews, customers, awards, or figures. Do not reuse Apple's product names, photography, logo, or page copy.

**Motion.** It follows scroll or marks a change of state, uses `transform` and `opacity`, and never hides text until a script runs. With reduced motion, show the final state.

## App Store Connect look

Only when someone asks for App Store Connect itself. It is an older, denser web style and does not look like Apple's current apps. Observed at 1440px width in late 2026: 13px body text on an 18px line, 24px bold page title, 12px uppercase table headers, 51px rows with hairlines, a flat 225px sidebar, 28px controls with 3 to 4px corners, one blue for links and actions, and Save at the top right, disabled until something changes. White page, no cards, no shadows. Its 12px `#888` text is only 3.5:1 on white. For new work, use `#6e6e73` or darker. For exact reproduction, keep the reference and report the contrast concern separately unless the user authorizes a change.

## CSS notes

- Use the system stack: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`. Set sizes in `rem`.
- CSS can imitate a translucent bar. It cannot reproduce Liquid Glass, which refracts and adapts, so do not call it that. Do not nest one `backdrop-filter` inside another. Use primary text on glass, because gray can fall below 4.5:1 when dark content passes under it.
- Give sections `scroll-margin-top` of at least the bar's height, so a link never lands with its headline under the bar.
- A sticky element follows its nearest scrolling ancestor. An unintended `overflow: hidden/auto` ancestor can make it appear not to stick; inspect the scroll container rather than adding a larger z-index.
- The kit leaves form rows without outlines because the row, its label, and its value identify the control. `prefers-contrast: more` strengthens the lines. If a strict WCAG audit is required, or a field stands outside a group, give it a visible fill or an edge of 3:1.
- Prefer `<dialog>` with `showModal()` for modal sheets and alerts; supply an accessible name, appropriate initial focus, dismissal, and focus return. The `popover` attribute handles light dismissal for nonmodal popovers; it does not provide menu arrow-key behavior or trap focus. Prefer native selects unless a custom menu is justified and fully implemented.
- Browser `time` and `date` fields follow the browser's language, so a Turkish page can show "10:00 AM". Where the format matters, use a `.value` select or a text field with your own parsing.
- Set `lang`. In Turkish, `text-transform: uppercase` needs `lang="tr"`. Title Case for buttons is an English convention; use sentence case in Turkish and most other languages.
- Follow `prefers-color-scheme`. Keep an existing product theme preference; do not add a switch solely for a styling demo.
- Mobile browser behavior matters: prefer `dvh` for viewport-height shells, account for safe areas on edge-to-edge screens, and keep editable input text at least 16px where iOS auto-zoom is a concern. Do not disable pinch zoom. Treat hover effects as enhancement with `(hover: hover)`; essential actions must work by touch and keyboard.
- Direct manipulation should respond immediately and be interruptible. If adding draggable sheets or custom gestures, use pointer capture, handle cancellation, and preserve a non-gesture action. Use springs only when the interaction benefits from them; ordinary controls do not need a motion dependency. See [Motion](https://developer.apple.com/design/human-interface-guidelines/motion).
