# Agent instructions

Use Bun for dependency installation and project scripts. Use `@/` for imports from `src/` when an alias is useful. Run `bun run lint`, `bun run typecheck`, and `bun run build` as applicable to your changes.

## Commit workflow

- Commit and push only when the user explicitly requests the corresponding action.
- When splitting a large working tree across several commits, show the proposed headers and bullet lists and get confirmation before staging or committing.
- Stage the intended changes and review them with `git diff --cached`. Keep unrelated edits, secrets, and `.env` files out of commits.
- Agents write messages and commit non-interactively. Human contributors can run `bun run cz` for the cz-git prompt.
- Use Lefthook on normal Git commands. Before committing, Tailwind Lint fixes classes in supported staged files, then Biome formats them and Lefthook re-stages the fixes. Commitlint checks messages, and the pre-push hook runs the TypeScript check.
- Keep each commit focused on one independently revertible change. Put foundational commits first, group small changes that serve the same outcome, and keep a file's related edits together.

## Commit message format

Write the header and body in English.

```text
:recycle: refactor(home): move episode list

- Keep episode listing and pagination in the home slice
- Verify that changing pages preserves the current player
```

- Use `:emoji: type(scope): subject` for the header. Keep the full header within 50 characters. Start the subject with a lowercase imperative verb and omit the final period.
- Scope names the main area affected by the change. Omit it when no single scope applies. Add `!` before the colon for a breaking change.
- Include one sentence per hyphenated body bullet, with a blank line after the header and at most 100 characters per line. Describe the behavior, relevant edge cases, and verification. Keep file paths and prose paragraphs out of the body.

| Type       | Emoji                |
| ---------- | -------------------- |
| `feat`     | `:sparkles:`         |
| `fix`      | `:bug:`              |
| `docs`     | `:memo:`             |
| `style`    | `:lipstick:`         |
| `refactor` | `:recycle:`          |
| `perf`     | `:zap:`              |
| `test`     | `:white_check_mark:` |
| `build`    | `:package:`          |
| `ci`       | `:ferris_wheel:`     |
| `chore`    | `:hammer:`           |
| `revert`   | `:rewind:`           |
