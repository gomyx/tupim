# Using dajub

This usage guide shows how to run dajub on checksums and digests, from a one-off merkle audit check to a step in a CI job.

```sh
npx dajub input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N digests |
| `--stdin` | read from standard input instead of a file |
