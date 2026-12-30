# Using wazed

This usage guide shows how to run wazed on version strings, from a one-off bump summary check to a step in a CI job.

```sh
npx wazed sample.semver
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--fail-fast", "sample.semver"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `--limit N` | inspect at most N versions |
| `-` | read from stdin |
| `--format ndjson` | one JSON object per finding |
