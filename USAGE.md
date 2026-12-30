# Using tajaz

This usage guide shows how to run tajaz on network identifiers, from a one-off bogon audit check to a step in a CI job.

```sh
python -m tajaz input.net
```

Or from code:

```python
from main import run

status = run(["--report", "data.net"])
print(status)
```

Exit status is 0 when every record passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N records |
| `--report json` | print findings as one JSON object per line |
| `--stdin` | read from standard input instead of a file |
