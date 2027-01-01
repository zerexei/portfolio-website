---
name: frontend-react
description: Guides React 19+ applications, functional components, custom hooks, React Router data routers, state management, React Hook Form + Zod validation, Shadcn UI, Axios API clients, and Vitest/Playwright testing. Use when building, modifying, or testing React applications.
---

## Guidelines

- Build small, typed functional components with explicit props interfaces and single responsibility; extract reusable stateful logic into custom `use*` hooks.
- Use React Router data routers (`createBrowserRouter`), lazy-loaded routes, and explicit auth guards returning redirects rather than rendering protected flashes.
- Keep server state decoupled from local UI state; use a shared Axios client with base URL, timeouts, auth/error interceptors, and `AbortController` cancellation.
- Validate forms with React Hook Form + Zod (`zodResolver`) and build accessible UI primitives with Shadcn UI and project tokens (or `@adrelle/design-system` when present).
- Never mutate state directly, ignore `useEffect` dependency arrays, fetch without cancellation/error states, or sprinkle `useMemo`/`useCallback` everywhere without profiling.

## Patterns

### Typed Component + Zod Form Validation

```tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email('Enter a valid work email.'),
});

type FormValues = z.infer<typeof schema>;

export function InviteForm({ onSubmit }: { onSubmit: (v: FormValues) => Promise<void> }) {
  const form = useForm<FormValues>({ resolver: zodResolver(schema) });
  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <input type="email" {...form.register('email')} aria-invalid={!!form.formState.errors.email} />
      {form.formState.errors.email && <p role="alert">{form.formState.errors.email.message}</p>}
      <button type="submit" disabled={form.formState.isSubmitting}>Send Invite</button>
    </form>
  );
}
```

## Verification

- Run `npx tsc --noEmit`, linter, and `npx vitest run`.
- Verify critical flows pass Playwright E2E checks (`npx playwright test`).
- Report failed or skipped checks.

## References

- [components-and-hooks.md](references/components-and-hooks.md) — Read when designing functional components, custom hooks, or optimizing React rendering performance.
- [routing-and-state.md](references/routing-and-state.md) — Read when configuring React Router routes/guards, local/global state, or Axios API clients.
- [forms-and-ui.md](references/forms-and-ui.md) — Read when building forms with React Hook Form + Zod or integrating Shadcn UI components.
- [testing.md](references/testing.md) — Read when writing Vitest + React Testing Library unit tests or Playwright E2E tests.
