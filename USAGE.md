# Using qajum

This usage guide shows how to run qajum on environment files, from a one-off defaults report check to a step in a CI job.

```sh
npx qajum input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N variables |
| `--report json` | print findings as one JSON object per line |
