# hicog

Use hicog when you want iframe fix on HTML pages to fail loudly in CI instead of quietly in production.

Iframe fix checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Inline event handlers block a strict content security policy. That alone justifies a check. Add the fact that heading levels are often skipped, which hurts navigation for screen readers.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx hicog sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |

## Checks

- A canonical link only helps when it points to a reachable page.
- The lang attribute affects hyphenation and screen reader voice.
- Browsers repair broken markup differently than strict parsers.
- Relative links resolve against the base element when one is present.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads pages incrementally, so memory use stays low.

**Does it touch the original HTML pages?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Inline event handlers block a strict content security policy. Heading levels are often skipped, which hurts navigation for screen readers. A canonical link only helps when it points to a reachable page. The lang attribute affects hyphenation and screen reader voice. Browsers repair broken markup differently than strict parsers. Relative links resolve against the base element when one is present.

## Example run

```
[WARN] hicog page=1 inline event handlers block a strict content security policy
[FIXABLE] hicog page=2 heading levels are often skipped, which hurts navigation for
[OK] hicog page=3 a canonical link only helps when it points to a reachable pa
[FIXABLE] hicog page=4 the lang attribute affects hyphenation and screen reader voi
[FIXABLE] hicog page=5 browsers repair broken markup differently than strict parser
[OK] hicog page=6 relative links resolve against the base element when one is 
[FIXABLE] hicog page=7 inline event handlers block a strict content security policy
[WARN] hicog page=8 heading levels are often skipped, which hurts navigation for
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Stable ordering of results. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.
