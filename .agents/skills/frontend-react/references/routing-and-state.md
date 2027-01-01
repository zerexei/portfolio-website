## Guidelines

- Define routes centrally with `createBrowserRouter`; lazy-load route bundles and enforce authentication/role guards before rendering protected pages.
- Keep state minimal and scoped: local `useState` for component UI, Context or lightweight store for cross-cutting UI state, and explicit async status for server data.
- Centralize HTTP calls in a single Axios instance with `baseURL`, explicit `timeout`, `withCredentials` (when using cookies), and interceptors handling `401` refresh/redirect and RFC 7807 errors.
- Never scatter raw `fetch`/`axios` calls with hardcoded URLs across components or duplicate server data into global state unnecessarily.

## Patterns

### Shared Axios API Client

```ts
import axios from 'axios';

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10_000,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      window.location.assign('/login');
    }
    return Promise.reject(error);
  },
);
```

## Verification

- Verify unauthenticated navigation to protected routes redirects cleanly to `/login`.
- Verify API client sets an explicit timeout and handles `401`/`4xx`/`5xx` consistently.
- Report failed or skipped checks.
