# Using cigos

This usage guide shows how to run cigos on calendar files, from a one-off tzid map check to a step in a CI job.

```sh
npx cigos sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N events |
| `--json` | emit a JSON array of findings |
