# Using toxiq

This usage guide shows how to run toxiq on log files, from a one-off rotate diff check to a step in a CI job.

```sh
python -m toxiq input.log
```

Or from code:

```python
from main import run

status = run(["--strict", "data.log"])
print(status)
```

Exit status is 0 when every line passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |
| `--max N` | stop after N lines |
| `--strict` | fail on the first problem instead of collecting all of them |
