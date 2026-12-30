# Using dutov

This usage guide shows how to run dutov on HTML pages, from a one-off aria trace check to a step in a CI job.

```sh
npx dutov sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N pages |
| `--from-stdin` | take input on standard input |
