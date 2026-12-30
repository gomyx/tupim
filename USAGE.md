# Using wuqeg

This usage guide shows how to run wuqeg on UUIDs and IDs, from a one-off case trace check to a step in a CI job.

```sh
npx wuqeg sample.uuid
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
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N identifiers |
| `--apply` | write fixes to a new file |
