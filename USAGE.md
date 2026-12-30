# Using vobez

This usage guide shows how to run vobez on HTML pages, from a one-off aria summary check to a step in a CI job.

```sh
npx vobez sample.html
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
| `--first N` | check only the first N pages |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
