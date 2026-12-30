# riqed

riqed validates media types for magic trace and reports problems in a stable, sortable format.

Magic trace checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

What goes wrong in practice: multipart boundaries must not appear inside any part body; and separately, browsers sniff content and may ignore a declared type unless nosniff is set.

## Quick start

```sh
npx riqed sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- File extensions map to types differently across operating systems.
- Type and subtype are case-insensitive, parameter values may not be.
- Parameters like charset are part of the media type and change its meaning.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Multipart boundaries must not appear inside any part body. Browsers sniff content and may ignore a declared type unless nosniff is set. File extensions map to types differently across operating systems. Type and subtype are case-insensitive, parameter values may not be. Parameters like charset are part of the media type and change its meaning. Application/octet-stream is the safe default for unknown binary data.

## Example run

```
[OK] riqed type=1 multipart boundaries must not appear inside any part body
[OK] riqed type=2 browsers sniff content and may ignore a declared type unless
[WARN] riqed type=3 file extensions map to types differently across operating sy
[FIXABLE] riqed type=4 type and subtype are case-insensitive, parameter values may 
[FIXABLE] riqed type=5 parameters like charset are part of the media type and chang
[WARN] riqed type=6 application/octet-stream is the safe default for unknown bin
[FIXABLE] riqed type=7 multipart boundaries must not appear inside any part body
[OK] riqed type=8 browsers sniff content and may ignore a declared type unless
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Stable ordering of results. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

riqed only handles magic trace for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
