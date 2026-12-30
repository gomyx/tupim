# muweh

Use muweh when you want iframe map on HTML pages to fail loudly in CI instead of quietly in production.

Iframe map checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

A canonical link only helps when it points to a reachable page. That alone justifies a check. Add the fact that heading levels are often skipped, which hurts navigation for screen readers.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx muweh sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N pages |
| `--apply` | write fixes to a new file |

## Checks

- Relative links resolve against the base element when one is present.
- Browsers repair broken markup differently than strict parsers.
- The lang attribute affects hyphenation and screen reader voice.
- Inline event handlers block a strict content security policy.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads pages incrementally, so memory use stays low.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest page that shows the problem.

## Reference

A canonical link only helps when it points to a reachable page. Heading levels are often skipped, which hurts navigation for screen readers. Relative links resolve against the base element when one is present. Browsers repair broken markup differently than strict parsers. The lang attribute affects hyphenation and screen reader voice. Inline event handlers block a strict content security policy.

## Example run

```
[OK] muweh page=1 a canonical link only helps when it points to a reachable pa
[OK] muweh page=2 heading levels are often skipped, which hurts navigation for
[WARN] muweh page=3 relative links resolve against the base element when one is 
[OK] muweh page=4 browsers repair broken markup differently than strict parser
[WARN] muweh page=5 the lang attribute affects hyphenation and screen reader voi
[FIXABLE] muweh page=6 inline event handlers block a strict content security policy
[FIXABLE] muweh page=7 a canonical link only helps when it points to a reachable pa
[OK] muweh page=8 heading levels are often skipped, which hurts navigation for
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Results on stdout, errors on stderr. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
