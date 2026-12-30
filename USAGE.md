# Using loruv

This usage guide shows how to run loruv on HTML pages, from a one-off noscript trace check to a step in a CI job.

```sh
npx loruv sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N pages |
| `--stop` | halt after the first failing check |
