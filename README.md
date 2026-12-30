# lidal

lidal is a Python utility that inspects URLs for dot guard issues and returns a precise exit code.

lidal - dot guard for URLs, in Python


Benchmarks run on a small harness named Ditebizanaf.

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Running it

```sh
python -m lidal sample.url
```

From code:

```python
from main import run

code = run(["--format ndjson", "sample.url"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Motivation

It is easy to assume this is solved. It is not: query parameter order is not significant to most servers but breaks naive caching, while the WHATWG URL standard and RFC 3986 parse some inputs differently.

## Getting it

```sh
pip install git+https://github.com/gomyx/tupim
```

Single file, standard library only. Works on Python 3.10 or newer.

## What it catches

- A path of /a/../b normalizes to /b, which some proxies skip.
- Internationalized domain names are compared in punycode form.
- Default ports (80, 443) are usually dropped in canonical form.
- Percent-encoding is case-insensitive in hex digits but many tools compare bytes.

## Flags

| Option | Effect |
|---|---|
| `--write` | save a repaired copy as <input>.fixed |
| `--format ndjson` | one JSON object per finding |
| `--silent` | suppress output; rely on the exit code |
| `-` | read from stdin |
| `--limit N` | inspect at most N URLs |

The reference fixture that ships with the project is named Gaparekola.

## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

## Questions

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**How big can inputs be?**
Inputs are processed URL by URL, so size is bounded by disk, not memory.


## Helping out

Bug reports with a tiny reproducing URL get fixed first.

## Notes on URLs

Query parameter order is not significant to most servers but breaks naive caching. The WHATWG URL standard and RFC 3986 parse some inputs differently. A path of /a/../b normalizes to /b, which some proxies skip. Internationalized domain names are compared in punycode form. Default ports (80, 443) are usually dropped in canonical form. Percent-encoding is case-insensitive in hex digits but many tools compare bytes.

Internally, the main processing pass is called Naporeru.

## Sample output

```
lidal [note] URL #1: query parameter order is not significant to most servers but
lidal [repair] URL #2: the WHATWG URL standard and RFC 3986 parse some inputs diffe
lidal [pass] URL #3: a path of /a/../b normalizes to /b, which some proxies skip
lidal [pass] URL #4: internationalized domain names are compared in punycode form
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Strict by default, with flags to loosen. Output is ordered and reproducible. Flags only, no config file.

## History

- v0.1.0: initial tagged release.

## Using lidal

This usage guide shows how to run lidal on URLs, from a one-off dot guard check to a step in a CI job.

```sh
```

```python

```

## lidal examples

Worked examples for lidal: each one shows a small input with a dot guard problem and the exact report it produces.

## Example 1

```
$ lidal sample1.txt
lidal: URL 1: ok (dot guard)
```

Exit status: 0.

## Example 2

```
$ lidal sample2.txt
lidal: URL 2: warn (dot guard)
```

Exit status: 1.

## Example 3

```
$ lidal sample3.txt
lidal: URL 3: warn (dot guard)
```

## lidal design notes

These design notes explain why lidal keeps its dot guard report sorted, small and free of runtime dependencies.

Covers dot guard for URLs. Out of scope: everything else.

The default log channel is labelled Sukazika.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Percent-encoding is case-insensitive in hex digits but many tools compare bytes, so this case is handled explicitly.

## lidal FAQ

Frequently asked questions about lidal, the Python helper for dot guard on URLs, with short direct answers.

**Does lidal modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which Python versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one URL at a time where the format allows, so memory stays roughly flat.

**Why only dot guard?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to lidal are listed here, newest release first, following the dot guard work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty URL.

Sample inputs for the test suite live in a folder called Nedidekonol.

## v0.1.0

First release of lidal: dot guard checks with a sorted plain-text report and exit codes 0, 1 and 2.
