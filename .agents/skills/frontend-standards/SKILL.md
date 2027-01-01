---
name: frontend-standards
description: Defines UI/UX design tokens, dark/light slate palettes, component standards (buttons, badges, cards, tables, forms, modals, navigation), WCAG AA accessibility, TypeScript strictness, and async concurrency patterns. Use when styling, designing, or implementing web interfaces or frontend TypeScript code.
---

## Guidelines

- Follow a clean B2B SaaS aesthetic (Linear, Stripe Dashboard, Notion): slate neutrals (`slate-50` to `slate-950`, never `#000000`), crisp 1px borders, and subtle `shadow-xs` elevation.
- Use semantic design tokens (`bg-background`, `bg-card`, `border-border`, `bg-primary`, `text-foreground`) and the standardized radius scale (`rounded-xl` cards/modals, `rounded-lg` buttons/inputs, `rounded-md` badges/chips, `rounded-full` avatars/dots).
- Design mobile-first (`320px+`) using CSS Grid/Flexbox and wrap wide data tables in `overflow-x-auto`.
- Enforce semantic HTML5, keyboard navigation, focus management, and WCAG AA contrast ratios in both light and dark modes.
- Use strict TypeScript (`strict: true`, no `any`), modern ESNext patterns, and safe async cancellation (`AbortController`).
- Never introduce AI visual artifacts (purple glow orbs, decorative emojis in buttons/headers, arbitrary radii like `rounded-[6px]`, or heavy `shadow-2xl`).

## Patterns

### Semantic Token Surface Card

```html
<div class="bg-card border border-border rounded-xl p-5 shadow-xs">
  <div class="flex items-center justify-between pb-3 border-b border-border">
    <h3 class="text-xs font-semibold text-foreground">Workspace Quota</h3>
    <span class="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-success-tint text-success border border-success-border">
      Healthy
    </span>
  </div>
  <p class="text-xs text-muted-foreground mt-2 font-medium">
    Current production billing cycle telemetry.
  </p>
  <button class="mt-4 px-3.5 py-2 rounded-lg bg-primary hover:bg-primary-hover active:bg-primary-active text-primary-foreground text-xs font-semibold shadow-xs transition-colors cursor-pointer">
    Adjust Quota
  </button>
</div>
```

## Verification

- Verify light and dark themes (`.dark` on `<html>`) pass WCAG AA contrast with zero `#000000` backgrounds.
- Verify layouts adapt cleanly at `375px`, `768px`, and `1280px` viewports.
- Run `npx tsc --noEmit` and project lint/build checks.
- Report failed or skipped checks.

## References

- [design-tokens-and-layout.md](references/design-tokens-and-layout.md) — Read when configuring Tailwind CSS tokens, dark mode palettes, elevation tiers, or responsive layouts.
- [components-basics.md](references/components-basics.md) — Read when building buttons, badges, tags, or card/container components.
- [data-and-overlays.md](references/data-and-overlays.md) — Read when implementing data tables, modals/dialogs, drawers, or sidebar/topbar navigation.
- [forms-and-a11y.md](references/forms-and-a11y.md) — Read when building form inputs, validation states, or auditing semantic HTML5 and accessibility.
- [typescript-and-async.md](references/typescript-and-async.md) — Read when enforcing strict TypeScript types, modern ESNext patterns, or async/cancellation logic.
