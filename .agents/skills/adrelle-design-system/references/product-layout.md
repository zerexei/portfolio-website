# Product layout

Use these patterns when the product has a public site or a signed-in shell. The class combinations, dimensions and example destinations are starting points. Keep existing navigation that already serves the task. Reuse the app’s router, authentication, theme, icons and existing components. Adapt the labels and destinations to the product. Keep changes scoped to the requested surface.

## Shared wordmark

Link the existing wordmark to the home route. Use the product name followed by “home” as the accessible name. For a text wordmark, use `text-lg font-bold tracking-tighter text-foreground` and apply `text-primary` to any brand accent. In compact mode use the existing symbol or initials and retain the full accessible name.

## Landing page footer

Keep the public footer outside the signed-in shell. Use the landing page’s content width (for example, a centered `min(1180px, 90%)`). Build a shared footer from link data.

- Use `border-t border-border bg-card text-sm text-neutral-foreground` on the footer and `grid gap-10 py-12 lg:grid-cols-2 lg:py-16` on its upper row.
- Start with the wordmark, then the product’s tagline in `mt-5 max-w-sm leading-6` if available.
- Follow with a “Social media” list in `mt-5 flex gap-4 text-foreground`. Use labeled icon links with monochrome 20px marks for X, Instagram, LinkedIn and GitHub where available.
- Place the link groups on the right using `grid grid-cols-2 gap-7 min-[375px]:grid-cols-[1fr_auto_1fr] min-[375px]:gap-3 sm:grid-cols-3 sm:gap-8 lg:justify-self-end lg:gap-16`. Use small semibold headings, `mt-4 space-y-3` lists, primary hover color and underlines with offset.

| Group | Example destinations |
| --- | --- |
| Product | Features, Pricing, Integrations, Changelog |
| Resources | Documentation, Tutorials, Blog, Support |
| Company | About, Careers, Contact, Partners |

Use `flex flex-col-reverse gap-5 border-t border-border py-7 text-xs sm:flex-row sm:items-center sm:justify-between` for the lower row. Put the dynamic year, product name and copyright on the left and wrapping, underlined Privacy Policy and Terms of Service links on the right. Use existing routes and verified external URLs. Omit missing destinations or use explicitly requested demo pages. Avoid dead links and invented social accounts.

## Signed-in app shell

For a sidebar-based shell, start with this hierarchy and the installed layout classes. Keep the sidebar and header mounted across route changes.

```html
<div class="app-shell h-dvh">
  <a href="#main-content" class="sr-only focus:not-sr-only focus:fixed focus:z-50 button button-primary">Skip to content</a>
  <aside class="app-shell-sidebar">
    <div class="sidebar h-dvh motion-reduce:transition-none md:max-lg:w-52 lg:w-60">
      <div class="sidebar-header"><!-- Shared wordmark --></div>
      <nav class="sidebar-content space-y-6" aria-label="Main navigation">
        <!-- Group headings and sidebar-menu lists -->
      </nav>
      <div class="sidebar-footer"><!-- Account trigger and popup --></div>
    </div>
  </aside>
  <div class="app-shell-main">
    <header class="app-shell-header bg-card gap-2 shrink-0 max-md:px-3">
      <!-- Navigation controls and breadcrumb -->
      <div class="ml-auto flex items-center gap-2 min-w-0"><!-- Product action --></div>
    </header>
    <main id="main-content" tabindex="-1" class="app-shell-content max-sm:p-4">
      <div class="mx-auto max-w-7xl"><!-- Current route --></div>
    </main>
  </div>
</div>
```

Let the main panel scroll independently. Start new pages at the top and restore the previous position when returning to a list. On desktop, show the sidebar toggle, group, chevron and current page. Derive breadcrumbs and active items from the same route data, including detail routes. Reserve the right side for the product’s primary action, such as a Create button or notification bell. Avoid duplicating it in page headers.

## Sidebar and mobile drawer

- Group routes by task. For example, group Overview, Projects and Activity under **Work** and Members and Integrations under **Manage**. Preserve each app’s own route names and permissions.
- Use small muted uppercase group headings, `sidebar-menu` lists and `sidebar-item text-sm py-2.5` links with 17px icons. Apply `active` and `aria-current="page"` to the current route.
- At 768px and above, toggle between the expanded widths shown above and `sidebar-compact`. Replace the expanded width utilities when collapsed. Center icons, retain visually hidden labels, add titles, compact the wordmark and show just the avatar in the footer. Provide “Collapse sidebar” and “Expand sidebar” labels with matching `aria-expanded`.
- Below 768px, replace the desktop sidebar with a menu button and full wordmark in the header. Open a left-side modal drawer with a backdrop, a labeled close button and the same navigation and account components. Keep focus inside the drawer, close on selection, and restore focus to the trigger on dismissal.

## Account and settings popup

Open the popup from one full-width sidebar footer button labeled “Account menu”. Show a circular primary-tinted initial, truncated display name, secondary email or role, and paired chevrons. Fall back to email when the display name is missing. Keep the same popup in compact and mobile modes.

Use a native auto popover or the project’s accessible popover primitive. Anchor it above the footer, aligned to the start of the trigger, with about 8px clearance. Keep it within the viewport and clear of scrolling containers. Use unique trigger and popup IDs if both desktop and mobile navigation are mounted.

- Use `w-72 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-xl border border-border bg-card text-foreground shadow-lg` with height constrained to available space.
- Start with an avatar, name and email in a `bg-card-nested` header with a bottom border. Use `p-1.5` around shortcut rows and `flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-card-nested` on each row with 16px icons and visible keyboard focus.
- Link only to available destinations. Common shortcuts include My account, Integrations and Help center. If the product hides tenancy, omit workspace names, switching and renaming. When workspace settings are available, show the shortcut only to authorized roles. Preserve backend authorization and the project’s existing access rules.
- Separate the **Sign out** button with a top border. Pair the logout icon with a visible label in `text-danger` and call the existing sign-out handler. Keep the action inside the popup.
- Dismiss on outside click or Escape. Escape closes the popup first and returns focus to its trigger. Selecting a link closes the popup and any mobile drawer. Keep navigation accessible if account data is slow to load.

## Verification

Check the affected surfaces at 320px, 375px, 768px and a desktop width. Check long labels, light and dark themes, keyboard focus, active routes, compact mode, drawer dismissal, account shortcuts and sign-out. Verify role-specific links with mock sessions. Confirm the footer wraps without horizontal scrolling and its links resolve. Check that the popup remains visible above the sidebar footer on short screens.
