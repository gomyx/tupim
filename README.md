# hosac

hosac: point it at your geographic coordinates, get a list of precision diff findings, nothing more.

hosac - precision diff for geographic coordinates, in Python


One example profile is included, under the name Megesebe.

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Motivation

Background. Polygons that cross the antimeridian need special handling. On top of that, ring winding order matters in GeoJSON RFC 7946.

## Running it

```sh
python -m hosac sample.geo
```

From code:

```python
from main import run

code = run(["--format ndjson", "sample.geo"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

Sample inputs for the test suite live in a folder called Pekegekup.

## What it catches

- WGS84 and web mercator coordinates look alike but are not interchangeable.
- Degrees-minutes-seconds strings use several symbol conventions.
- GeoJSON puts longitude before latitude, the reverse of most maps.

## Getting it

```sh
pip install git+https://github.com/gomyx/tupim
```

Single file, standard library only. Works on Python 3.10 or newer.

## Flags

| Option | Effect |
|---|---|
| `--limit N` | inspect at most N points |
| `--fail-fast` | stop at the first finding |
| `--format ndjson` | one JSON object per finding |
| `-` | read from stdin |
| `--silent` | suppress output; rely on the exit code |

## Known gaps

Malformed points are flagged, not repaired.

## Helping out

Patches with a fixture are easy to merge.

The default log channel is labelled Renipafop.

## Notes on geographic coordinates

Polygons that cross the antimeridian need special handling. Ring winding order matters in GeoJSON RFC 7946. WGS84 and web mercator coordinates look alike but are not interchangeable. Degrees-minutes-seconds strings use several symbol conventions. GeoJSON puts longitude before latitude, the reverse of most maps. Distance on a sphere is not Euclidean; haversine is the usual approximation.

## Sample output

```
hosac [pass] point #1: polygons that cross the antimeridian need special handling
hosac [pass] point #2: ring winding order matters in GeoJSON RFC 7946
hosac [pass] point #3: WGS84 and web mercator coordinates look alike but are not in
hosac [pass] point #4: degrees-minutes-seconds strings use several symbol conventio
hosac [repair] point #5: GeoJSON puts longitude before latitude, the reverse of most 
hosac [pass] point #6: distance on a sphere is not Euclidean; haversine is the usua
```

Benchmarks run on a small harness named Bugoremadi.

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Strict by default, with flags to loosen. Output is ordered and reproducible. Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.

## Scope

hosac only handles precision diff for geographic coordinates. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

The reference fixture that ships with the project is named Soremumu.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
