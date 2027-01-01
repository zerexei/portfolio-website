# Interaction patterns

## Match the interaction to the task

Use links for destinations and buttons for actions. Keep simple edits near the affected value. A popover suits short contextual choices, a dialog suits a focused decision, and a page suits longer work people may need to revisit. Reuse the product’s existing interaction when it already fits.

Support direct links and browser history for meaningful views. Preserve filters, selection and scroll when returning from an item, within the same access scope. Keep private or sensitive values out of URLs.

## Make outcomes clear

- Show feedback near the action. A changed value or visible new item may already confirm success. Use brief notifications for background outcomes and persistent inline messages when the user needs to act.
- Distinguish pending, saved and failed work. If a request only queues work, describe it as queued. Prevent duplicate submissions while keeping unrelated actions available.
- Preserve edits after validation or network failures. Explain the affected field or action and how to recover. When the result of a consequential action is uncertain, check its status before offering a retry that could duplicate it.
- Use undo where reversal is reliable. For high-impact actions, identify the affected object, scope and consequence before confirmation. Avoid interrupting routine reversible work.
- If navigation would discard meaningful changes, preserve a draft when supported or offer a clear choice to stay or discard.

## Support keyboard, touch and motion preferences

Make actions discoverable without hover. Provide accessible names for icon buttons, visible focus and a logical tab order. Prefer native controls or established accessible primitives. Use modal focus containment for blocking dialogs and allow ordinary keyboard navigation in nonmodal popovers.

Escape should dismiss the topmost dismissible layer first. Return focus to the trigger when closing in place. After navigation or removal of the trigger, move focus to a meaningful destination. Announce important asynchronous changes without moving focus unnecessarily.

Use motion to clarify changes in position or state. Follow existing timings and respect reduced-motion preferences. Keep controls responsive during transitions.

## Check the full path

Try a successful action, cancellation, a failed save and a second attempt. Check keyboard-only use and a narrow touch layout. Confirm focus, feedback and retained input still make sense after each transition.
