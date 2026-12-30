# Using quwud

This usage guide shows how to run quwud on cron schedules, from a one-off text check check to a step in a CI job.

```sh
python -m quwud input.cron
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
| `--report json` | print findings as one JSON object per line |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N expressions |
| `--strict` | fail on the first problem instead of collecting all of them |
