# nucuh

nucuh is a small Python tool for redirect count on HTTP exchanges: it reads input, reports what it finds, and exits with a clear status code.

nucuh: compact http utility for redirect count (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m nucuh input.http
```

Or from code:

```python
from main import run

status = run(["--fix", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: header names are case-insensitive but some proxies still mangle them, and Vary: Origin is needed when the allowed origin depends on the request.

## Edge cases it handles

- Redirects drop or keep the method depending on the status code.
- A 304 response carries no body, so validators matter.
- Access-Control-Allow-Origin cannot be '*' when credentials are included.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Does it change my HTTP exchanges?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Header names are case-insensitive but some proxies still mangle them. Vary: Origin is needed when the allowed origin depends on the request. Redirects drop or keep the method depending on the status code. A 304 response carries no body, so validators matter. Access-Control-Allow-Origin cannot be '*' when credentials are included. A CORS preflight is only sent for non-simple methods or headers.

## Example report

```
nucuh: request 1: fix - header names are case-insensitive but some proxies still man
nucuh: request 2: ok - Vary: Origin is needed when the allowed origin depends on th
nucuh: request 3: warn - redirects drop or keep the method depending on the status co
nucuh: request 4: warn - a 304 response carries no body, so validators matter
nucuh: request 5: warn - Access-Control-Allow-Origin cannot be '*' when credentials a
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
