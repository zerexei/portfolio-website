## Guidelines

- Enforce dark/light slate parity (`slate-50` to `slate-950`); never use pitch black `#000000`.
- Use the standardized radius scale: `rounded-xl` (cards, modals), `rounded-lg` (buttons, inputs, selects), `rounded-md` (badges, chips, tags), `rounded-full` (avatars, dots).
- Follow the 5-tier container elevation hierarchy: Canvas → Root Card (`bg-card border rounded-xl`) → Cluster Well (`bg-card-nested`) → Nested Tile (`rounded-lg`) → Icon Box (`w-8 h-8 rounded-lg bg-accent text-primary`).
- Build mobile-first (`320px+`) using Flexbox (1D) and CSS Grid (2D) with fluid units (`%`, `fr`) instead of fixed pixel heights or desktop-first `max-md:` overrides.
- Never use arbitrary radii (`rounded-[4px]`, `rounded-[10px]`), neon purple glow blobs, or heavy `shadow-2xl`.

## Patterns

### Semantic CSS Variables (Light & Dark)

```css
@layer base {
  :root {
    --canvas: #F8FAFC;
    --card: #FFFFFF;
    --card-nested: rgba(248, 250, 252, 0.7);
    --border: #E2E8F0;
    --primary: #0369A1;
    --primary-hover: #075985;
    --primary-active: #0C4A6E;
    --primary-foreground: #FFFFFF;
    --primary-tint: #F0F9FF;
    --primary-border: #BAE6FD;
    --foreground: #0F172A;
    --muted-foreground: #64748B;
    --radius-card: 0.75rem;
    --radius-input: 0.5rem;
    --radius-badge: 0.375rem;
  }

  .dark {
    --canvas: #020617;
    --card: #0F172A;
    --card-nested: rgba(30, 41, 59, 0.4);
    --border: #1E293B;
    --primary: #7DD3FC;
    --primary-hover: #38BDF8;
    --primary-active: #BAE6FD;
    --primary-foreground: #020617;
    --primary-tint: rgba(8, 47, 73, 0.6);
    --primary-border: #075985;
    --foreground: #F8FAFC;
    --muted-foreground: #94A3B8;
  }
}
```

## Verification

- Verify toggling `.dark` on `<html>` switches all surfaces with WCAG AA contrast.
- Verify responsive layouts across `375px`, `768px`, and `1280px` with no horizontal overflow.
- Report failed or skipped checks.
