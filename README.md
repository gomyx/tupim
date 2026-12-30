# tefir

tefir grew out of a script I kept copying between projects to handle keepalive guard in HTTP exchanges.

tefir: compact http utility for keepalive guard (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Usage

```sh
python -m tefir input.http
```

Or from code:

```python
from main import run

status = run(["--report", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: Access-Control-Allow-Origin cannot be '*' when credentials are included, and header names are case-insensitive but some proxies still mangle them.

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Edge cases it handles

- A CORS preflight is only sent for non-simple methods or headers.
- A 304 response carries no body, so validators matter.
- Redirects drop or keep the method depending on the status code.
- Vary: Origin is needed when the allowed origin depends on the request.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N requests |
| `--fix` | write a corrected copy next to the input |

## Limitations

Locale-specific formats are detected but not converted.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Does it change my HTTP exchanges?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Access-Control-Allow-Origin cannot be '*' when credentials are included. Header names are case-insensitive but some proxies still mangle them. A CORS preflight is only sent for non-simple methods or headers. A 304 response carries no body, so validators matter. Redirects drop or keep the method depending on the status code. Vary: Origin is needed when the allowed origin depends on the request.

## Example report

```
tefir: request 1: ok - Access-Control-Allow-Origin cannot be '*' when credentials a
tefir: request 2: ok - header names are case-insensitive but some proxies still man
tefir: request 3: fix - a CORS preflight is only sent for non-simple methods or head
tefir: request 4: fix - a 304 response carries no body, so validators matter
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
