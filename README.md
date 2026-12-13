# shutiao-life

A minimal TanStack Start app with Tailwind CSS v4 and shadcn/ui.

```bash
bun install
bun --bun run dev
```

Edit `src/routes/index.tsx` to get started. Add route files under
`src/routes`; TanStack Router updates `src/routeTree.gen.ts` for you.

Add shadcn components with `bunx --bun shadcn@latest add <component>`.
The CLI places UI primitives under `src/shared/ui`. Theme tokens live in
`src/styles.css`.

Build the production app with:

```bash
bun --bun run build
```
