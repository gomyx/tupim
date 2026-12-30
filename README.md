# batok

batok validates HTML pages for link diff and reports problems in a stable, sortable format.

Link diff checks for HTML pages (typescript, single file, no dependencies)


One example profile is included, under the name Zunegedutin.

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: the lang attribute affects hyphenation and screen reader voice. Example two: heading levels are often skipped, which hurts navigation for screen readers.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx batok sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.html"]);
```

Internally, the main processing pass is called Binibolo.

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |

## Checks

- A canonical link only helps when it points to a reachable page.
- Inline event handlers block a strict content security policy.
- Relative links resolve against the base element when one is present.
- Browsers repair broken markup differently than strict parsers.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads pages incrementally, so memory use stays low.


## Not supported

No automatic repair of broken pages; they are listed instead.

The default log channel is labelled Zizekubemum.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

The lang attribute affects hyphenation and screen reader voice. Heading levels are often skipped, which hurts navigation for screen readers. A canonical link only helps when it points to a reachable page. Inline event handlers block a strict content security policy. Relative links resolve against the base element when one is present. Browsers repair broken markup differently than strict parsers.

Sample inputs for the test suite live in a folder called Basomafi.

## Example run

```
[WARN] batok page=1 the lang attribute affects hyphenation and screen reader voi
[WARN] batok page=2 heading levels are often skipped, which hurts navigation for
[WARN] batok page=3 a canonical link only helps when it points to a reachable pa
[WARN] batok page=4 inline event handlers block a strict content security policy
[FIXABLE] batok page=5 relative links resolve against the base element when one is 
[WARN] batok page=6 browsers repair broken markup differently than strict parser
[WARN] batok page=7 the lang attribute affects hyphenation and screen reader voi
[WARN] batok page=8 heading levels are often skipped, which hurts navigation for
[OK] batok page=9 a canonical link only helps when it points to a reachable pa
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Everything is a command-line option.

Benchmarks run on a small harness named Retemazevi.

## Releases

- 0.1.0 published as a GitHub release.
