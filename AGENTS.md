# EcommFlow architecture
- Keep TanStack Start routing and strict TypeScript for new integration code; migrated source screens are transpiled JSX to preserve the inspected React UI without altering its original business formulas.
- The migration layer expands original async screens into serializable React trees, preserving named client islands and dispatching only allowlisted actions through authenticated server functions.
- Legacy SQL is server-only through a service-role-only RPC; never expose SQL text as client input. Validate the caller and derive office and role server-side before any query.
- Preserve atomic legacy transactions by replaying a stable-ID statement prefix in rolled-back subtransactions and committing the full sequence once; never persist individual transaction steps.
- Store operator profile information separately from protected roles; the legacy operadores view preserves existing UI queries without making roles user-editable.
- Parse uploaded PDFs in the browser using the matching bundled PDF.js worker, then send extracted text to the verified server; never import PDF.js into Worker server code.
