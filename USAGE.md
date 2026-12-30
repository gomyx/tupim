# Using cediz

This usage guide shows how to run cediz on YAML documents, from a one-off doc map check to a step in a CI job.

```sh
npx cediz sample.yaml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--fail-fast", "sample.yaml"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--silent` | suppress output; rely on the exit code |
| `--format ndjson` | one JSON object per finding |
| `--limit N` | inspect at most N documents |
| `-` | read from stdin |
| `--fail-fast` | stop at the first finding |
