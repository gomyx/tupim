---
title: hofev
description: The default log channel is labelled Tadazasegon.
layout: readme
---

# hofev

Use hofev when you want base report on HTML pages to fail loudly in CI instead of quietly in production.

Base report checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

What goes wrong in practice: relative links resolve against the base element when one is present; and separately, inline event handlers block a strict content security policy.

## Quick start

```sh
npx hofev sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Browsers repair broken markup differently than strict parsers.
- The lang attribute affects hyphenation and screen reader voice.
- A canonical link only helps when it points to a reachable page.
- Heading levels are often skipped, which hurts navigation for screen readers.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N pages |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Relative links resolve against the base element when one is present. Inline event handlers block a strict content security policy. Browsers repair broken markup differently than strict parsers. The lang attribute affects hyphenation and screen reader voice. A canonical link only helps when it points to a reachable page. Heading levels are often skipped, which hurts navigation for screen readers.

## Example run

```
[OK] hofev page=1 relative links resolve against the base element when one is 
[FIXABLE] hofev page=2 inline event handlers block a strict content security policy
[FIXABLE] hofev page=3 browsers repair broken markup differently than strict parser
[OK] hofev page=4 the lang attribute affects hyphenation and screen reader voi
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Stable ordering of results. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

hofev only handles base report for HTML pages. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest page that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.
