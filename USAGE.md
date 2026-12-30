# Using tuqah

This usage guide shows how to run tuqah on YAML documents, from a one-off flow fix check to a step in a CI job.

```sh
npx tuqah sample.yaml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--write", "sample.yaml"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--limit N` | inspect at most N documents |
| `--format ndjson` | one JSON object per finding |
| `-` | read from stdin |
