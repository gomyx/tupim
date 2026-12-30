# vutot

vutot validates media types for suffix sort and reports problems in a stable, sortable format.

Suffix sort checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

What goes wrong in practice: type and subtype are case-insensitive, parameter values may not be; and separately, multipart boundaries must not appear inside any part body.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx vutot sample.mime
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
| `--first N` | check only the first N types |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |

## Checks

- Application/octet-stream is the safe default for unknown binary data.
- Browsers sniff content and may ignore a declared type unless nosniff is set.
- Parameters like charset are part of the media type and change its meaning.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads types incrementally, so memory use stays low.


## Not supported

No automatic repair of broken types; they are listed instead.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Type and subtype are case-insensitive, parameter values may not be. Multipart boundaries must not appear inside any part body. Application/octet-stream is the safe default for unknown binary data. Browsers sniff content and may ignore a declared type unless nosniff is set. Parameters like charset are part of the media type and change its meaning. File extensions map to types differently across operating systems.

## Example run

```
[FIXABLE] vutot type=1 type and subtype are case-insensitive, parameter values may 
[WARN] vutot type=2 multipart boundaries must not appear inside any part body
[OK] vutot type=3 application/octet-stream is the safe default for unknown bin
[FIXABLE] vutot type=4 browsers sniff content and may ignore a declared type unless
[OK] vutot type=5 parameters like charset are part of the media type and chang
[FIXABLE] vutot type=6 file extensions map to types differently across operating sy
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

vutot only handles suffix sort for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
