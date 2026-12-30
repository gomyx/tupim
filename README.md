# parad

parad exists because nosniff summary on media types kept going wrong in our scripts.

Nosniff summary checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx parad sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N types |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |

## The problem

Browsers sniff content and may ignore a declared type unless nosniff is set. That alone justifies a check. Add the fact that file extensions map to types differently across operating systems.

## Checks

- Application/octet-stream is the safe default for unknown binary data.
- Type and subtype are case-insensitive, parameter values may not be.
- Multipart boundaries must not appear inside any part body.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Browsers sniff content and may ignore a declared type unless nosniff is set. File extensions map to types differently across operating systems. Application/octet-stream is the safe default for unknown binary data. Type and subtype are case-insensitive, parameter values may not be. Multipart boundaries must not appear inside any part body. Parameters like charset are part of the media type and change its meaning.

## Example run

```
[WARN] parad type=1 browsers sniff content and may ignore a declared type unless
[OK] parad type=2 file extensions map to types differently across operating sy
[WARN] parad type=3 application/octet-stream is the safe default for unknown bin
[WARN] parad type=4 type and subtype are case-insensitive, parameter values may 
[WARN] parad type=5 multipart boundaries must not appear inside any part body
[OK] parad type=6 parameters like charset are part of the media type and chang
[OK] parad type=7 browsers sniff content and may ignore a declared type unless
[FIXABLE] parad type=8 file extensions map to types differently across operating sy
[WARN] parad type=9 application/octet-stream is the safe default for unknown bin
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Results on stdout, errors on stderr. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## See also

- <https://semver.org/>
- <https://toml.io/>
- <https://yaml.org/>
- <https://json.org/>
- <https://commonmark.org/>
- <https://editorconfig.org/>
- <https://nodejs.org/api/>
- <https://docs.npmjs.com/>
- <https://tc39.es/>
- <https://www.sqlite.org/>
- <https://docs.python.org/3/>
- <https://peps.python.org/>
- <https://url.spec.whatwg.org/>
- <https://html.spec.whatwg.org/>
- <https://json-schema.org/>
- <https://www.unicode.org/>
- <https://www.iana.org/>
- <https://www.ietf.org/>
- <https://www.w3.org/TR/>
- <https://pypi.org/>
- <https://www.npmjs.com/>
- <https://deno.land/>
- <https://bun.sh/>
- <https://go.dev/doc/>
- <https://www.rust-lang.org/>
- <https://jsonlines.org/>
- <https://ndjson.org/>
- <https://spdx.org/licenses/>
- <https://keepachangelog.com/>
- <https://www.typescriptlang.org/>
