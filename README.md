# jarix

jarix validates HTML pages for aria watch and reports problems in a stable, sortable format.

Aria watch checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Browsers repair broken markup differently than strict parsers. That alone justifies a check. Add the fact that heading levels are often skipped, which hurts navigation for screen readers.

## Quick start

```sh
npx jarix sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- A canonical link only helps when it points to a reachable page.
- Inline event handlers block a strict content security policy.
- The lang attribute affects hyphenation and screen reader voice.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest page that shows the problem.

## Reference

Browsers repair broken markup differently than strict parsers. Heading levels are often skipped, which hurts navigation for screen readers. A canonical link only helps when it points to a reachable page. Inline event handlers block a strict content security policy. The lang attribute affects hyphenation and screen reader voice. Relative links resolve against the base element when one is present.

## Example run

```
[WARN] jarix page=1 browsers repair broken markup differently than strict parser
[FIXABLE] jarix page=2 heading levels are often skipped, which hurts navigation for
[OK] jarix page=3 a canonical link only helps when it points to a reachable pa
[OK] jarix page=4 inline event handlers block a strict content security policy
[FIXABLE] jarix page=5 the lang attribute affects hyphenation and screen reader voi
[FIXABLE] jarix page=6 relative links resolve against the base element when one is 
[FIXABLE] jarix page=7 browsers repair broken markup differently than strict parser
[FIXABLE] jarix page=8 heading levels are often skipped, which hurts navigation for
[WARN] jarix page=9 a canonical link only helps when it points to a reachable pa
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.
