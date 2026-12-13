# Agent instructions

Read [the frontend architecture guide](docs/agent/architecture.md) before adding or moving frontend modules. Use Bun with the committed `bun.lock` and run `bun run typecheck`, `bun run check`, and `bun run check:deps` after changes. A production build needs `VITE_PODCAST_RSS` set to a valid RSS URL.

`bun run typecheck` runs the TypeScript 7 CLI via `typescript-native`. The Netlify toolchain uses the TypeScript 6 JavaScript API from `typescript`.
