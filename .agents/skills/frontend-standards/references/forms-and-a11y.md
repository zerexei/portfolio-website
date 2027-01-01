## Guidelines

- Associate every input with an explicit `<label for="...">`, clear `name`/`id`/`autocomplete`, and `aria-invalid` + `aria-describedby` for inline validation errors.
- Show validation errors inline directly beneath the field (never only via transient toasts), disable duplicate submission while pending, and preserve user input on error.
- Use native semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`) and buttons for actions / anchors for navigation.
- Maintain WCAG AA contrast (`4.5:1` normal text, `3:1` large text and UI controls) and keyboard reachability for every interactive element.
- Never use placeholder text as a substitute for `<label>`, omit `alt` text on informative images, or attach click handlers to non-interactive `<div>`/`<span>` elements.

## Patterns

### Accessible Form Field with Error State

```html
<div class="space-y-1.5">
  <label for="email" class="block text-xs font-semibold text-foreground">
    Work Email
  </label>
  <input
    id="email"
    name="email"
    type="email"
    autocomplete="email"
    aria-invalid="true"
    aria-describedby="email-error"
    class="w-full px-3 py-2 rounded-lg bg-card border border-danger text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger/40"
  />
  <p id="email-error" role="alert" class="text-[11px] font-medium text-danger">
    Enter a valid work email address.
  </p>
</div>
```

## Verification

- Verify every form control has an associated label and accessible error message.
- Verify full keyboard navigation (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`) works without traps.
- Report failed or skipped checks.
