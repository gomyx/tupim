# Using zuvim

This usage guide shows how to run zuvim on media types, from a one-off vendor sort check to a step in a CI job.

```sh
npx zuvim sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
