# Using soqaf

This usage guide shows how to run soqaf on text strings, from a one-off indent map check to a step in a CI job.

```sh
python -m soqaf input.txt
```

Or from code:

```python
from main import run

status = run(["--strict", "data.text"])
print(status)
```

Exit status is 0 when every string passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N strings |
| `--strict` | fail on the first problem instead of collecting all of them |
