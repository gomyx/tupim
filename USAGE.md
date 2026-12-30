# Using gopuw

This usage guide shows how to run gopuw on measured quantities, from a one-off percent score check to a step in a CI job.

```sh
npx gopuw sample.units
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--write", "sample.units"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `-` | read from stdin |
| `--limit N` | inspect at most N quantitys |
| `--silent` | suppress output; rely on the exit code |
| `--format ndjson` | one JSON object per finding |
