# Using ratil

This usage guide shows how to run ratil on dates and durations, from a one-off iso watch check to a step in a CI job.

```sh
npx ratil sample.time
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--write", "sample.time"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `-` | read from stdin |
| `--limit N` | inspect at most N timestamps |
| `--silent` | suppress output; rely on the exit code |
