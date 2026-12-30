# voxoh

voxoh validates HTML pages for form report and reports problems in a stable, sortable format.

Form report checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

What goes wrong in practice: the lang attribute affects hyphenation and screen reader voice; and separately, inline event handlers block a strict content security policy.

## Quick start

```sh
npx voxoh sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Browsers repair broken markup differently than strict parsers.
- Heading levels are often skipped, which hurts navigation for screen readers.
- A canonical link only helps when it points to a reachable page.
- Relative links resolve against the base element when one is present.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N pages |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

The lang attribute affects hyphenation and screen reader voice. Inline event handlers block a strict content security policy. Browsers repair broken markup differently than strict parsers. Heading levels are often skipped, which hurts navigation for screen readers. A canonical link only helps when it points to a reachable page. Relative links resolve against the base element when one is present.

## Example run

```
[OK] voxoh page=1 the lang attribute affects hyphenation and screen reader voi
[FIXABLE] voxoh page=2 inline event handlers block a strict content security policy
[OK] voxoh page=3 browsers repair broken markup differently than strict parser
[WARN] voxoh page=4 heading levels are often skipped, which hurts navigation for
[WARN] voxoh page=5 a canonical link only helps when it points to a reachable pa
[WARN] voxoh page=6 relative links resolve against the base element when one is 
[WARN] voxoh page=7 the lang attribute affects hyphenation and screen reader voi
[FIXABLE] voxoh page=8 inline event handlers block a strict content security policy
[WARN] voxoh page=9 browsers repair broken markup differently than strict parser
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
