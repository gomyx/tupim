# zusal

zusal exists because iframe trace on HTML pages kept going wrong in our scripts.

Iframe trace checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
npx zusal sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: a canonical link only helps when it points to a reachable page; and separately, the lang attribute affects hyphenation and screen reader voice.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Checks

- Relative links resolve against the base element when one is present.
- Browsers repair broken markup differently than strict parsers.
- Heading levels are often skipped, which hurts navigation for screen readers.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N pages |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

A canonical link only helps when it points to a reachable page. The lang attribute affects hyphenation and screen reader voice. Relative links resolve against the base element when one is present. Browsers repair broken markup differently than strict parsers. Heading levels are often skipped, which hurts navigation for screen readers. Inline event handlers block a strict content security policy.

## Example run

```
[OK] zusal page=1 a canonical link only helps when it points to a reachable pa
[FIXABLE] zusal page=2 the lang attribute affects hyphenation and screen reader voi
[WARN] zusal page=3 relative links resolve against the base element when one is 
[FIXABLE] zusal page=4 browsers repair broken markup differently than strict parser
[WARN] zusal page=5 heading levels are often skipped, which hurts navigation for
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

zusal only handles iframe trace for HTML pages. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
