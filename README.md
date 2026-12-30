# loruv

Use loruv when you want noscript trace on HTML pages to fail loudly in CI instead of quietly in production.

Noscript trace checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: browsers repair broken markup differently than strict parsers. Example two: a canonical link only helps when it points to a reachable page.

## Quick start

```sh
npx loruv sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- The lang attribute affects hyphenation and screen reader voice.
- Inline event handlers block a strict content security policy.
- Heading levels are often skipped, which hurts navigation for screen readers.
- Relative links resolve against the base element when one is present.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N pages |
| `--stop` | halt after the first failing check |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Browsers repair broken markup differently than strict parsers. A canonical link only helps when it points to a reachable page. The lang attribute affects hyphenation and screen reader voice. Inline event handlers block a strict content security policy. Heading levels are often skipped, which hurts navigation for screen readers. Relative links resolve against the base element when one is present.

## Example run

```
[FIXABLE] loruv page=1 browsers repair broken markup differently than strict parser
[OK] loruv page=2 a canonical link only helps when it points to a reachable pa
[WARN] loruv page=3 the lang attribute affects hyphenation and screen reader voi
[OK] loruv page=4 inline event handlers block a strict content security policy
[FIXABLE] loruv page=5 heading levels are often skipped, which hurts navigation for
[WARN] loruv page=6 relative links resolve against the base element when one is 
[OK] loruv page=7 browsers repair broken markup differently than strict parser
[OK] loruv page=8 a canonical link only helps when it points to a reachable pa
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Fails closed; options open it up. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

loruv only handles noscript trace for HTML pages. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
