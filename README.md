# junal

Use junal when you want sniff stats on media types to fail loudly in CI instead of quietly in production.

Sniff stats checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

What goes wrong in practice: multipart boundaries must not appear inside any part body; and separately, application/octet-stream is the safe default for unknown binary data.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx junal sample.mime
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
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |

## Checks

- Browsers sniff content and may ignore a declared type unless nosniff is set.
- Type and subtype are case-insensitive, parameter values may not be.
- File extensions map to types differently across operating systems.
- Parameters like charset are part of the media type and change its meaning.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads types incrementally, so memory use stays low.


## Not supported

No automatic repair of broken types; they are listed instead.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Multipart boundaries must not appear inside any part body. Application/octet-stream is the safe default for unknown binary data. Browsers sniff content and may ignore a declared type unless nosniff is set. Type and subtype are case-insensitive, parameter values may not be. File extensions map to types differently across operating systems. Parameters like charset are part of the media type and change its meaning.

## Example run

```
[OK] junal type=1 multipart boundaries must not appear inside any part body
[WARN] junal type=2 application/octet-stream is the safe default for unknown bin
[FIXABLE] junal type=3 browsers sniff content and may ignore a declared type unless
[FIXABLE] junal type=4 type and subtype are case-insensitive, parameter values may 
[FIXABLE] junal type=5 file extensions map to types differently across operating sy
[FIXABLE] junal type=6 parameters like charset are part of the media type and chang
[OK] junal type=7 multipart boundaries must not appear inside any part body
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Stable ordering of results. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
