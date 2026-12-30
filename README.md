# hocuq

hocuq grew out of a script I kept copying between projects to handle csp fix in HTTP exchanges.

hocuq: compact http utility for csp fix (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m hocuq input.http
```

Or from code:

```python
from main import run

status = run(["--report", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |

## Why

The tool exists because a CORS preflight is only sent for non-simple methods or headers. A related trap is that Access-Control-Allow-Origin cannot be '*' when credentials are included.

## Edge cases it handles

- Vary: Origin is needed when the allowed origin depends on the request.
- Header names are case-insensitive but some proxies still mangle them.
- A 304 response carries no body, so validators matter.

## FAQ

**What about very large inputs?**
It streams requests where the format allows, so memory stays roughly flat.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

A CORS preflight is only sent for non-simple methods or headers. Access-Control-Allow-Origin cannot be '*' when credentials are included. Vary: Origin is needed when the allowed origin depends on the request. Header names are case-insensitive but some proxies still mangle them. A 304 response carries no body, so validators matter. Redirects drop or keep the method depending on the status code.

## Example report

```
hocuq: request 1: warn - a CORS preflight is only sent for non-simple methods or head
hocuq: request 2: fix - Access-Control-Allow-Origin cannot be '*' when credentials a
hocuq: request 3: ok - Vary: Origin is needed when the allowed origin depends on th
hocuq: request 4: warn - header names are case-insensitive but some proxies still man
hocuq: request 5: fix - a 304 response carries no body, so validators matter
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Defaults are strict; flags relax them. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

## Scope

hocuq only handles csp fix for HTTP exchanges. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
