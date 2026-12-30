# sazoh

Use sazoh when you want boundary trace on media types to fail loudly in CI instead of quietly in production.

Boundary trace checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Application/octet-stream is the safe default for unknown binary data. That alone justifies a check. Add the fact that type and subtype are case-insensitive, parameter values may not be.

## Quick start

```sh
npx sazoh sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Parameters like charset are part of the media type and change its meaning.
- Browsers sniff content and may ignore a declared type unless nosniff is set.
- File extensions map to types differently across operating systems.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |

## Not supported

No automatic repair of broken types; they are listed instead.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Application/octet-stream is the safe default for unknown binary data. Type and subtype are case-insensitive, parameter values may not be. Parameters like charset are part of the media type and change its meaning. Browsers sniff content and may ignore a declared type unless nosniff is set. File extensions map to types differently across operating systems. Multipart boundaries must not appear inside any part body.

## Example run

```
[FIXABLE] sazoh type=1 application/octet-stream is the safe default for unknown bin
[WARN] sazoh type=2 type and subtype are case-insensitive, parameter values may 
[WARN] sazoh type=3 parameters like charset are part of the media type and chang
[FIXABLE] sazoh type=4 browsers sniff content and may ignore a declared type unless
[WARN] sazoh type=5 file extensions map to types differently across operating sy
[WARN] sazoh type=6 multipart boundaries must not appear inside any part body
[OK] sazoh type=7 application/octet-stream is the safe default for unknown bin
[FIXABLE] sazoh type=8 type and subtype are case-insensitive, parameter values may 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

sazoh only handles boundary trace for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
