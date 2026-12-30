# fosoj

fosoj exists because inline trace on HTML pages kept going wrong in our scripts.

Inline trace checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: a canonical link only helps when it points to a reachable page. Example two: browsers repair broken markup differently than strict parsers.

## Quick start

```sh
npx fosoj sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Heading levels are often skipped, which hurts navigation for screen readers.
- Inline event handlers block a strict content security policy.
- Relative links resolve against the base element when one is present.
- The lang attribute affects hyphenation and screen reader voice.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N pages |

## Not supported

No automatic repair of broken pages; they are listed instead.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

A canonical link only helps when it points to a reachable page. Browsers repair broken markup differently than strict parsers. Heading levels are often skipped, which hurts navigation for screen readers. Inline event handlers block a strict content security policy. Relative links resolve against the base element when one is present. The lang attribute affects hyphenation and screen reader voice.

## Example run

```
[OK] fosoj page=1 a canonical link only helps when it points to a reachable pa
[OK] fosoj page=2 browsers repair broken markup differently than strict parser
[OK] fosoj page=3 heading levels are often skipped, which hurts navigation for
[FIXABLE] fosoj page=4 inline event handlers block a strict content security policy
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

fosoj only handles inline trace for HTML pages. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest page that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.
