## Guidelines

- **Data Tables**: Wrap tables in `overflow-x-auto`, use semantic `<table>`/`<thead>`/`<tbody>`/`<th scope="col">`, right-align numeric columns with `font-mono tabular-nums`, and provide clear empty, loading, and error states.
- **Modals & Dialogs**: Use native `<dialog>` or accessible dialog primitives with focus trapping, `Escape` dismissal, `aria-labelledby`, backdrop click handling (confirm before discarding unsaved edits), and body scroll lock.
- **Navigation**: Highlight active routes via `aria-current="page"`, keep topbar/sidebar hierarchies shallow, and support keyboard navigation.
- Never build clickable `<div>` tables without semantics, render modals without focus trapping/`Escape`, or omit empty/loading states on async tables.

## Patterns

### Accessible Data Table Shell

```html
<div class="bg-card border border-border rounded-xl shadow-xs overflow-hidden">
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse">
      <thead class="bg-card-nested border-b border-border text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        <tr>
          <th scope="col" class="px-4 py-3">Order</th>
          <th scope="col" class="px-4 py-3">Status</th>
          <th scope="col" class="px-4 py-3 text-right">Amount</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border text-xs text-foreground">
        <tr class="hover:bg-neutral-hover/50 transition-colors">
          <td class="px-4 py-3 font-mono">#ORD-7711</td>
          <td class="px-4 py-3">Confirmed</td>
          <td class="px-4 py-3 text-right font-mono tabular-nums">$149.99</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
```

## Verification

- Verify wide tables scroll horizontally inside their container without breaking page width.
- Verify dialogs trap focus, close on `Escape`, and restore focus to the trigger element.
- Report failed or skipped checks.
