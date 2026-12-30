# rejit

This tool validates HTML pages for iframe fix and reports problems in a stable, sortable format.

Iframe fix checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

What goes wrong in practice: browsers repair broken markup differently than strict parsers; and separately, a canonical link only helps when it points to a reachable page.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx rejit sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |

## Checks

- Relative links resolve against the base element when one is present.
- The lang attribute affects hyphenation and screen reader voice.
- Inline event handlers block a strict content security policy.

## Common questions

**Does it touch the original HTML pages?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Browsers repair broken markup differently than strict parsers. A canonical link only helps when it points to a reachable page. Relative links resolve against the base element when one is present. The lang attribute affects hyphenation and screen reader voice. Inline event handlers block a strict content security policy. Heading levels are often skipped, which hurts navigation for screen readers.

## Example run

```
[FIXABLE] rejit page=1 browsers repair broken markup differently than strict parser
[OK] rejit page=2 a canonical link only helps when it points to a reachable pa
[WARN] rejit page=3 relative links resolve against the base element when one is 
[WARN] rejit page=4 the lang attribute affects hyphenation and screen reader voi
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

rejit only handles iframe fix for HTML pages. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
