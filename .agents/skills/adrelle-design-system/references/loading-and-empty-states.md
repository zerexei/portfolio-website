# Loading and empty states

Choose the state for each independently loaded region. Keep the app shell, page heading, filters and unrelated sections available. Treat an empty array as an empty result only after the request succeeds.

## Loaders

Reuse a shared loader with an accessible label and variants that match the finished layout.

| Situation | Presentation |
| --- | --- |
| First page load | Reserve the heading and summary space with short and long bars. Match the content below to the expected cards or rows. |
| Dashboard | Mirror the responsive metric grid. Show a label, value and trend placeholder in each card. Reserve chart height where appropriate. |
| List or table | Show three representative rows aligned with the real columns. Keep table headers and use valid table elements. |
| Embedded panel | Use the parent’s padding and dividers. Avoid a second card border. |
| Refresh or pagination | Keep relevant results visible. Show progress near the refresh action or append placeholder rows. Clear stale data when identity or scope changes. |
| Form submission | Keep the button width stable, use a small spinner and a label such as “Saving…”, and prevent duplicate submission. Preserve input on failure. |

Use muted rounded blocks such as `rounded-md bg-foreground/10` with `motion-safe:animate-pulse`. Give the loader one meaningful status message and hide decorative shapes from assistive technology. If using `aria-busy`, set it on the updating region and keep the live announcement outside that region.

```html
<div role="status">
  <span class="sr-only">Loading projects…</span>
  <div aria-hidden="true" class="flex items-center gap-4 py-5 motion-safe:animate-pulse">
    <div class="size-9 rounded-lg bg-foreground/10"></div>
    <div class="flex-1 space-y-2">
      <div class="h-4 w-1/3 rounded-md bg-foreground/10"></div>
      <div class="h-3 w-2/3 rounded-md bg-foreground/10"></div>
    </div>
  </div>
</div>
```

## Empty states

Use a shared component with an optional decorative icon, a short title, one line of guidance and an optional action. Prefer the installed `empty-state`, `empty-state-icon`, `empty-state-title`, `empty-state-description` and `empty-state-actions` classes for standalone sections. Inside an existing card, center the content with `flex flex-col items-center gap-2 px-4 py-8 text-center`. Place a 20px icon in a muted rounded square, use a small semibold title and constrain the description with `max-w-sm text-sm text-neutral-foreground`.

| Situation | Example title | Guidance and action |
| --- | --- | --- |
| First use | No projects yet | Explain what creating a project enables. Offer “Create project” when permitted. |
| Filtered results | No matching projects | Keep the query and filters visible. Offer “Clear filters” when active. |
| Activity | No recent activity | Explain which events appear here. Omit the action if there is nothing useful to do. |

Use a link for navigation and a button for an in-place action. Only offer actions that work and are available to the current user.

## Errors and recovery

- If a request fails, show a scoped error with a specific next step. Retry only the affected request. Keep previous results visible on refresh failure when still valid and indicate they may be outdated.
- If an optional integration is unavailable, keep the editor and draft actions usable. Disable only dependent actions and explain why. Preserve edits and selections across retries.
- Distinguish permission restrictions, expired sessions and service outages. Offer sign-in only when authentication is required. Keep sensitive diagnostics out of the UI.

## Verification

Use mocked responses for delayed success, empty success, filtered results, failure and successful retry. Check that empty copy never flashes during loading, retries preserve user input, and keyboard focus remains predictable. Inspect narrow screens, both themes and reduced motion. Confirm the loading label is announced once and decorative placeholders are ignored.
