# judaj

judaj handles base sort for URLs with no configuration and no third-party packages.

judaj - base sort for URLs, in Python


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Running it

```sh
python -m judaj sample.url
```

From code:

```python
from main import run

code = run(["--write", "sample.url"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Motivation

Background. Query parameter order is not significant to most servers but breaks naive caching. On top of that, internationalized domain names are compared in punycode form.

## Getting it

```sh
pip install git+https://github.com/gomyx/tupim
```

Single file, standard library only. Works on Python 3.10 or newer.

## What it catches

- A path of /a/../b normalizes to /b, which some proxies skip.
- The WHATWG URL standard and RFC 3986 parse some inputs differently.
- Percent-encoding is case-insensitive in hex digits but many tools compare bytes.
- Default ports (80, 443) are usually dropped in canonical form.

## Flags

| Option | Effect |
|---|---|
| `--write` | save a repaired copy as <input>.fixed |
| `-` | read from stdin |
| `--silent` | suppress output; rely on the exit code |
| `--fail-fast` | stop at the first finding |
| `--format ndjson` | one JSON object per finding |

## Known gaps

Malformed URLs are flagged, not repaired.

## Questions

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**Will it modify my URLs?**
No. `--write` creates a separate file and leaves the original alone.


## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on URLs

Query parameter order is not significant to most servers but breaks naive caching. Internationalized domain names are compared in punycode form. A path of /a/../b normalizes to /b, which some proxies skip. The WHATWG URL standard and RFC 3986 parse some inputs differently. Percent-encoding is case-insensitive in hex digits but many tools compare bytes. Default ports (80, 443) are usually dropped in canonical form.

## Sample output

```
judaj [pass] URL #1: query parameter order is not significant to most servers but
judaj [repair] URL #2: internationalized domain names are compared in punycode form
judaj [repair] URL #3: a path of /a/../b normalizes to /b, which some proxies skip
judaj [note] URL #4: the WHATWG URL standard and RFC 3986 parse some inputs diffe
judaj [note] URL #5: percent-encoding is case-insensitive in hex digits but many 
judaj [note] URL #6: default ports (80, 443) are usually dropped in canonical for
judaj [repair] URL #7: query parameter order is not significant to most servers but
judaj [note] URL #8: internationalized domain names are compared in punycode form
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Output is ordered and reproducible. Findings go to stdout, diagnostics to stderr. Flags only, no config file.

## History

- v0.1.0: initial tagged release.
