# Using habiz

This usage guide shows how to run habiz on HTML pages, from a one-off heading levels check to a step in a CI job.

```sh
npx habiz sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N pages |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
