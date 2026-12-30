# wekip

Use wekip when you want font summary on media types to fail loudly in CI instead of quietly in production.

Font summary checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Type and subtype are case-insensitive, parameter values may not be. That alone justifies a check. Add the fact that browsers sniff content and may ignore a declared type unless nosniff is set.

## Quick start

```sh
npx wekip sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Multipart boundaries must not appear inside any part body.
- Parameters like charset are part of the media type and change its meaning.
- Application/octet-stream is the safe default for unknown binary data.
- File extensions map to types differently across operating systems.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N types |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |

## Not supported

No automatic repair of broken types; they are listed instead.

## Reporting issues

Open an issue with the smallest type that shows the problem.

## Reference

Type and subtype are case-insensitive, parameter values may not be. Browsers sniff content and may ignore a declared type unless nosniff is set. Multipart boundaries must not appear inside any part body. Parameters like charset are part of the media type and change its meaning. Application/octet-stream is the safe default for unknown binary data. File extensions map to types differently across operating systems.

## Example run

```
[OK] wekip type=1 type and subtype are case-insensitive, parameter values may 
[WARN] wekip type=2 browsers sniff content and may ignore a declared type unless
[WARN] wekip type=3 multipart boundaries must not appear inside any part body
[OK] wekip type=4 parameters like charset are part of the media type and chang
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

wekip only handles font summary for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
