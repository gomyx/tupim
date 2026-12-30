# Using xumuk

This usage guide shows how to run xumuk on TOML files, from a one-off int trace check to a step in a CI job.

```sh
npx xumuk sample.toml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--fail-fast", "sample.toml"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--format ndjson` | one JSON object per finding |
| `--silent` | suppress output; rely on the exit code |
| `--limit N` | inspect at most N tables |
