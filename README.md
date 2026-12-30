# qonup

qonup exists because busy lint on calendar files kept going wrong in our scripts.

Busy lint checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx qonup sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |

## The problem

What goes wrong in practice: recurrence rules with time zones expand differently across DST changes; and separately, lines longer than 75 octets must be folded.

## Checks

- VTIMEZONE blocks can disagree with the current IANA rules.
- Exceptions to a recurrence are stored as separate RECURRENCE-ID events.
- All-day events use DATE values, not midnight date-times.
- UID collisions make clients merge unrelated events.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads events incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Recurrence rules with time zones expand differently across DST changes. Lines longer than 75 octets must be folded. VTIMEZONE blocks can disagree with the current IANA rules. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. All-day events use DATE values, not midnight date-times. UID collisions make clients merge unrelated events.

## Example run

```
[FIXABLE] qonup event=1 recurrence rules with time zones expand differently across D
[WARN] qonup event=2 lines longer than 75 octets must be folded
[FIXABLE] qonup event=3 VTIMEZONE blocks can disagree with the current IANA rules
[WARN] qonup event=4 exceptions to a recurrence are stored as separate RECURRENCE
[FIXABLE] qonup event=5 all-day events use DATE values, not midnight date-times
[FIXABLE] qonup event=6 UID collisions make clients merge unrelated events
[WARN] qonup event=7 recurrence rules with time zones expand differently across D
[OK] qonup event=8 lines longer than 75 octets must be folded
[FIXABLE] qonup event=9 VTIMEZONE blocks can disagree with the current IANA rules
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## fejeb

I wrote fejeb after the third time bump sort in version strings broke a release; it is one TypeScript file.

fejeb only handles bump sort for version strings. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## nuhub

nuhub checks network identifiers for asn stats problems and prints a short, stable report you can diff in CI.

nuhub only handles asn stats for network identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## zejen

zejen validates archives for mtime sort and reports problems in a stable, sortable format.

Edge cases drive this project. Example one: entries with ../ in the name can write outside the target directory (zip slip). Example two: the central directory at the end of a zip is the authoritative index.

- Tar stores Unix permissions and owners that zip usually does not.
- A small archive can expand to a huge size (decompression bombs).
- Timestamps in zip have two-second resolution and no time zone.

Entries with ../ in the name can write outside the target directory (zip slip). The central directory at the end of a zip is the authoritative index. Tar stores Unix permissions and owners that zip usually does not. A small archive can expand to a huge size (decompression bombs). Timestamps in zip have two-second resolution and no time zone. ZIP file names have no fixed encoding unless the UTF-8 flag is set.

## mohew

Use mohew when you want exp stats on JSON Web Tokens to fail loudly in CI instead of quietly in production.

HS256 and RS256 confusion lets a public key be used as an HMAC secret. That alone justifies a check. Add the fact that alg none must be rejected, or anyone can forge a token.

- The payload is only encoded, not encrypted, unless it is a JWE.
- Clock skew between issuer and verifier needs a small leeway.
- Base64url drops padding, so standard base64 decoders may fail.
- Exp, nbf and iat are seconds since the epoch, not milliseconds.

HS256 and RS256 confusion lets a public key be used as an HMAC secret. Alg none must be rejected, or anyone can forge a token. The payload is only encoded, not encrypted, unless it is a JWE. Clock skew between issuer and verifier needs a small leeway. Base64url drops padding, so standard base64 decoders may fail. Exp, nbf and iat are seconds since the epoch, not milliseconds.

## wujil

wujil checks CSV files for width diff problems and prints a short, stable report you can diff in CI.

wujil only handles width diff for CSV files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
