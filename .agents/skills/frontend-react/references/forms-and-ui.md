## Guidelines

- Validate all forms with React Hook Form + Zod (`zodResolver`) and derive TypeScript types directly via `z.infer<typeof schema>`.
- Display field-level errors inline (`role="alert"`, `aria-invalid`, `aria-describedby`), disable submit buttons while `isSubmitting`, and map server validation errors back to fields with `setError`.
- Use Shadcn UI accessible primitives composed with project semantic tokens (or `@adrelle/design-system` when present in `package.json`); avoid overriding built-in keyboard/focus behavior.
- Never rely solely on HTML5 browser popups (`noValidate` + explicit accessible errors) or duplicate validation schemas between JS and TS types.

## Patterns

### Mapping API Field Errors into React Hook Form

```ts
try {
  await apiClient.post('/v1/orders', values);
} catch (err) {
  if (axios.isAxiosError(err) && err.response?.data?.errors) {
    for (const [field, message] of Object.entries(err.response.data.errors)) {
      form.setError(field as keyof FormValues, { message: String(message) });
    }
  }
}
```

## Verification

- Verify invalid inputs show inline accessible errors without submitting network requests.
- Verify Shadcn UI dialogs, selects, and popovers preserve keyboard and focus-trap behavior.
- Report failed or skipped checks.
