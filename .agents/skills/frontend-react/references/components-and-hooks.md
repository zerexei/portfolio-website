## Guidelines

- Write pure, typed functional components; keep JSX shallow by extracting focused subcomponents rather than deeply nested conditionals.
- Encapsulate reusable stateful/side-effect logic in custom `use*` hooks with explicit return types and cleanup functions (abort in-flight fetches, clear timers/listeners).
- Co-locate derived values inline (compute during render rather than syncing with `useEffect`); use stable unique `key` props in lists (never array index for dynamic lists).
- Apply `React.memo`, `useMemo`, and `useCallback` selectively for measured hot paths or referential stability—not by default.
- Code-split heavy routes/modals with `React.lazy` + `<Suspense>` and wrap risky subtrees in Error Boundaries.

## Patterns

### Custom Hook with `AbortController` Cleanup

```ts
import { useEffect, useState } from 'react';

export function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    fetch(url, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((json: T) => { setData(json); setError(null); })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Request failed');
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [url]);

  return { data, error, loading };
}
```

## Verification

- Verify hooks clean up subscriptions and abort in-flight requests on unmount.
- Verify no missing `useEffect` dependencies or array-index keys on reorderable lists.
- Report failed or skipped checks.
