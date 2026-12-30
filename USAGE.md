# Using vowok

This usage guide shows how to run vowok on media types, from a one-off text check check to a step in a CI job.

```sh
npx vowok sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N types |
| `--no-output` | only the exit status matters |
