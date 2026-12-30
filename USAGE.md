# Using nusoz

This usage guide shows how to run nusoz on archives, from a one-off meta charset check to a step in a CI job.

```sh
python -m nusoz sample.zip
```

From code:

```python
from main import run

code = run(["--stop", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N entrys |
| `--no-output` | only the exit status matters |
