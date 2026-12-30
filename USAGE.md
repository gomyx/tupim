# Using gojom

This usage guide shows how to run gojom on HTML pages, from a one-off heading levels check to a step in a CI job.

```sh
npx gojom sample.html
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
| `--first N` | check only the first N pages |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
