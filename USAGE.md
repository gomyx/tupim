# Using qaviz

This usage guide shows how to run qaviz on HTTP exchanges, from a one-off angle guard check to a step in a CI job.

```sh
npx qaviz input.http
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.http"]);
console.log(status);
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N requests |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
