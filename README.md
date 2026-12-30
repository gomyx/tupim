# vixag

vixag is a small Python tool for trace scan on log files: it reads input, reports what it finds, and exits with a clear status code.

vixag: compact log utility for trace scan (python)


## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m vixag input.log
```

Or from code:

```python
from main import run

status = run(["--fix", "data.log"])
print(status)
```

Exit status is 0 when every line passes, 1 when something needs attention, 2 on bad input.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Does it change my log files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**What about very large inputs?**
It streams lines where the format allows, so memory stays roughly flat.


## Example report

```
vixag: line 1: ok - timestamps come in several formats in the same file once ser
vixag: line 2: ok - ANSI colour codes end up in files when a TTY is detected wro
vixag: line 3: warn - multi-line stack traces break line-oriented tools
vixag: line 4: fix - log rotation can split one event across two files
vixag: line 5: warn - trace IDs may be hex, UUIDs or base64 depending on the trace
vixag: line 6: ok - time zones are often implied rather than written
```
