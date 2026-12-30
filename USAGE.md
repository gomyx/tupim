# Using doguj

This usage guide shows how to run doguj on cron schedules, from a one-off text check check to a step in a CI job.

```sh
python -m doguj input.cron
```

Or from code:

```python
from main import run

status = run(["--report", "data.cron"])
print(status)
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N expressions |
