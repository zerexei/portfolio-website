## Guidelines

- Test user-visible behavior with Vitest + React Testing Library: query by accessible role/label (`getByRole`, `getByLabelText`) instead of CSS classes or internal state.
- Simulate real interactions with `@testing-library/user-event` rather than raw `fireEvent`.
- Reserve Playwright E2E tests for critical user journeys (auth, core CRUD, checkout); use `page.getByRole`/`getByLabel` and web-first `await expect(...)` assertions (never `waitForTimeout`).
- Mock network boundaries (MSW / mocked API client), not child components unnecessarily.

## Patterns

### Vitest + React Testing Library Test

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';

it('shows validation error for invalid email', async () => {
  const onSubmit = vi.fn();
  render(<InviteForm onSubmit={onSubmit} />);

  await userEvent.type(screen.getByLabelText(/email/i), 'bad-email');
  await userEvent.click(screen.getByRole('button', { name: /send invite/i }));

  expect(await screen.findByRole('alert')).toHaveTextContent(/valid work email/i);
  expect(onSubmit).not.toHaveBeenCalled();
});
```

## Verification

- Run `npx vitest run` and confirm zero act warnings or flaky async assertions.
- Run `npx playwright test` for critical E2E flows.
- Report failed or skipped checks.
