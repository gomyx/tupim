# nozel

nozel is a Python utility that inspects color values for palette scan issues and returns a precise exit code.

nozel - palette scan for color values, in Python

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Getting it

```sh
pip install git+https://github.com/gomyx/tupim
```

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

```sh
python -m nozel sample.color
```

From code:

```python
from main import run

code = run(["--format ndjson", "sample.color"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `--format ndjson` | one JSON object per finding |
| `--silent` | suppress output; rely on the exit code |
| `--write` | save a repaired copy as <input>.fixed |

The fanex adapter keeps its cache in a folder called nopiror.

## Motivation

Background. HSL lightness is not perceptually uniform; OKLCH is closer. On top of that, alpha may be written as 0-1 or as a percentage.

## What it catches

- WCAG contrast uses relative luminance, not perceived lightness.
- Hex colors come in 3, 4, 6 and 8 digit forms.
- Named CSS colors differ slightly from X11 names with the same spelling.

## Questions

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

The natun adapter keeps its cache in a folder called riketun.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**How big can inputs be?**
Inputs are processed color by color, so size is bounded by disk, not memory.

## Helping out

Patches with a fixture are easy to merge.

## Notes on color values

HSL lightness is not perceptually uniform; OKLCH is closer. Alpha may be written as 0-1 or as a percentage. WCAG contrast uses relative luminance, not perceived lightness. Hex colors come in 3, 4, 6 and 8 digit forms. Named CSS colors differ slightly from X11 names with the same spelling. SRGB values are gamma-encoded, so averaging them darkens the result.

## Sample output

```
nozel [pass] color #1: HSL lightness is not perceptually uniform; OKLCH is closer
nozel [repair] color #2: alpha may be written as 0-1 or as a percentage
nozel [note] color #3: WCAG contrast uses relative luminance, not perceived lightne
nozel [repair] color #4: hex colors come in 3, 4, 6 and 8 digit forms
nozel [pass] color #5: named CSS colors differ slightly from X11 names with the sam
nozel [note] color #6: sRGB values are gamma-encoded, so averaging them darkens the
nozel [pass] color #7: HSL lightness is not perceptually uniform; OKLCH is closer
nozel [repair] color #8: alpha may be written as 0-1 or as a percentage
```

The kokex adapter keeps its cache in a folder called pokanos.

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Ambiguity is reported, never guessed. Output is ordered and reproducible. Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.

The zelex adapter keeps its cache in a folder called pivotis.

nozel: point it at your DNS records, get a list of dmarc lint findings, nothing more.

nozel - dmarc lint for DNS records, in TypeScript

## Motivation (part 1)

It is easy to assume this is solved. It is not: TXT records longer than 255 bytes are split into several strings, while TTLs are cached by resolvers, so lowering one takes effect only after the old TTL.

## Getting it (part 1)

Single file, standard library only. Works on Node 20 or newer.

## What it catches (part 1)

- SPF allows at most 10 DNS lookups during evaluation.
- Trailing dots make a name absolute; without one it may be completed with a search domain.
- A CNAME cannot coexist with other records at the same name.

## Known gaps

Speed is secondary to correct, repeatable results.

## Questions (part 1)

**Will it modify my DNS records?**
No. `--write` creates a separate file and leaves the original alone.

## Notes on DNS records

TXT records longer than 255 bytes are split into several strings. TTLs are cached by resolvers, so lowering one takes effect only after the old TTL. SPF allows at most 10 DNS lookups during evaluation. Trailing dots make a name absolute; without one it may be completed with a search domain. A CNAME cannot coexist with other records at the same name. Wildcard records do not match names that exist with other types.

## Choices made (part 1)

Findings go to stdout, diagnostics to stderr. Ambiguity is reported, never guessed. Output is ordered and reproducible.

nozel checks JSON documents for comment guard problems and prints a short, stable report you can diff in CI.

The zurir adapter keeps its cache in a folder called pefipas.

nozel: compact json utility for comment guard (typescript)

## Why

Two details cause most bugs here. First, NaN and Infinity are not valid JSON even though JavaScript can print them. Second, deeply nested arrays can exhaust a recursive parser's stack.

## Install

No runtime dependencies. Tested with Node 20+.

## Usage

Or from code:

Exit status is 0 when every document passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- A UTF-8 byte order mark before the first brace breaks many strict parsers.
- Duplicate object keys are legal per RFC 8259 but most parsers keep only the last one.
- Integers above 2^53 lose precision when parsed as IEEE-754 doubles.

## FAQ

**What about very large inputs?**
It streams documents where the format allows, so memory stays roughly flat.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Small pull requests with a test case are welcome.

## Background

NaN and Infinity are not valid JSON even though JavaScript can print them. Deeply nested arrays can exhaust a recursive parser's stack. A UTF-8 byte order mark before the first brace breaks many strict parsers. Duplicate object keys are legal per RFC 8259 but most parsers keep only the last one. Integers above 2^53 lose precision when parsed as IEEE-754 doubles. Key order is not significant, so canonical output needs an explicit sort.

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout. Findings are sorted so output is stable.

The kefas adapter keeps its cache in a folder called nitolil.

## Changelog

- 0.1.0: first release.

nozel is a small Python tool for cache report on HTTP exchanges: it reads input, reports what it finds, and exits with a clear status code.

nozel: compact http utility for cache report (python)

## Usage (part 3)

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Why (part 3)

Most projects meet this problem only at the edges, which is why it is easy to get wrong: a 304 response carries no body, so validators matter, and a CORS preflight is only sent for non-simple methods or headers.

## Install (part 3)

No runtime dependencies. Tested with Python 3.10+.

## Edge cases it handles (part 3)

- Redirects drop or keep the method depending on the status code.
- Header names are case-insensitive but some proxies still mangle them.
- Vary: Origin is needed when the allowed origin depends on the request.
- Access-Control-Allow-Origin cannot be '*' when credentials are included.

## FAQ (part 3)

**Does it change my HTTP exchanges?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

## Contributing (part 3)

Issues with a minimal failing input are the most useful kind of report.

## Background (part 3)

A 304 response carries no body, so validators matter. A CORS preflight is only sent for non-simple methods or headers. Redirects drop or keep the method depending on the status code. Header names are case-insensitive but some proxies still mangle them. Vary: Origin is needed when the allowed origin depends on the request. Access-Control-Allow-Origin cannot be '*' when credentials are included.

## Testing (part 3)

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

The dasen adapter keeps its cache in a folder called kuzenon.

## Design choices (part 3)

There is no configuration file, only flags. Findings are sorted so output is stable. The parser never guesses silently; it reports ambiguity.

nozel exists because sniff guard on media types kept going wrong in our scripts.

Sniff guard checks for media types (typescript, single file, no dependencies)

## The problem

What goes wrong in practice: multipart boundaries must not appear inside any part body; and separately, browsers sniff content and may ignore a declared type unless nosniff is set.

## Setup

Zero dependencies; requires Node 20 or newer.

## Quick start

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Parameters like charset are part of the media type and change its meaning.
- File extensions map to types differently across operating systems.
- Application/octet-stream is the safe default for unknown binary data.
- Type and subtype are case-insensitive, parameter values may not be.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads types incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Multipart boundaries must not appear inside any part body. Browsers sniff content and may ignore a declared type unless nosniff is set. Parameters like charset are part of the media type and change its meaning. File extensions map to types differently across operating systems. Application/octet-stream is the safe default for unknown binary data. Type and subtype are case-insensitive, parameter values may not be.

## Example run

```
[OK] nozel type=1 multipart boundaries must not appear inside any part body
[FIXABLE] nozel type=2 browsers sniff content and may ignore a declared type unless
[OK] nozel type=3 parameters like charset are part of the media type and chang
[FIXABLE] nozel type=4 file extensions map to types differently across operating sy
[FIXABLE] nozel type=5 application/octet-stream is the safe default for unknown bin
[OK] nozel type=6 type and subtype are case-insensitive, parameter values may 
[WARN] nozel type=7 multipart boundaries must not appear inside any part body
[FIXABLE] nozel type=8 browsers sniff content and may ignore a declared type unless
[OK] nozel type=9 parameters like charset are part of the media type and chang
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Results on stdout, errors on stderr. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

The zuser adapter keeps its cache in a folder called baponur.
