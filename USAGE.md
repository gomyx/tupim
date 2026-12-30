# Using recen

This usage guide shows how to run recen on image metadata, from a one-off iptc stats check to a step in a CI job.

```sh
python -m recen sample.exif
```

From code:

```python
from main import run

code = run(["--stop", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N tags |
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
