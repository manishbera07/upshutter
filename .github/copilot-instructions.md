# Upshutter project guidance

- Keep the site in the Next.js App Router with TypeScript and the existing component patterns.
- Service and industry content belongs in `src/lib/content.ts`; avoid inventing company credentials, clients, awards, statistics, or contact details.
- Keep contact delivery server-side. Never expose provider credentials in client code or return success when delivery fails.
- Preserve accessible semantic HTML, keyboard support, responsive layouts, and reduced-motion behavior.
- Treat insights as demo content and privacy/terms copy as editable templates until reviewed and approved.
