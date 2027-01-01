## Guidelines

- **Buttons**: Use `rounded-lg`, explicit `type="button"` (unless submitting a form), crisp hover/active/disabled states, clear `focus-visible` rings, and loading spinners without shifting layout width.
- **Badges & Tags**: Use `rounded-md`, compact uppercase/tabular typography (`text-[10px] font-bold tracking-wider`), and semantic tint/border pairs (`success`, `warning`, `danger`, `neutral`, `primary`).
- **Cards & Containers**: Use `bg-card border border-border rounded-xl shadow-xs` with consistent internal padding (`p-4`–`p-6`) and subtle `border-b border-border` header dividers.
- Never put decorative emojis in buttons/headers, omit focus rings, or nest identical heavy-bordered cards without visual hierarchy.

## Patterns

### Primary, Secondary & Status Tokens

```html
<button type="button" class="px-3.5 py-2 rounded-lg bg-primary hover:bg-primary-hover active:bg-primary-active text-primary-foreground text-xs font-semibold shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:opacity-50 disabled:pointer-events-none">
  Save Changes
</button>

<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-success-tint text-success border border-success-border">
  Active
</span>
```

## Verification

- Verify keyboard focus rings are clearly visible on all buttons in both light and dark modes.
- Verify semantic badge contrast passes WCAG AA.
- Report failed or skipped checks.
