/**
 * 可访问性英文覆盖层
 * ---------------------------------------------------------------------------
 * 结构：{ 组件名: string[] }。
 * 覆盖粒度是整组：只有条目数与 content/a11y.ts 中文源一致时才整体采用英文，否则回退中文。
 * 覆盖层为空时行为与迁移前完全一致；按组件逐步补充。
 */
export const a11yEn: Record<string, string[]> = {
  "crm-contacts": [
    "Contacts, companies, deals, and tasks use semantic grids, checkboxes, and keyboard-focusable rows.",
    "Search, filters, the record panel, and task editor expose readable names and state feedback."
  ],
  "button": [
    "Icon-only buttons must provide an aria-label; decorative icons get aria-hidden.",
    "During loading, keep keyboard focus, mark unavailable with aria-disabled, and block duplicate submits.",
    "primary marks the page's main action — keep only one per screen; use danger for destructive actions.",
    "When asChild renders a link, the link itself must have readable text or an aria-label."
  ],
  "input": [
    "label and input are associated via htmlFor; the ids of description and error merge into aria-describedby so a screen reader reads the hint and error at once.",
    "When error is non-empty, set aria-invalid and announce immediately with role=\"alert\".",
    "Animated helper text is hidden from screen readers, with a visually hidden plain-text version to avoid double reading.",
    "Keyboard focus comes from foundation's :focus-visible; the field shows focus with border color only and draws no extra ring."
  ],
  "switch": [
    "The switch is a native button with role=\"switch\"; state is exposed via aria-checked and read as “on” or “off”.",
    "label is both the visible text and the accessible name; without a label you must provide an aria-label.",
    "Space toggles it; when disabled it is skipped in tab order; the knob and track stretch are visual feedback only and carry no state."
  ],
  "select": [
    "Roles and focus management for the trigger, list, and options come from the underlying dropdown primitive, so the keyboard can enter the menu directly.",
    "The real value renders in a visually hidden node, and the visible copy that scrolls with the value is hidden from screen readers so the same text is not read twice.",
    "The label is associated with the trigger via htmlFor, the hint via aria-describedby, and the selected item is read as “name, selected”.",
    "Arrow keys move between available options, Enter or Space confirms, Escape closes without changing the value, and typing a letter jumps to the first option starting with it."
  ],
  "dialog": [
    "The root is a Radix Dialog: on open, focus moves in and is trapped inside, background content is hidden from assistive tech, and focus returns to the trigger on close.",
    "The title is rendered by DialogTitle and used as the accessible name; the description is associated via DialogDescription; close with Escape or by clicking the overlay.",
    "Unmounts only after the closing animation ends; motion respects prefers-reduced-motion and keeps only a fade when reduced."
  ],
  "action-button": [
    "label is both the visible label and the accessible name; keep it short and describe the outcome of the action.",
    "During async execution the button keeps focus and is marked with aria-busy; on success the label updates in place.",
    "On failure it returns to the idle state and calls onActionError so the page can provide a readable failure message."
  ],
  "split-button": [
    "The primary action and the menu trigger are two focusable targets; the menu trigger needs a readable name.",
    "The menu supports Up/Down arrow keys, Home/End and Escape; after closing, focus returns to the trigger.",
    "The primary action and the menu share the disabled state; when disabled, neither can be operated."
  ],
  "button-group": [
    "The whole group needs label as its accessible name; each segment is an independent Tab stop.",
    "Horizontal groups use Left/Right arrow keys, vertical groups use Up/Down, and Home/End jump to the first and last.",
    "Icon-only segments must move the label into aria-label; don't rely on the tooltip alone."
  ],
  "floating-button-group": [
    "label is the toolbar's accessible name; arrow keys move focus following the arrangement direction.",
    "Icon-only items must keep a readable label; the Tooltip serves only as supplementary information.",
    "Express the pressed state with aria-pressed; don't rely on a background color change alone."
  ],
  "expanding-button-group": [
    "label is always the accessible name; expanding is only a visual change and does not change the screen reader name.",
    "Left/Right arrow keys and Home/End move between actions, and Enter/Space executes.",
    "doneLabel is for in-place confirmation; don't let the confirmation state be the only result description."
  ],
  "copy-button": [
    "When iconOnly, label must be provided as the button's accessible name.",
    "The Copied and failure messages must be perceivable by screen readers; don't just change the icon.",
    "Copying must be triggered by a user gesture; on failure keep the original text so it can be retried easily."
  ],
  "confirm-morph": [
    "When the confirmation opens, focus moves into Confirm; Escape cancels and returns to the rest button.",
    "Use the danger tone for destructive actions; when the result face offers Undo, Undo must be keyboard-triggerable.",
    "Express pending and result states with aria-busy and readable labels; don't rely on color alone."
  ],
  "action-swap": [
    "Enter/Space advances to the next state; the new state is perceived by screen readers through the label change.",
    "On async failure it shows failureLabel and keeps the original state, avoiding the interface pretending success.",
    "Use only for state switches that persist long-term; use action-button for one-off submission results."
  ],
  "icon-morph": [
    "The icon itself is hidden from screen readers; the outer button is responsible for aria-label and aria-pressed.",
    "Don't use the morph as the only state cue; always also update the accessible name or state.",
    "Under reduced motion, drop translation and rotation, keeping only the necessary fade."
  ],
  "textarea": [
    "A native textarea paired with a real label; the description and error ids are merged into aria-describedby.",
    "Errors set aria-invalid and are announced through a role=\"alert\" row.",
    "The animated text is hidden from screen readers, with a hidden plain-text version provided instead.",
    "Height is governed by rows and user resizing, with no auto-grow, so it never competes with keyboard interaction for layout."
  ],
  "password-field": [
    "The show/hide toggle is a native button with aria-pressed, whose label switches between “Show password” and “Hide password”.",
    "The description is linked via aria-describedby, and the password field always keeps a visible label.",
    "Set autoComplete to current-password or new-password so password managers work correctly.",
    "Toggling does not move focus; keyboard users can activate it with Enter or Space."
  ],
  "password-strength": [
    "The strength meter is role=\"meter\", with aria-valuenow from 0 to 4 and aria-valuetext using the current strength word.",
    "The rule list is linked to the input via aria-describedby, and errors also set aria-invalid.",
    "A role=\"status\" live region reads out the strength and the number of satisfied rules after each change.",
    "The show/hide toggle button uses aria-pressed and aria-controls, and its label stays stable."
  ],
  "search-field": [
    "A native type=\"search\" input paired with a real label.",
    "The clear button is named “Clear search”, and returns focus to the input when clicked.",
    "The search icon is hidden from screen readers; the clear button occupies a fixed slot, so its appearance does not change the input width."
  ],
  "expanding-search": [
    "The input is role=\"combobox\", with aria-expanded, aria-controls, aria-autocomplete=\"list\", and aria-activedescendant.",
    "The results list is role=\"listbox\" with role=\"option\" items and readable group headings; the result count and empty state are announced through a polite live region.",
    "Arrow keys cycle through the results, Enter selects, and Escape collapses back to the icon; once collapsed, the input is removed from the Tab order.",
    "The icon button has a readable name that also describes the search scope."
  ],
  "inline-edit": [
    "The rest-state text is a native button named “label: value”, focusable and recognized by screen readers as editable.",
    "The edit box has aria-label and aria-invalid; validation and save errors go into a polite live region and are linked via aria-describedby.",
    "Save progress and results are announced through role=\"status\", and both the save and cancel buttons have readable names.",
    "Enter or Space starts editing, Enter saves, Escape cancels, and tabbing away saves."
  ],
  "number-field": [
    "The input is role=\"spinbutton\", providing aria-valuenow, aria-valuemin, aria-valuemax, and an aria-valuetext that includes the prefix and suffix.",
    "Step buttons are named “Increase / Decrease + label” and are marked aria-disabled at a boundary rather than removing focus.",
    "Value changes are announced through a polite live region; reaching a boundary states which limit was hit, and the rolling digits themselves are hidden from screen readers.",
    "When the input exceeds a boundary, aria-invalid is set temporarily and the hint is added to aria-describedby; the hint is conveyed by text alone, not by color."
  ],
  "money-input": [
    "Amounts are stored in the smallest currency unit; the real input holds the value, the scrolling digits layer is hidden from screen readers, and autofill reads plain text.",
    "The input is role=\"spinbutton\", with aria-valuenow set to the major unit, aria-valuetext the full currency string, and bounds exposed when set.",
    "Range hints, descriptions, and errors are linked via aria-describedby; boundary, quick-add, and currency changes are announced through a polite live region.",
    "The currency menu is a listbox that uses aria-activedescendant to move the highlight and supports jumping by typing a code or name."
  ],
  "phone-input": [
    "The country search box is a combobox with options grouped into “Suggested” and “All countries”, moved via aria-activedescendant.",
    "The country button reads as “Country, <name> +<dial code>”; selecting a country, switches caused by pasting, and the result count are all announced politely.",
    "The number input is type=\"tel\" with autocomplete=\"tel\"; errors are linked via aria-describedby and presented with role=\"alert\" after blur.",
    "When the number length matches, it announces “valid number” and also gives visual feedback with a check icon."
  ],
  "scrub-input": [
    "The label is the input's real label; clicking it focuses and selects the value; icon labels must provide an aria-label.",
    "The input is role=\"spinbutton\", exposing aria-valuenow, finite bounds, and an aria-valuetext that reads percentages and angles as text.",
    "Unparseable input sets aria-invalid and keeps the previous value; the unit toggle button is named “Unit: <unit>, change unit”.",
    "Arrow keys step, Enter commits, Escape reverts the current input; Shift and Alt switch to coarse and fine adjustments respectively."
  ],
  "tag-input": [
    "Each tag's remove button is named “Remove <tag>”; adding, removing, selecting, and duplicates are all announced through a polite live region.",
    "Backspace at the start of the input first selects the last tag, then deletes it on the next press; the left and right arrow keys move selection between tags and the input.",
    "When the input loses focus, any uncommitted draft becomes a tag so no text is lost.",
    "Tags can be selected with the keyboard; the selected state is conveyed by both a ring and an aria state, without relying on color."
  ],
  "mention-input": [
    "The suggestion panel is a listbox with option items, following the cursor via aria-activedescendant; arrow keys move, Enter selects, Escape closes.",
    "A mention is a single token in the text, removed in one Backspace; the triggering and invalidation of @ and # stay consistent for screen readers.",
    "When submitOnEnter is enabled, Enter during IME composition does not submit by mistake.",
    "To use an external label, pass id and aria-label; serializeMentions lets the form restore the ids of mentioned objects after submission."
  ],
  "shortcut-recorder": [
    "The record button is a native button; while recording it conveys state with aria-pressed, and its name includes “label + spoken combination”.",
    "Keycaps inside the record button are hidden from screen readers; ShortcutKeys uses role=\"img\" with a spoken-form aria-label.",
    "Recording, results, conflicts, and clears are all announced through a polite live region, with the message line linked via aria-describedby.",
    "On conflict, two real buttons “Use anyway” and “Cancel” are offered; after choosing, focus returns to the record button; both Backspace and Delete clear it."
  ],
  "combobox": [
    "The input is role=\"combobox\" with aria-expanded, aria-controls, aria-autocomplete=\"list\", and aria-activedescendant.",
    "Options are role=\"option\" with aria-selected and aria-disabled; the list is named “<label> options”.",
    "When there are no results, a status row with role=\"status\" announces it; the clear button is named “Clear selection”.",
    "The up and down arrow keys cycle through available items, Enter selects, and Escape closes and discards the current keyword."
  ],
  "multi-select": [
    "The trigger has aria-haspopup=\"listbox\" and aria-expanded; its name is composed from the label and a hidden summary of the selected labels.",
    "The menu is a listbox with aria-multiselectable; options have aria-selected and aria-disabled. Enter toggles the current item and the menu stays open.",
    "The clear button is named “Clear selections”; visible chips are hidden from screen readers and announced through the summary instead, so they aren't repeated one by one.",
    "The up and down arrow keys cycle through available items, and Escape closes the menu while keeping focus on the trigger."
  ],
  "morph-select": [
    "When collapsed, the trigger is role=\"combobox\" with aria-haspopup=\"listbox\", aria-expanded, and aria-activedescendant pointing to the current item.",
    "When search is enabled, the search field takes over the combobox role and aria-autocomplete=\"list\", while the trigger becomes inert to avoid two controls with the same name.",
    "Options are role=\"option\" with aria-selected and aria-disabled; groups are role=\"group\" and named by their group heading.",
    "The number of search results and “no matches” are announced through a polite region; PageUp / PageDown jump eight items at a time, Home / End go to the first or last item, and Escape closes and returns focus to the trigger."
  ],
  "chip-group": [
    "The group is role=\"group\" with an aria-label; each chip is a native button expressing selection with aria-pressed.",
    "A roving tabindex makes Tab land on only one chip in the group; the arrow keys and Home / End move between chips.",
    "The “+N more” chip used for collapsing expresses its expanded state with aria-expanded; once expanded, the same arrow-key behavior continues.",
    "The check icon and decorative layers are hidden from screen readers; the selected state is conveyed by both aria-pressed and shape, not by color alone."
  ],
  "checkbox": [
    "The state supports aria-checked=\"mixed\" for indeterminate; the checkmark and dash morph are visual only, and the state is always conveyed through ARIA.",
    "The label is associated with the control via htmlFor and the description via aria-describedby, so screen readers announce them together.",
    "Space toggles the checkbox; the entire label area outside the box is clickable, and the hit area is independent of the visual size."
  ],
  "radio-group": [
    "The group is a fieldset with a legend, so screen readers announce the group name along with each option.",
    "Native input[type=radio] carries the semantics and keyboard behavior; the arrow keys move between options and select automatically.",
    "The highlight bar is only a visual layer; the selected state is determined by the input's checked value, and the description text is part of the option's label."
  ],
  "radio-cards": [
    "The container is role=\"radiogroup\"; cards are role=\"radio\" with aria-checked and aria-disabled, with a single Tab stop.",
    "The arrow keys move and select, and Space or Enter selects the current card; disabled cards are skipped, and disabledReason explains why.",
    "The selected outline ring and dot are hidden from screen readers; text such as the name and price is associated via aria-labelledby / aria-describedby."
  ],
  "segmented-control": [
    "The container is role=\"group\" with a label; each segment is a native button expressing selection with aria-pressed.",
    "The arrow keys, Home, and End move and select; only the selected segment is a Tab stop.",
    "When the options are wider than the container, the track scrolls horizontally, the selected option scrolls into view automatically, and the fade on both edges only indicates there is more content."
  ],
  "toggle-group": [
    "The group is role=\"radiogroup\" (single) or role=\"group\" (multiple) with a label, and there is a single Tab stop within the group.",
    "In single mode options are role=\"radio\" with aria-checked; in multiple mode they are buttons with aria-pressed.",
    "The arrow keys, Home, and End move between options, and Space or Enter toggles; options showing only an icon must provide a label."
  ],
  "rating": [
    "When editable, the star group is role=\"radiogroup\" with a label; when read-only, it becomes role=\"img\" and reads out the current value.",
    "The arrow keys move by one step, Backspace and Delete clear, and changes are announced through a polite region; a hidden input lets the value submit with the form.",
    "Star fills are a visual layer; the current value and the name of each star are provided via aria-label, not conveyed by graphics alone."
  ],
  "billing-toggle": [
    "The container is role=\"radiogroup\" with a label; each period is role=\"radio\" with aria-checked, with a single Tab stop.",
    "The arrow keys, Home, and End switch the period; Space and Enter also work.",
    "The rolling numbers are hidden from screen readers and the price is announced as plain text, so the new amount is always what gets read after switching."
  ],
  "drawer": [
    "The drawer is a side variant of the Radix Dialog: focus moves in and is trapped inside the panel, the background is inert, and focus returns to the trigger after closing.",
    "The title and description are associated by Radix; Escape, the close button, and dragging the panel out all go through the same exit animation, and the panel is only unmounted after the animation ends.",
    "Supports all four side directions and the container mode; under reduced motion the translate and shadow transitions are disabled, leaving only a fade-out."
  ],
  "bottom-sheet": [
    "The panel is backed by Radix Dialog, with a title and description providing the accessible name; focus moves in on open and cycles within the panel.",
    "The drag handle is a focusable slider: arrow keys switch between detents, Home/End jump to the lowest and highest detent, and aria-valuetext announces the current height.",
    "Escape behaves the same as the close button; under reduced motion the snapping and bounce are replaced with immediate positioning."
  ],
  "popover": [
    "Root, trigger, and content come from Radix Popover: focus moves into the content on open, Escape closes, and focus returns to the trigger after closing.",
    "The trigger has no press scale because Radix measures its position at open time; the panel plays enter and exit transitions based on data-state.",
    "The panel uses a border and shadow rather than color alone to convey layering; under reduced motion the translate and scale are removed."
  ],
  "hover-card": [
    "The trigger element must be focusable; hovering or keyboard focus opens the preview, Escape closes it, and the pointer can move into the card without closing it.",
    "On touch screens a tap toggles it; only one card is open at a time, the card content stays read-only, and actionable content should remain on the trigger element.",
    "The preview is linked to the trigger via aria-describedby; under reduced motion it only fades in and out, with no scaling or translation."
  ],
  "tooltip": [
    "The tooltip is backed by Radix Tooltip and associated with the trigger; hovering or focusing opens it, Escape closes it, and the trigger element must be focusable.",
    "When the text changes it cross-fades and springs to the new size, and the old text is only unmounted after the transition ends.",
    "Under reduced motion the translate and size spring are removed, keeping only the essential cross-fade."
  ],
  "share-access": [
    "The panel heading is Share “title” and serves as the accessible name; the invite input is a combobox, the suggestion list uses listbox/option semantics, arrow keys move, Enter or comma selects, and Backspace first marks then deletes.",
    "The member role menu is a radio group, and each member row has explicit role text; a removal can be undone within 5 seconds and restores the original position; People with access is followed by the count.",
    "General access toggles between “restricted” and “anyone with the link”, with both icon and text changing; the three states of copy link (copy, in progress, copied) are announced via aria-live."
  ],
  "confirm-popover": [
    "The trigger has aria-haspopup=\"dialog\"; when open, the card is presented with dialog semantics and focus moves into the confirmation input; on failure it becomes an alertdialog and focus is sent to the retry button.",
    "Confirmation requires typing the prompt word prefix, progress is announced via aria-live, and aria-busy marks the running state; Escape or an outside press cancels.",
    "Repeated submission is blocked while running, and failures are conveyed with both text and a shake; under reduced motion the shake becomes an immediate switch."
  ],
  "hold-to-confirm": [
    "Keyboard users complete it by holding Space or Enter, and releasing early rolls the action back.",
    "Leaving with Tab cancels the hold; do not use this component in place of a confirmation that needs to be read.",
    "label must state both the instruction and the action, for example “Hold to delete project”."
  ],
  "swipe-actions": [
    "The list is a ul with an aria-label and each row is an li; every row has a more-actions menu with the same name, so gestures are not the only entry point.",
    "Revealed action buttons are hidden from screen readers and removed from the Tab order; after a removal, focus moves to the adjacent row.",
    "Escape closes the open row; arrow keys move inside the menu and Enter or Space runs an action."
  ],
  "reactions": [
    "The reaction bar is role=\"group\" and each pill is a button with aria-pressed whose name includes the count and “includes you”.",
    "Count changes are announced through role=\"status\"; when a pill disappears, focus moves to the adjacent pill or the add button.",
    "The panel is role=\"toolbar\"; arrow keys and Home/End move, and Escape closes it and returns focus to the add button."
  ],
  "dropdown-menu": [
    "The trigger is a native button; Radix provides aria-haspopup, aria-expanded and the menuitem role for items.",
    "Radix handles the arrow keys and the Home/End jumps, and typing a letter jumps to an item by name; Escape closes the menu and returns focus to the trigger.",
    "Destructive items are colored via destructive, and their label should state the concrete outcome; disabled items are skipped by the keyboard.",
    "Highlighting is visual only, icons are hidden from screen readers, and the accessible name always comes from label."
  ],
  "context-menu": [
    "The target is a focusable region with aria-haspopup, aria-expanded and a readable name; Shift+F10 or the menu key opens it.",
    "The menu is role=\"menu\" and items are menuitem; on open focus enters the first available item, and on close it returns to the target.",
    "checked only shows a check icon and does not expose selection state to screen readers; put the state into the label text when needed.",
    "The target also responds to a tap, so do not wrap controls that already need click behavior."
  ],
  "user-menu": [
    "The trigger is labeled “Account menu, name” and adds the current status when it is shown; it has aria-haspopup and aria-expanded.",
    "Entries are menuitem; the theme and status switches are groups of menuitemradio with aria-checked, and the left and right arrows choose within a group.",
    "The arrow keys, the Home/End jumps and letter typeahead move between menu items; Escape and Tab close the menu and return focus to the avatar.",
    "During an async sign-out the pressed entry gets aria-busy, shortcut hints are hidden from screen readers, and the narrow-screen drawer closes via the overlay, a downward swipe or an outside click."
  ],
  "timeline": [
    "The root is a role=\"region\" with label; each date group is a role=\"heading\" at the level given by headingLevel, so screen readers can jump between dates by heading.",
    "Only rows with detail are buttons, with aria-expanded and aria-controls; the up and down arrow keys move between row buttons, Home and End jump to the ends, and Enter or Space expands the detail.",
    "Times are formatted with timeZone and locale and read out in one go, while the intermediate digits during hover or scrolling are aria-hidden; the title of a new event is written to role=\"status\" and announced starting with “New update:”.",
    "With maxHeight the scroll area adds no extra Tab stop and keyboard focus lands directly on the row buttons; when a new event arrives it scrolls to the latest one.",
    "Markers, connector lines and the expand chevron are decorative layers; under reduced motion the slide-in of new rows, the line drawing and the rolling digits complete instantly."
  ],
  "comment-thread": [
    "The whole discussion is a section with an aria-label and each comment is an article whose name reads out the author and the time; a deleted comment is read as “Deleted comment” and no longer exposes its body.",
    "Reaction buttons have aria-pressed and a name containing the emoji, the count and whether it is selected, while the emoji itself is aria-hidden; the toggle for collapsed replies has aria-expanded and shows participants through stacked avatars.",
    "When reply or edit opens, focus enters the input; the @ mention input is a combobox with aria-autocomplete=\"list\", aria-expanded, aria-controls and aria-activedescendant, the up and down arrows change candidates, Enter or Tab inserts, and Escape closes the candidates.",
    "In the input, ⌘ or Ctrl + Enter submits and Escape cancels the reply; Delete first expands a confirmation bar and puts focus on the confirm button, and Escape collapses it.",
    "After toggling Resolve or Reopen focus moves to the other button; under reduced motion comment expansion, input height, reaction shifts and rolling counts all complete instantly."
  ],
  "chat-thread": [
    "The message list is role=\"log\" with aria-live=\"polite\" and aria-relevant=\"additions\", so new messages are announced; each message is named by author and time.",
    "Enter sends and Shift+Enter inserts a newline in the input, and nothing is sent while an input method editor is composing; when there is no content the send button uses aria-disabled to keep focus instead of dropping it back to the page.",
    "Each message's reaction button has aria-pressed and a name containing the emoji and the count; the emoji picker is role=\"group\", arrow keys move, and Escape closes it and returns focus to the trigger button.",
    "Read receipts are role=\"img\" with a name listing who has read; sending, sent, delivered, read and failed all have text, failed messages include a Retry button, and color is never the only signal.",
    "The typing indicator and the “Jump to latest / n new messages” button provide both visible text and status announcements; under reduced motion scrolling, message entrance, avatar shifts and rolling counts complete instantly."
  ],
  "slider": [
    "Each thumb is a role=\"slider\" with aria-valuemin / aria-valuemax / aria-valuenow and a formatted aria-valuetext.",
    "Arrow keys move by one step, Shift plus arrow keys and PageUp / PageDown use the large step, and Home and End jump to either end.",
    "The value bubble and tick marks that appear while dragging are purely visual; screen readers read the value from the thumb itself.",
    "In range mode each thumb has its own accessible name, and the thumbs cannot cross each other."
  ],
  "elastic-slider": [
    "A single role=\"slider\" carries the semantics and keyboard handling, and the label is linked through aria-labelledby.",
    "Arrow keys, Shift plus arrow keys, PageUp / PageDown, Home and End behave like the native range input.",
    "Stretching past the ends and springing back are visual only; the value always stays clamped between min and max."
  ],
  "range-histogram-slider": [
    "Both thumbs are role=\"slider\", and aria-valuemin / aria-valuemax stop at the other thumb.",
    "The histogram bars and hit areas are hidden from screen readers; the value comes from the aria-valuetext of the thumb.",
    "Arrow keys move by one step, and Home and End go to the boundary each thumb is allowed to reach."
  ],
  "ruler-slider": [
    "The whole ruler is a single role=\"slider\" with aria-valuenow and an aria-valuetext that includes the unit.",
    "Arrow keys move one minor tick, Shift plus arrow keys and PageUp / PageDown move one major tick, and Home and End go to either end.",
    "Flick inertia only changes the visual resting point; the announced value is the tick value after snapping."
  ],
  "window-range": [
    "The container is a role=\"group\" with a label, and it holds three focusable role=\"slider\" elements: start, window and end.",
    "aria-valuemin / aria-valuemax of the start and end edges narrow according to minSpan and maxSpan; the window announces the “start to end” range.",
    "The chart, the border and the scrolling readouts are all hidden; values are announced by the three thumbs, and at the boundaries the keyboard gives visible feedback that the edge is blocked.",
    "Tab moves between start, window and end, arrow keys move a single edge or pan the whole window, and Home and End return to the ends of the domain."
  ],
  "lens-range": [
    "Both thumbs are role=\"slider\", each with a name, aria-valuemin / aria-valuemax and a formatted aria-valuetext.",
    "Preset labels are real buttons whose names include the reference value and the formatted number, so the keyboard can select them directly.",
    "Ticks and bubbles are visual layers; focusing a thumb magnifies the lens the same way, so keyboard and pointer get the same readout.",
    "The two thumbs cannot cross, and snapping to a preset never pulls a thumb past the other one.",
    "Arrow keys move exactly by the step and are not pulled back by preset magnetism; snapping to a preset gives the label a light pulse and a short vibration on touch devices."
  ],
  "calendar": [
    "The month grid is role=\"grid\", weekday rows form the header, days are gridcell, the selected date uses aria-selected, and unavailable dates use aria-disabled.",
    "Arrow keys move between dates, Home / End go to the start or end of the week, PageUp / PageDown change months, and Enter or Space selects.",
    "After changing months, focus returns to the cell for the same day; if that date does not exist it lands on the last day of the month, so focus is never lost to the page.",
    "The showToday button returns to the current month and selects today when allowed; today has its own marker and does not rely on color alone."
  ],
  "date-picker": [
    "The trigger is a native button with aria-haspopup=\"dialog\" and aria-expanded, named by the visible label.",
    "When expanded, focus moves into the month grid; Escape closes the panel and returns focus to the trigger, and clicking outside the panel closes it as well.",
    "The clear button is named “Clear date”, and the help text is linked to the trigger through aria-describedby.",
    "The date readout scrolling by segment is only visual; the accessible name is always the full date."
  ],
  "date-range-picker": [
    "The trigger is named by label, expands into role=\"dialog\", and returns focus to the trigger when closed.",
    "The panel holds two month grids: the range start, end, and in-between dates each have a selected state, so screen readers announce the full range.",
    "Presets are plain buttons that can be selected from the keyboard; Apply and Cancel are separate buttons, and unapplied changes are never committed.",
    "Escape closes the panel and discards the unapplied range without leaving focus on an unmounted element."
  ],
  "time-picker": [
    "The trigger has aria-haspopup=\"listbox\" and aria-expanded; the expanded list is role=\"listbox\" with options carrying aria-selected.",
    "Up and Down arrows plus Home / End move between times, Enter or Space selects, and Escape closes and returns focus.",
    "The display can be 12-hour, the accessible name includes AM / PM, and the stored value stays 24-hour.",
    "Scrolling in the input and list is purely visual; the current value is always available from aria-selected."
  ],
  "color-picker": [
    "The trigger is a button named by label that also shows the current color value, so state never relies on color alone.",
    "The saturation area is a focusable two-dimensional slider adjusted with arrow keys; hue and alpha are sliders with aria-valuetext, and Shift increases the step.",
    "The format toggle button includes the current format in its name, and the contrast reading states the grade in text rather than relying only on color.",
    "Saved colors can be added, applied, reordered, and removed, and every step has a readable name and a keyboard path."
  ],
  "emoji-picker": [
    "The grid is role=\"grid\", rows and gridcell are named by the emoji name, category headings are columnheader, and aria-rowcount and aria-rowindex are set.",
    "While searching, aria-activedescendant sits on the input; when the grid is focused it sits on the grid. The active row is always rendered, so the referenced element always exists.",
    "The result count and the “No matches” message are announced politely through role=\"status\"; the category bar is a toolbar with a single Tab stop, and the current category is marked with aria-current.",
    "The skin tone button opens a radiogroup with aria-expanded, and all six tones have names; Escape is only intercepted when it truly closes the skin tone menu or clears the search, so outer popovers are not closed by mistake.",
    "The preview row is hidden from screen readers; the emoji name is already provided by the grid cells, so it is not announced twice."
  ],
  "image-compare": [
    "The divider is a focusable role=\"slider\" with aria-label and aria-orientation, aria-valuemin of 0 and aria-valuemax of 100, and aria-valuenow plus aria-valuetext report the percentage of after revealed.",
    "Left and Right arrows step 1% in the handle direction and 10% with Shift held, vertical orientation uses Up and Down; PageUp and PageDown step 10%, Home reveals all of before and End reveals all of after, and double clicking the handle returns it to the middle.",
    "The side labels are an aria-hidden decorative layer, and readable text for images and videos comes from the before and after you pass in; cropping, handle position, and orientation changes are invisible to screen readers and expressed only through values.",
    "Pressing and dragging do not hijack page scrolling, and touch input resolves the horizontal gesture first; under reduced motion the divider tracks the pointer without spring rebound and orientation changes land immediately."
  ],
  "carousel": [
    "The root is a section with aria-roledescription=\"carousel\" and the label; the viewport is a focusable role=\"group\" named Slides, Left and Right arrows move between slides, and Home and End jump to the first or last.",
    "Each slide is role=\"tabpanel\" with aria-roledescription=\"slide\", and non-current slides are inert; indicators are tabs in a tablist where aria-selected marks the current one, roving tabindex keeps a single Tab stop, and aria-controls points at the matching panel.",
    "After a change, an aria-live=\"polite\" region announces “2 of 5”; the play button name toggles between Pause slide rotation and Start slide rotation, and the previous and next buttons use aria-disabled at the boundaries.",
    "Autoplay pauses on hover, focus entering, dragging, leaving the viewport, or the tab being hidden; under reduced motion autoplay does not start and the playback controls are not rendered.",
    "Readable text inside slides comes from the consumer and the component does not duplicate it; drag and zoom are only visual cues, and every state change is expressed through announcements and aria-selected."
  ],
  "card-stack": [
    "The stage is role=\"group\" with aria-roledescription=\"card stack\" and the label, and hidden instructions describe dragging, arrow keys, and undo; the whole stack takes up a single Tab stop.",
    "Left and Right arrows match Pass and Keep, and Backspace or ⌘, Ctrl + Z undoes the last step; the top card is a role=\"group\" with a readable name taken from getLabel.",
    "The three action buttons use aria-disabled when the stack is exhausted or there is no history to undo, and focus stays on the button; results, undo, and empty state messages are written into role=\"status\".",
    "Stamps, shadows, tilt, and card offset are hidden from screen readers; the empty state is rendered by renderEmpty and includes a button that puts all cards back.",
    "Under reduced motion swiping becomes a fade, and undo and return skip rotation, while the key and button paths stay the same."
  ],
  "rich-text-editor": [
    "The editing surface is role=\"textbox\" with aria-multiline, an aria-label, and aria-readonly when read-only; keyboard focus uses the shared focus ring from foundation.",
    "The slash menu is role=\"listbox\", attached to the editing surface through aria-controls and aria-activedescendant; ↑↓ to move, Enter/Tab to insert, Esc to close.",
    "The selection overlay is role=\"toolbar\"; each format button expresses its state with aria-pressed and carries its shortcut in the title; Alt+F10 enters the overlay, arrow keys move, Esc returns to the body.",
    "Formatting, link and undo results are announced politely through role=\"status\", so screen readers do not depend on the visual state of the buttons alone."
  ],
  "signature-pad": [
    "The drawing area is a focusable role=\"img\" whose aria-roledescription is signature pad; its name includes the current stroke count, and the shortcuts are linked through aria-describedby to visually hidden instructions.",
    "Ink color and stroke width are two radiogroups; arrow keys switch within a group, and the selected option keeps the single tab stop.",
    "Undo, redo, replay, clear and export are buttons with aria-label, and the disabled state uses the native disabled attribute; both clear and replay can be restored with undo.",
    "Add, undo, redo, clear, export and replay results are announced through aria-live=\"polite\"."
  ],
  "file-dropzone": [
    "The drop area is a native button; Enter and Space open the system picker, and the hidden file input is removed from the tab order.",
    "Rows that are uploading express progress with role=\"progressbar\" and aria-valuenow, and the names of the remove and retry buttons include the file name.",
    "Adds, completions and failures are announced politely through role=\"status\"; rejection reasons such as type and size use role=\"alert\".",
    "Within the list, ↑↓ move focus between the same action on adjacent rows, Delete and Backspace remove the current row, and after removal focus lands on the adjacent row rather than the top of the page."
  ],
  "avatar-upload": [
    "The whole group is named by label, and the avatar button is named “Upload avatar” or “Change avatar”; when there is no photo the initials are hidden from screen readers because the name already conveys identity.",
    "When cropping opens, focus moves into the cropping stage, a focusable group whose name includes the current zoom level; arrow keys move, plus and minus zoom, 0 resets, Enter saves and Esc cancels; focus returns to the upload button after save, cancel or remove.",
    "The zoom slider is a native range with aria-valuetext giving a percentage, flanked by “Zoom out” and “Zoom in” buttons.",
    "Errors, upload in progress, photo updated and photo removed are announced through a polite live region, with progress updated in whole percentages; errors also carry an icon and one actionable sentence."
  ],
  "tabs": [
    "The tab list, tabs and panels carry role=\"tablist\", role=\"tab\" and role=\"tabpanel\"; the selected state uses aria-selected, and panels are linked to tabs through aria-controls.",
    "Left and right arrow keys move between tabs and activate them, Home/End jump to the first and last, and Tab moves from the tab list into the current panel; when tabs overflow, buttons named “Scroll tabs left” and “Scroll tabs right” appear on either side.",
    "TabsList must provide an aria-label describing what object this set of views belongs to, otherwise screen readers only announce “tab list”.",
    "During a switch the leaving panel is set to inert so it cannot steal focus; with reduced motion only a cross fade remains and the height is not animated."
  ],
  "breadcrumb": [
    "The whole thing is a nav landmark with an aria-label plus an ordered list, so the order of the path is visible to screen readers.",
    "The last item is a span with aria-current=\"page\" and is never rendered as a link; the separator arrows are aria-hidden.",
    "Levels that only have onClick render as native buttons, triggered by both Enter and Space, and stay in the same tab order as links.",
    "Long paths are allowed to wrap, while a single level does not wrap; the component does not truncate long paths, so collapse them in the consuming app if needed."
  ],
  "pagination": [
    "The whole thing is a nav landmark with a label; page buttons are named “Page N” and the current page carries aria-current=\"page\".",
    "On the first and last pages the previous and next buttons are disabled rather than removed, so their position never shifts.",
    "Only five page numbers are rendered for any page count, so the tab order stays predictable; when the container narrows the row wraps instead of squeezing the buttons.",
    "The current page marker is purely visual and aria-hidden; screen readers rely on aria-current to determine position."
  ],
  "mega-menu-morph": [
    "The header is a nav landmark with a label; triggers of menus are buttons with aria-expanded and aria-controls, plain sections are links, and the current section carries aria-current=\"page\".",
    "The menu uses disclosure navigation rather than role=\"menu\": links stay links, Tab moves from the trigger into the menu, and the menu closes when focus leaves the header.",
    "The measurement copy, the highlight bar that follows the pointer, the caret, the footer band and the safety triangle layer are hidden from assistive technology, and the measurement copy is also inert.",
    "The collapsed state uses a menu button with aria-expanded and aria-controls whose name switches between “Open menu” and “Close menu”; sections inside the panel are accordion buttons that control labeled regions.",
    "The current section is marked with aria-current or at the name level, not by the accent line alone; pointer focus draws no ring, and keyboard focus uses the shared focus ring."
  ],
  "toc-progress": [
    "The list is a nav landmark named by its title plus native anchors, so navigation still works before hydration; the current heading carries aria-current=\"location\".",
    "Read, current and unread headings differ in text contrast, so color is not the only cue.",
    "After a heading is selected, the target heading receives tabindex=\"-1\" and is focused with preventScroll, so keyboard focus and screen readers land where the article scrolled to.",
    "The polyline, fill and marker are a single hidden SVG; the remaining reading time is only text next to the title and is not announced on every change."
  ],
  "accordion": [
    "Each heading is rendered by the accordion primitive as a button with aria-expanded and aria-controls; only one panel is expanded at a time.",
    "Collapsed panels are removed from the accessibility tree after the collapse animation ends; arrow keys move between headings, Home/End jump to the first and last, Enter/Space expand or collapse.",
    "Under reduced motion, height and opacity change in one step, keeping only the necessary state change."
  ],
  "expandable-card": [
    "The title area is a button with aria-expanded and aria-controls; Enter/Space toggles expansion.",
    "When collapsed, the panel is marked inert so its contents cannot be focused or read by screen readers; this is restored on expansion.",
    "Summary changes are presented as visible text rather than conveyed through animation; under reduced motion they switch immediately."
  ],
  "expandable-text": [
    "The full text is always visible to screen readers; truncation is only visual clipping and does not remove content from the accessibility tree.",
    "The toggle button has aria-expanded and aria-controls, and its label switches between “expand” and “collapse”.",
    "When keyboard focus enters a link or button inside the clipped region, it expands automatically so focus never lands on invisible content.",
    "Under reduced motion, height switches immediately without a smooth transition."
  ],
  "resizable-panels": [
    "The group is a group with a label; each separator is a focusable separator with aria-orientation, aria-valuenow/min/max, and aria-controls pointing to the adjacent panels.",
    "Arrow keys adjust width, Home/End jump to the extremes, Enter collapses or restores a collapsible panel, and double-click resets the layout.",
    "Size percentages are announced via aria-valuetext; when collapsed, it hints that Enter restores the panel."
  ],
  "scroll-area": [
    "The viewport is focusable (tabIndex=0); when a label is provided it becomes a named region, scrollable with arrow and page keys.",
    "The scrollbar tracks are hidden from assistive technology (aria-hidden); scrolling remains native and content reads as normal text.",
    "Edge fades are only visual hints and never carry the sole information."
  ],
  "in-view-title": [
    "The word, line, blur, and tracking variants put the full text on the heading's aria-label, and the split words and characters are marked aria-hidden so screen readers do not read them piece by piece.",
    "The wipe variant renders only a single real text; the soft-edged mask is a purely visual layer, so screen readers read it as an ordinary heading.",
    "The heading level is determined by as; choose between h1 and h3 according to the page outline and never skip levels just for font size; a heading already scrolled above the viewport displays immediately instead of staying hidden.",
    "If scripts arrive late, the stylesheet reveals the heading on its own after 2.4 seconds so content is never missing because of animation.",
    "Under reduced motion, the reveal jumps straight to the final state, with no displacement, blur, or mask sweep."
  ],
  "text-reveal": [
    "For h1 to h3, the whole sentence is read via aria-label and the word fragments are marked aria-hidden; when rendered as p, which cannot be named, a visually hidden copy of the same sentence is used instead to avoid reading a string of isolated words.",
    "The entrance plays via CSS on the first frame without waiting for hydration, so text does not stay hidden when scripts load slowly.",
    "Line breaks are implemented with block-level line containers rather than br, so screen readers still treat the whole passage as one sentence; the heading level is determined by as.",
    "Under reduced motion, the rise, blur, and feathered mask are removed, keeping only a single short fade-in."
  ],
  "text-morph": [
    "The outer element holds both a visually hidden full label and an aria-hidden character layer, so screen readers always read the current label itself.",
    "Characters are paired by character and order of appearance, so repeated letters still align correctly; spaces render as non-breaking spaces so the label always stays on one line.",
    "The width spring, character scaling, and blur are purely visual changes that do not alter the text or interrupt screen readers; state announcements are handled by the user's live region.",
    "Under reduced motion, there is no character displacement, scaling, or blur; the new label replaces the old directly and the width settles instantly."
  ],
  "text-shimmer": [
    "While in progress, the root node has aria-busy so screen readers know this line is still generating; announcing completion is up to the user's own live region.",
    "The highlight is a gradient mixed from the current text color and clipped to the glyphs; in forced-colors mode or when the browser does not support color-mix it falls back to a solid fill, so text stays readable.",
    "When the text changes, old text fades out and new text rises, with the width following a spring; screen readers read the current text.",
    "Under reduced motion, the sweeping light does not loop, keeping only the fade; the sweep pauses automatically when the tab is hidden or the element leaves the viewport."
  ],
  "wave-text": [
    "The whole sentence is written in a single visually hidden text, and the character-split layer is marked aria-hidden, so screen readers always read the complete line rather than character by character.",
    "Letter displacement, rotation, and coloring are purely visual changes that do not alter the text; the heading level is determined by as, chosen according to the page outline.",
    "Playback is triggered when the pointer passes over letters, on first entering the viewport, and by the imperative play(from), spreading outward from the letter under the pointer; a variant change only settles the letters without replaying.",
    "Touch devices do not respond to hover playback, avoiding accidental triggers while scrolling; scatter's random displacement is deterministic and consistent on every replay.",
    "Under reduced motion, displacement and rotation do not play; the text stays still and displays directly in its final state."
  ],
  "card": [
    "The title is a real button whose hit area covers the whole card; footer actions sit above it so the expanding layer never intercepts them.",
    "Quick view is a Radix Dialog: on expand, focus moves into the panel and is trapped inside, and Escape or the close button collapses it and returns focus to the title.",
    "status sits in a polite region with role=\"status\", so screen readers announce the full status on change; the word-by-word float is visual only and is replaced instantly under reduced motion.",
    "The hover lift and media zoom respond to the pointer only, and keyboard focus uses an outline; under reduced motion there is no translation or scaling and showing and hiding is instant."
  ],
  "spotlight-card": [
    "The root is a plain div and does not change the semantics of headings, links or buttons inside; add a section or aria-label outside when the surface needs a name or grouping.",
    "The spotlight layer is purely decorative: it is aria-hidden with pointer-events: none, so it stays out of the accessibility tree and never blocks clicks or text selection.",
    "Pointer movement only updates the decorative highlight and never changes focus or triggers announcements; keyboard and screen-reader users always get the complete static surface.",
    "tone affects decoration only and carries no information; body content inherits the page foreground color in both tones, preserving contrast.",
    "Under reduced motion only the spotlight opacity transition is removed; pass spotlight={false} when the surface should be completely static and skip the layer entirely."
  ],
  "metric-card": [
    "The whole card is an article, with the label, value and comparison note all given as text; the rolling digit layer is hidden from screen readers, which read the full value and suffix once.",
    "The change is expressed with sign, arrow and color at once, never color alone; when there is no change, that slot is not rendered.",
    "When the value updates, digits roll place by place while the label and note float up word by word, and the width transition keeps the line from jumping; under reduced motion the text is replaced instantly.",
    "In narrow containers the label and note can wrap while the value stays complete and is never truncated."
  ],
  "empty-state": [
    "The root is a section with an optional name; the title is an h3, the description is a paragraph, and the action is a plain button.",
    "When the content changes, the old copy fades out and the new copy rises in; exiting nodes are marked aria-hidden so screen readers never read both.",
    "The icon is decorative and does not take part in the accessible name; the default folder icon is likewise hidden from screen readers.",
    "Icon animation and height transition are turned off under reduced motion, and the height jumps straight to the new content."
  ],
  "metric-ticker": [
    "The whole ticker is role=\"region\" with an accessible name; each metric is a button, and Enter, Space or a click pins its detail panel.",
    "Roving tabindex is used between metrics: Left and Right arrows cycle, Home and End jump to the ends; the duplicated loop group is hidden from screen readers and the keyboard.",
    "Each button's aria-label reads the metric name, current value and change direction; the panel is linked with aria-controls, the sparkline is decorative, and range values are given as text in a dl.",
    "Hover, focus or an open panel pauses the marquee; dragging with the pointer moves it manually and it eases back to the drift speed on release.",
    "Under reduced motion it switches to a scrollable snap list with no automatic movement; digit rolling, panel expansion and highlight pulses all become instant."
  ],
  "alert": [
    "The default tone is a status with aria-live=\"polite\"; danger becomes an alert so screen readers interrupt and announce it immediately.",
    "The close button has a clear name and is keyboard reachable; on collapse, height and opacity transition together and the content is removed only after the animation ends.",
    "Title changes cross-fade, and the old copy is aria-hidden while it exits so screen readers only read the current text; the icon is a visual cue only.",
    "Under reduced motion only a fade is kept, with no translation, scaling or spring height change."
  ],
  "toast": [
    "The card is role=\"status\" with aria-live=\"polite\"; title and description changes announce only the current content, and the exiting copy is hidden from screen readers.",
    "The close button has a name; swiping left or right also closes it, with the same behavior for touch and pointer.",
    "Auto-close only runs when onOpenChange is passed, and the timer pauses on hover, focus or a hidden tab, so keyboard users are not interrupted by it.",
    "Under reduced motion the rise, swipe and spring height are dropped, leaving only fades."
  ],
  "toast-stack": [
    "The stack is a named region with aria-live=\"polite\" and aria-relevant=\"additions text\", so only new content is announced when messages arrive.",
    "Collapsing exposes only the frontmost toasts and marks the rest inert; Alt+T sends focus to the frontmost toast and expands the stack, and after closing, focus moves to the next toast or the original place.",
    "Each card's action is a native button, and the type icon is accompanied by a text title, so color is never the only cue.",
    "Hover, keyboard focus or a tap expands the stack and pauses all timers; under reduced motion scaling and sliding are dropped, leaving only fades."
  ],
  "announcement-bar": [
    "The whole bar is a named region; the close, previous, next and pause buttons all have accessible names and keyboard focus styles.",
    "With several messages only one is kept in the accessible tree at a time and the rest are inert; the current one has aria-roledescription=\"slide\" and a name of “Item N of M”.",
    "The countdown is role=\"timer\" with aria-live=\"off\" and only gives days, hours and minutes in its name to avoid announcing every second; digit changes are hidden from screen readers.",
    "Hover, focus or a hidden tab pauses rotation and the countdown; under reduced motion rotation stops by default and translation and blur are dropped."
  ],
  "cookie-consent": [
    "The bar and the panel both live in a named dialog layer; opening the preferences panel moves focus into its title area, and Escape or the close button returns to the bar.",
    "Required category switches are disabled and labeled “Always on”; rejecting and accepting are equal in visual weight and number of clicks.",
    "After saving it collapses into a named floating button that can be reopened at any time; each toggle announces the number of allowed categories through aria-live.",
    "Under reduced motion the surface no longer translates or scales, keeping only a fade."
  ],
  "undo-toast": [
    "The list is a named list; each row is a focusable group, and the actions revealed on hover or focus also have names and shortcut hints.",
    "Removal and undo are announced through aria-live, describing the affected items and the action; after undo, focus returns to the restored row.",
    "The undo button in the toast is equivalent to Cmd/Ctrl+Z, and Escape keeps the batch right away; the shortcut is not taken over inside input fields.",
    "The countdown ring is hidden from screen readers and the remaining seconds are visual only; it pauses on hover, focus or a hidden tab, and under reduced motion it rests at a static remaining time."
  ],
  "avatar": [
    "The root is role=\"img\" with the full name as aria-label; the status dot is not exposed separately, and online or offline is appended to the name, for example “Maya Chen, online”.",
    "The photo uses alt=\"\" and fades in only once decoding finishes; when the photo is missing or fails to load it falls back to aria-hidden initials, so screen readers always read the name once.",
    "The photo lazy-loads and decodes asynchronously, and stays still on a cache hit so the fade never delays content.",
    "Size and the status dot come from geometry variables; under reduced motion the dot switches instantly without scaling."
  ],
  "avatar-group": [
    "The group is role=\"group\" with an accessible name; each avatar keeps its own role=\"img\" and full name.",
    "The overflow count is read as “N more team members”, without relying on hover name tips; the label is marked aria-hidden because the names are already given by the avatars.",
    "Hovering or keyboard-focusing an avatar floats out its name label and raises it 2px; the label is purely visual and not part of the focus order.",
    "Under reduced motion the lift and label slide are dropped, keeping only instant showing and hiding."
  ],
  "badge": [
    "The badge is a plain inline element with text, and the status is carried by the copy itself; the dot and icon are aria-hidden so screen readers do not repeat information.",
    "Width, icon and text changes are visual transitions that do not change semantics; under reduced motion the width switches instantly and icon and text are replaced immediately.",
    "Text is never truncated and wraps with the content in narrow containers; color is applied only to the border and background, keeping sufficient contrast for the text."
  ],
  "kbd": [
    "Each shortcut is built from two kbd layers: the outer one gives the visible full combination (for example ⌘K) and the inner one gives each keycap its own semantic unit; the full combination is also the accessible name, so screen readers do not spell out symbols one by one.",
    "With listen on, keydown and keyup are listened for on window and not taken over while focus is in an input, an editable area, IME composition or a disabled control.",
    "Holding a modifier lights up the matching keycap; on Apple platforms Command stays lit for 170ms after release so the state does not stick when switching windows; blur and a hidden page clear it immediately.",
    "A successful onTrigger match prevents the browser default and ignores auto-repeat; keycap press and release become instant switches under reduced motion."
  ],
  "presence-stack": [
    "The stacked avatars are a single button whose aria-label includes the count and purpose, exposing the people popover with aria-haspopup and aria-expanded; it opens with Enter or Space from the keyboard.",
    "Hover or keyboard focus shows the name and status capsule without moving focus; when navigating by keyboard, ArrowLeft and ArrowRight move the label between members.",
    "The popover title and total are visible, and each row gives the name and status detail; with onPersonSelect set, each row becomes a button that closes the popover and returns focus to the trigger.",
    "Joins and leaves are announced through a polite region with role=\"status\", for example “Emma Collins joined”; row height animations for added, removed or reordered entries complete instantly under reduced motion.",
    "Online, idle and typing are distinguished by color and shape at once: idle avatars get a veil in the ring color, and the typing status dot stretches into a three-dot pulse, so color alone never carries the meaning."
  ],
  "progress": [
    "The progress bar exposes role=\"progressbar\" with aria-valuemin, aria-valuemax and aria-valuenow, and provides the percentage via aria-valuetext; label also serves as the accessible name.",
    "The counter and completion check on the right are purely visual supplements that screen readers do not announce again; any enter/exit copies are always aria-hidden.",
    "The complete state switches only once when the value crosses max, avoiding repeated interruptions; under reduced motion, the fill and check have no transition.",
    "Fill and completion colors come from semantic tokens, staying legible in dark and high-contrast modes and not relying on opacity to convey state."
  ],
  "skeleton": [
    "The placeholder announces loading via role=\"status\", aria-label and aria-busy=\"true\"; the avatar and line blocks are decorative and aria-hidden.",
    "When used with children, aria-busy returns to false once content is ready, the real content carries the semantics, and the placeholder leaves no focusable controls behind.",
    "The height morph only clips while moving and releases overflow when static, so focus rings are not clipped.",
    "Under reduced motion, the pulse is removed, keeping only the static placeholder and a one-time cross-fade."
  ],
  "stepper": [
    "When interactive, each reachable step is a button with aria-current=\"step\", unreached steps are aria-disabled and removed from the tab order; when read-only, the whole group is a role=\"group\" with a name.",
    "Connector lines and markers are decorative and aria-hidden; the current step is announced via aria-live=\"polite\" as “Step N of M”, switching to completeLabel when done.",
    "Error steps present the error text with role=\"alert\", morph the marker into a warning icon, and do not rely on color alone.",
    "Under reduced motion, markers and connectors jump instantly, keeping only fade in/out."
  ],
  "countdown": [
    "The countdown is exposed with role=\"timer\" and a label, while the digits themselves are aria-hidden so screen readers do not spam every second.",
    "After zero, completeLabel replaces the digits as readable text; the digit-by-digit rolling is pure motion and does not affect semantics.",
    "Target strings without an offset are converted per timeZone, not depending on the visitor's local time zone, avoiding misreads across time zones.",
    "Under reduced motion, digits are replaced directly without digit-by-digit flipping."
  ],
  "usage-meter": [
    "The whole is a role=\"group\" named by label; the usage track is role=\"img\" whose aria-label summarizes used, limit and remaining.",
    "The legend is a focusable button group, aria-pressed indicates a locked segment, aria-label gives “category, value”, and arrow keys move focus between segments.",
    "Hovering, focusing or clicking a segment highlights it and fades the others; the value rolling is a visual supplement, with a hidden aria-live=\"polite\" summary announcing.",
    "Near-limit and over-limit states use badge text plus semantic color as dual cues, not relying on color alone; under reduced motion, the fill and reveal animations are removed."
  ],
  "onboarding-checklist": [
    "The checklist is a section with a title; the top ring exposes completed and total counts with role=\"progressbar\", and the counts also provide hidden screen-reader text.",
    "Each step's check is role=\"checkbox\" with aria-checked and a title reference; the title button controls the detail panel with aria-expanded and aria-controls, and the panel is a named region.",
    "Action step buttons use aria-disabled and aria-busy while pending, announce errors with role=\"alert\" and stay expanded on failure; state changes are reported via role=\"status\".",
    "Completed steps collapse into an expandable completed group whose inner list has a name; under reduced motion, collapsing, check drawing and digits have no motion."
  ],
  "sortable-data-table": [
    "The table is role=\"table\" with a caption, header cells are columnheader; the button in a sortable header has the name “Sort by column name”, and columnheader marks ascending and descending with aria-sort.",
    "Row selection is checkboxes with readable names: “Select all rows” in the header and “Select first-column value” within rows; Shift plus click extends a range.",
    "Keyboard moves between the header controls and row checkboxes: in the header use left/right arrows and Home/End, Down from the select-all box enters the first row, within rows use up/down arrows and Home/End, and Up from the first row returns to select-all; Escape clears the selection.",
    "Sort results, selection counts and clear actions are written to a role=\"status\" region; under reduced motion, row movement, header arrow flips and count rolling all switch instantly."
  ],
  "tree-table": [
    "The root is role=\"treegrid\" with a label, adding aria-multiselectable when checkbox selection is enabled; headers are columnheader and express the sorted column with aria-sort.",
    "Rows are role=\"row\" with aria-level, aria-posinset, aria-setsize, aria-expanded, aria-selected and aria-busy while loading; the first column carries the tree structure and expand button.",
    "Keyboard follows the treegrid model: up/down arrows move, Home/End jump to first/last, PageUp/PageDown jump ten rows, Right expands or enters the first child row, Left collapses or returns to the parent row, asterisk expands siblings, Space selects, Cmd or Ctrl plus A selects all, and Enter toggles expansion or activates a leaf row.",
    "The whole table keeps a single Tab stop; when the current row is collapsed, focus goes to the nearest visible ancestor; checkbox cells are not in the tab order, and their names come from rowLabel or “Select row i of n”. Load results, failures and sort changes are written to aria-live, and failed rows carry a Retry button; under reduced motion, row height and arrow rotation complete instantly."
  ],
  "tree-view": [
    "The whole tree is role=\"tree\" named by aria-label (default “File tree”) and marked aria-multiselectable=\"false\"; each node is a treeitem with aria-level, aria-posinset, aria-setsize, aria-expanded and aria-selected.",
    "Up/down arrows move, Home/End jump to first/last, Right expands a branch or enters the first child, Left collapses or returns to the parent node, and Enter or Space selects the node and toggles the branch.",
    "Icons, folder morphing and the sliding selection background are all aria-hidden, selection is expressed only by aria-selected, and a roving tabindex gives the whole tree a single Tab stop.",
    "When a branch expands, newly appearing children fade in one after another; under reduced motion, row height, movement and icon switching complete instantly with the structure unchanged."
  ],
  "reorderable-list": [
    "The list group is named by label (default “Reorder items”); each item consists of text and a drag handle, and the handle's name reads the title, current position and total, hinting to use the arrow keys.",
    "On the handle, the up/down arrows move one position at a time, focus stays on the moved item's handle after reordering, and both dragging and keyboard paths support continuous operation.",
    "The position number is read by screen readers as one complete number, the visual digits while rolling are aria-hidden, avoiding repeated announcements of position changes.",
    "Under reduced motion, lift scaling, number rolling and settle bounce are removed; rows still follow the pointer but drop directly into the slot."
  ],
  "filter-toolbar": [
    "The toolbar is role=\"group\" with a label (default “Active filters”); each chip's remove button name includes the field and value, and the Add filter trigger links to the panel with aria-haspopup=\"dialog\", aria-expanded and aria-controls.",
    "The panel is role=\"dialog\" and both step menus are role=\"menu\": up/down arrows cycle, Home/End jump to first/last, Right enters a field's values, Left returns to the field list, letter keys do prefix matching, and Escape closes and focuses back to the trigger.",
    "Value step options are menuitemradio with aria-checked; after removing a chip, focus goes to the adjacent chip, moving to the Add filter trigger when the list is emptied, and keyboard opening places focus on the first item.",
    "Additions, modifications, removals and clearing all are written to role=\"status\"; under reduced motion, panel morphing, chip movement and height spring land instantly."
  ],
  "code-block": [
    "The whole block is a section with aria-label, preferring the file name and then the language; the source area is a focusable role=\"region\" scroll area named “Selectable source code”, making it easy to grab text with the keyboard.",
    "The source area itself is one Tab stop, followed by the expand toggle and the copy button; the expand toggle uses aria-expanded and aria-controls pointing to the source area, toggled with Enter or Space.",
    "When the file name and expand label switch, screen readers read a hidden full text and the animated layer is aria-hidden; the copy result is conveyed by the copy button's changing name (Copied and Copy failed).",
    "Under reduced motion, the height spring, wrapping text and arrow rotation complete instantly; whether it collapses is determined only by maxLines and the line count, and the structure is unchanged on narrow screens."
  ],
  "json-viewer": [
    "The outer is role=\"tree\" with a label (default “JSON”); each row is a treeitem with aria-level, aria-posinset, aria-setsize, aria-expanded and aria-selected, and aria-label describes the row's key, type and count.",
    "Up/down arrows move, Home/End jump to first/last, Right expands or enters the first child, Left collapses or returns to the parent, Enter or Space toggles expansion and load more, and the slash key focuses the search box.",
    "Cmd or Ctrl plus C copies the current row's value, adding Shift copies the path; in the search box Enter jumps to the next match, Shift+Enter to the previous, Escape clears the search, the match count uses aria-live=\"polite\", and copy results are written to role=\"status\".",
    "The whole tree has a single Tab stop and in-row copy buttons have tabIndex of -1; when the current row is collapsed, the nearest visible ancestor takes over; under reduced motion or when rows exceed 400, height and scroll animations complete instantly."
  ],
  "line-chart": [
    "The whole chart is a figure with a label; the plot area is a read-only slider whose aria-valuetext reads the current category and each series value.",
    "Left and right or up and down arrow keys move the readout point, Home and End jump to the first and last, Escape clears; hover and keyboard share the same readout.",
    "The legend is a button group where aria-pressed states whether a series is visible; dashed styling and legend text provide cues beyond color.",
    "A hidden table lists the full values for each category, keyboard readouts are also written to aria-live, and the loading state is announced when loading.",
    "Under reduced motion the line draw-in, point highlight and tooltip all complete instantly."
  ],
  "bar-chart": [
    "The whole chart is a figure with a label; the bar SVG uses role=“img” and a summary sentence to give the total and average.",
    "The bar area is a read-only slider; arrow keys, Home and End move the selected bar, Escape clears, and aria-valuetext reads the category and value.",
    "The average line is distinguished by dashes plus a text label, not by color alone; when showAverage is off the line is removed entirely.",
    "A hidden table lists the value of each bar, and the selected item is also written to aria-live.",
    "Under reduced motion the bar growth and highlight transitions complete instantly."
  ],
  "sparkline": [
    "The figure uses label as its accessible name, the line itself is aria-hidden, and the header text plus a hidden summary provide the readout.",
    "When interactive is true it renders role=“slider”; arrow keys, Home and End move, Escape clears, and aria-valuetext gives the point and value.",
    "Without labels, aria-valuetext only reads the value; add labels when context is needed.",
    "The change is conveyed by both sign and directional color, not by color alone; under reduced motion the line and fill render directly in their final state."
  ],
  "donut-chart": [
    "Without a legend the ring container is a group (aria-roledescription “donut chart”) that is focusable and switched with arrow keys; with a legend the legend buttons handle browsing.",
    "Legend buttons express visible, hidden or selected state with aria-pressed, use a roving tabindex, and support arrow keys, Home and End, and Escape.",
    "Hidden categories are conveyed by aria-pressed=false and table text in addition to reduced opacity and strikethrough.",
    "A hidden table lists categories and shares, slice changes are written to aria-live, and under reduced motion the slice path morph completes instantly."
  ],
  "streamgraph": [
    "The layer container is a group (aria-roledescription “stream graph”) whose aria-label contains the full keyboard instructions; the legend is a button group named “Series toggles”.",
    "Left and right arrow keys move by category, up and down arrow keys switch layers, Home and End jump to either end, and Escape clears.",
    "Legend buttons express series visibility with aria-pressed; a hidden table and aria-live give the value of each series at the current category.",
    "Series are distinguished by direct labels and legend names as well as color; under reduced motion layer unfolding and switching complete instantly."
  ],
  "brush-chart": [
    "The main readout, window, start and end are four focus targets with role=“slider”, named by label plus a suffix.",
    "The readout slider moves point by point with arrow keys, and Home and End jump to either end; the window slider adjusts with arrow keys and PageUp/PageDown, while start and end are fine-tuned individually.",
    "The window and handles give dates via aria-valuetext, dragging writes to aria-live, and a hidden table lists the data inside the window.",
    "Under reduced motion the window dimming, curve morphing and handle movement all complete instantly."
  ],
  "waffle-chart": [
    "The whole group is a group (aria-roledescription “waffle chart”) that is focusable, and an instruction paragraph explains how to browse cell by cell.",
    "Arrow keys move cell by cell (up and down to adjacent cells, left and right to adjacent columns), PageUp and PageDown jump to the first cell of the previous or next category, Home and End jump to the first and last cell, and Escape clears.",
    "A hidden table lists the share of each category; tiers and selection are conveyed by aria-label text and the table, not by block shade alone.",
    "Under reduced motion the cell fill and highlight switch directly."
  ],
  "slope-chart": [
    "The figure is named by label; the plot is a group (aria-roledescription slope chart) whose aria-label explains the arrow keys.",
    "Up and down or left and right arrow keys move between items, Home and End jump to the first and last, Enter or Space selects the frontmost item, and Escape clears.",
    "The hidden table lists names, start and end values, and changes; the selected item is also written to an aria-live region.",
    "Ranks are conveyed by both arrows and numbers, and series differ by text labels and values as well as color.",
    "Under reduced motion, line expansion, label movement, and the tooltip complete instantly."
  ],
  "gauge": [
    "The figure is named by label; the inner ring is role=\"meter\" with aria-valuemin, aria-valuemax, aria-valuenow, and an aria-valuetext that includes the percentage.",
    "The meter is not focusable and does not announce updates on its own; add an external aria-live text when changes need tracking.",
    "Threshold band names appear in both the figcaption and a hidden paragraph, so color steps are not the only cue.",
    "Under reduced motion, the needle stroke jumps straight from zero to the final reading."
  ],
  "activity-heatmap": [
    "The figure is named by label; the grid is role=\"grid\" with an “activity heatmap” roledescription and hidden keyboard help.",
    "Each valid cell is a gridcell; aria-label reads out the date and count, aria-selected marks selection, and roving tabindex keeps a single tab stop.",
    "Left and right arrow keys move by week, up and down by day, Home and End jump to the earliest or latest, Enter or Space selects, and Escape hides the tooltip.",
    "Level legend buttons carry aria-pressed and a “highlight level n only” name, and hidden text explains the count range of each level so shade depth is not the only cue.",
    "A live region announces the current cell or the overview; under reduced motion, cell fades and tooltip appearance complete instantly."
  ],
  "animated-counter": [
    "The visible number layer is aria-hidden; screen readers read the full text in VisuallyHidden once: prefix, formatted value, and suffix.",
    "The component has no aria-live, so periodic updates are not announced; wrap it in an external live region when announcements are needed.",
    "label is plain text for supplementary context and does not form the accessible name.",
    "Under reduced motion RollingNumber shows the target value directly; animateOnView rolls from zero only the first time about 60% enters the viewport."
  ],
  "ridgeline": [
    "The figure is named by label; the plot is a group (aria-roledescription ridgeline chart) whose aria-label explains up and down switching, left and right reading, and Escape.",
    "Up and down arrow keys switch ridges, PageUp and PageDown jump five, left and right arrow keys read along the line, Home and End jump to either end, and Escape collapses.",
    "The hidden table gives the median, quartiles, extremes, and sample count of each distribution; the active series is written to aria-live.",
    "Median tinting comes with the value and a center line, so shades are not the only cue; emptyLabel is read when there is no valid data.",
    "Under reduced motion, path morphing, lifting, and the tooltip complete instantly."
  ],
  "treemap": [
    "The whole chart is a focusable group (aria-roledescription treemap) whose help text gives the keys for selecting, drilling in, and going back.",
    "Left and right arrow keys move between sibling tiles, Home and End jump to the first and last, Enter or Space drills into the next level, and Escape or Backspace goes back one level.",
    "Tiles show names and values as text, and aria-label also includes the path, share, and color metric; focus uses an outline rather than fill alone.",
    "The hidden table lists node data by level; focus or zoom changes are written to aria-live.",
    "Under reduced motion, zoom and path transitions jump straight to the target level."
  ],
  "split-bar": [
    "The root is a figure with label (derived from the title when omitted); the bar is a focusable group (aria-roledescription split bar) with keyboard help.",
    "Arrow keys move between segments, Home and End jump to the first and last, Enter or Space hides or restores the current segment, and Escape clears the highlight.",
    "Segment visibility is conveyed by strikethrough and reduced opacity together with aria-pressed on the legend and the share text in aria-label, not by color alone.",
    "The hidden table lists the value and share of each segment; state changes are written to an aria-live status region.",
    "Under reduced motion, bar stretching, overshoot jitter, and the tooltip are disabled or complete instantly."
  ],
  "file-upload": [
    "The drop target is role=\"button\"; both Enter and Space open the file picker, while the hidden file input only receives files.",
    "accept and maxSize validation appears on the file row and is announced through a polite status region; errors never rely on color alone.",
    "Every remove and retry button includes the file name in its accessible name; after removal focus moves to the next remove button, or back to the drop target when the list is empty.",
    "Upload progress includes a readable percentage; under reduced motion the progress bar and row heights change instantly."
  ],
  "media-player": [
    "The player is a labelled section; play, pause, previous, next, and mute buttons all have readable names, and playback state is exposed through the play/pause label.",
    "Seek and volume are native range inputs with aria-label and aria-valuetext (time or percentage), adjustable with arrow keys plus Home and End.",
    "The current track button is marked with aria-current=\"true\"; the selection rail is decorative and the title and duration always remain visible as text.",
    "Under reduced motion, cover transitions, title swaps, and the playing indicator become static or update instantly."
  ],
  "page-header": [
    "The root is a labelled section; project tabs use Radix Tabs tablist, tab, and tabpanel semantics, while tab counts are hidden from screen readers.",
    "The breadcrumb is a named navigation and the final item uses aria-current=\"page\"; the more-actions menu comes from Radix with menuitem roles and focus management.",
    "The Follow button exposes its state with aria-pressed; scroll condensation changes visual density only and never hides the focused control or screen-reader content.",
    "Status messages go to a polite live region; under reduced motion the progress fill and condensation complete instantly."
  ],
  "command-palette": [
    "The panel is a labelled section; the search field is a combobox, the result list is a listbox, each command is an option, and aria-activedescendant tracks the highlighted item.",
    "Commands are grouped, with each group labelled through aria-labelledby; decorative icons and shortcut keycaps are hidden from screen readers.",
    "Arrow keys, Home/End, Enter, and Escape all work; the result count is written to a polite live region.",
    "The close button has a readable name; under reduced motion the entrance and layout springs complete instantly."
  ],
  "notification-center": [
    "The bell trigger has an accessible name that includes the unread count, while the unread badge itself is hidden from screen readers; the panel is a named popover.",
    "All and Unread views use aria-pressed, and each notification row button connects to its details with aria-expanded and aria-controls.",
    "After marking read, dismissing, or clearing, focus moves to the next row or the view button, and every result is written to a polite live region.",
    "Under reduced motion the bell rotation, panel scale, and row height changes complete instantly."
  ],
  "empty-states": [
    "The tab strip is a tablist; each tab is connected to its tabpanel through aria-controls and aria-labelledby, and only the current tab is in the Tab order.",
    "Left and right arrows plus Home/End move between tabs, and Enter or Space switches the scene.",
    "The illustration has an aria-label describing the scene; the heading and description form readable copy, and the main action stays a native button.",
    "Scene changes and action results are announced through a polite live region; under reduced motion the illustration morph jumps straight to its target."
  ],
  sidebar: [
    "All four variants use a named nav or section, mark the current page with aria-current=\"page\", and expose the collapse control with aria-expanded and aria-keyshortcuts=\"[\".",
    "When workspace favorites support drag reordering, keyboard move-up and move-down entry points remain available and the result is written to a polite live region.",
    "The documentation tree uses aria-level, aria-expanded, and roving tabindex; arrow keys move between nodes and left/right collapse or expand groups.",
    "Under reduced motion, width collapse, list reordering, and tree expansion complete instantly with only opacity changes."
  ],
  "search-results": [
    "The root is a named search region; the search field is a combobox linked to a suggestion listbox, where suggestions are options and support arrow keys plus Enter.",
    "The result list is a listbox and each result is an option; aria-activedescendant follows the current row, and loading is exposed through aria-busy and a polite status.",
    "The filter sidebar is a named aside; types and teams use native checkboxes, both ends of the date range are range inputs with aria-valuetext, and narrow screens present filters in a modal dialog.",
    "J/K, arrow keys, Home/End, and Enter/Space navigate and open results; under reduced motion skeleton shimmer, cursor sliding, and panel switches complete instantly."
  ],
  "selection-toolbar": [
    "The bar is role=\"toolbar\" with an accessible name and mounts only while items are selected, so an empty bar never enters the Tab order.",
    "The visible count is hidden from screen readers; a role=\"status\" live region announces the selected count with correct singular or plural wording.",
    "Every bulk action is a native button, destructive actions pair color with text, and the clear button has a readable name and returns focus to the collection.",
    "Under reduced motion, number rolling, plural width, and bar lift complete instantly."
  ],
  "account-health": [
    "The card is a section named by the customer; the score gauge is one image with its score and band in the accessible name, while the SVG itself is hidden.",
    "Good, Watch, and At risk always pair an icon with text, while trend lines and sparklines are visual supplements.",
    "Signal sources have readable names and the sparklines are hidden from assistive technology; values and status keep stable columns and never rely on color alone.",
    "The card sets aria-busy while the summary is written and keeps the recommended action inert until it appears; failures provide a keyboard-accessible retry.",
    "Action results go to a polite live region, and simulated runs state that no invitation or event was actually created."
  ],
  "agent-approvals": [
    "The focused request is a group named by its title inside a focusable region; after each decision focus returns to the region so the disappearing button never strands the keyboard user.",
    "J, K, A, D, and Enter work throughout the card but stay quiet in fields, menus, and the rules popover, so editing an argument never approves it.",
    "Risk and outcomes always pair an icon with words; Approved, Denied, Allowed by rule, and Not sent are written in the accessible text.",
    "Editable arguments are buttons named with their label, value, and edit intent; a click places the caret at the pointer, named save and cancel buttons appear, and an edited row adds a hidden edited note and a named restore control.",
    "Queue rows are buttons named with the agent, summary, and risk; the Resolved toggle connects to the log with aria-expanded and aria-controls.",
    "Decisions, edits, rule changes, and failures are announced in a polite live region, and simulated delivery states that nothing reached a real agent."
  ],
  "agent-console": [
    "Each tool call is a button named with the tool, action, and result, and exposes aria-expanded for its input and output.",
    "Tool starts, completions, and the final answer are announced through a polite status region; streaming text is not read word by word.",
    "The top edge, status dots, and tool marks are decorative and hidden from assistive technology.",
    "Under reduced motion the top edge holds one still frame and rows and text change immediately, while focus and result feedback remain intact."
  ],
  "agent-cursor": [
    "A polite live region announces reading, the current edit, review readiness, acceptance, undo, stop, and errors; simulated runs state that nothing was saved.",
    "Agent and collaborator cursors, selections, and the visual status line are decorative; the document keeps real headings and paragraphs and sets aria-busy while editing.",
    "Every terminal state pairs an icon with a label, and the review bar names the number of pending changes instead of relying on tint.",
    "Focus inside the card or a hovering pointer pauses the loop, so a person never loses the bar just before accepting; Stop and Accept are ordinary focusable buttons."
  ],
  "agent-orchestrator": [
    "The goal is the card heading, and the lead, plan, and summary are sections named in text so the reading order follows the work.",
    "Each lane is a button with aria-expanded and aria-controls named by its subtask, model, and state; a closed transcript is inert and leaves the reading order.",
    "Every lane state pairs a shape with words, including waiting, queued, running tool, failed with retry countdown, returned, and stopped.",
    "Planning, dispatch, errors, retries, returned lanes, the summary, and totals are announced in a polite status region, and the default simulation says so.",
    "Connectors, pulses, and plan dots are visual copies hidden from assistive technology because lane titles already carry the information.",
    "With reduced motion no run starts automatically, and pulses, spinners, streaming, and height travel are removed."
  ],
  "agent-plan": [
    "The plan is a section named by the model and goal, and the steps are an ordered list so a screen reader announces the count and each position.",
    "Every step announces Pending, In progress, Done, Failed, or Skipped before its title and reinforces the state with a distinct shape.",
    "A failed step shows Failed, its reason, and named Retry and Skip buttons; skipped steps say Skipped beside the title.",
    "Titles are text fields described by a hidden hint for Alt plus arrow keys and Escape; grips and remove buttons are named with their step and position.",
    "Edits, approval, completion, insertion, failure, pause, and the final summary are announced through one polite status region that also names simulation.",
    "Focus follows the action: a moved step keeps focus, a removed step hands focus to its neighbour, Approve hands it to Pause, and Retry or Skip return it to the run controls.",
    "Draft shows an empty progress track; after approval it becomes a progressbar with a text value. Keyboard focus uses the shared foundation ring, and reduced motion keeps every state and focus move."
  ]
};
