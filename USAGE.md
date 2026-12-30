# Using lelas

This usage guide shows how to run lelas on environment files, from a one-off secret summary check to a step in a CI job.

```sh
npx lelas input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N variables |
| `--stdin` | read from standard input instead of a file |
