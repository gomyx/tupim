---
title: gokuk
description: The default log channel is labelled Volosizob.
layout: readme
---

# gokuk

gokuk validates media types for charset scan and reports problems in a stable, sortable format.

Charset scan checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Type and subtype are case-insensitive, parameter values may not be. That alone justifies a check. Add the fact that application/octet-stream is the safe default for unknown binary data.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx gokuk sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N types |

## Checks

- Parameters like charset are part of the media type and change its meaning.
- File extensions map to types differently across operating systems.
- Multipart boundaries must not appear inside any part body.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest type that shows the problem.

## Reference

Type and subtype are case-insensitive, parameter values may not be. Application/octet-stream is the safe default for unknown binary data. Parameters like charset are part of the media type and change its meaning. File extensions map to types differently across operating systems. Multipart boundaries must not appear inside any part body. Browsers sniff content and may ignore a declared type unless nosniff is set.

## Example run

```
[WARN] gokuk type=1 type and subtype are case-insensitive, parameter values may 
[FIXABLE] gokuk type=2 application/octet-stream is the safe default for unknown bin
[WARN] gokuk type=3 parameters like charset are part of the media type and chang
[OK] gokuk type=4 file extensions map to types differently across operating sy
[FIXABLE] gokuk type=5 multipart boundaries must not appear inside any part body
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Stable ordering of results. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

gokuk only handles charset scan for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
