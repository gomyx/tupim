# Using xowes

This usage guide shows how to run xowes on calendar files, from a one-off recurrence id check to a step in a CI job.

```sh
npx xowes sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N events |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
