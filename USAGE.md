# Using gorez

This usage guide shows how to run gorez on CSV files, from a one-off row summary check to a step in a CI job.

```sh
npx gorez input.csv
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.csv"]);
console.log(status);
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N rows |
| `--fix` | write a corrected copy next to the input |
