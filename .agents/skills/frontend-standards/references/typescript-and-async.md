## Guidelines

- Enable `strict: true` in `tsconfig.json`; use explicit types for public API boundaries, discriminated unions for state machines, and `unknown` + narrowing instead of `any`.
- Use modern ESNext idioms (`const` by default, optional chaining `?.`, nullish coalescing `??`, `Array.prototype.at`, `Object.hasOwn`, structured cloning).
- Cancel superseded or unmounted async requests with `AbortController`, use `Promise.all` for independent parallel fetches, and handle partial failures with `Promise.allSettled`.
- Never use `any`, non-null assertions (`!`) without proven guards, floating unhandled promises, or sequential `await` inside loops for independent requests.

## Patterns

### Discriminated Union State & Cancellable Fetch

```ts
export type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: T };

export async function fetchJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  return (await response.json()) as T;
}
```

## Verification

- Run `npx tsc --noEmit` verifying zero type errors under `strict: true`.
- Verify async effects/hooks abort in-flight requests on cleanup or input change.
- Report failed or skipped checks.
