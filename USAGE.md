# Using lozif

This usage guide shows how to run lozif on UUIDs and IDs, from a one-off ksuid fix check to a step in a CI job.

```sh
npx lozif sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N identifiers |
| `--no-output` | only the exit status matters |
