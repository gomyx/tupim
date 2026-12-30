# Using pefok

This usage guide shows how to run pefok on SQL statements, from a one-off seq fix check to a step in a CI job.

```sh
python -m pefok input.sql
```

Or from code:

```python
from main import run

status = run(["--fix", "data.sql"])
print(status)
```

Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N statements |
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |
