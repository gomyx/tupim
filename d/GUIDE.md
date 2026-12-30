# refok

Use refok when you want vendor lint on media types to fail loudly in CI instead of quietly in production.

Vendor lint checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx refok sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |

## The problem

Application/octet-stream is the safe default for unknown binary data. That alone justifies a check. Add the fact that parameters like charset are part of the media type and change its meaning.

## Checks

- File extensions map to types differently across operating systems.
- Type and subtype are case-insensitive, parameter values may not be.
- Browsers sniff content and may ignore a declared type unless nosniff is set.
- Multipart boundaries must not appear inside any part body.

## Common questions

**Large inputs?**
It reads types incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Open an issue with the smallest type that shows the problem.

## Reference

Application/octet-stream is the safe default for unknown binary data. Parameters like charset are part of the media type and change its meaning. File extensions map to types differently across operating systems. Type and subtype are case-insensitive, parameter values may not be. Browsers sniff content and may ignore a declared type unless nosniff is set. Multipart boundaries must not appear inside any part body.

## Example run

```
[FIXABLE] refok type=1 application/octet-stream is the safe default for unknown bin
[OK] refok type=2 parameters like charset are part of the media type and chang
[FIXABLE] refok type=3 file extensions map to types differently across operating sy
[FIXABLE] refok type=4 type and subtype are case-insensitive, parameter values may 
[WARN] refok type=5 browsers sniff content and may ignore a declared type unless
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Everything is a command-line option. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

refok only handles vendor lint for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
