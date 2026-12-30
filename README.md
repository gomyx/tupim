# poqog

poqog opens 3MF packages and flags build items whose transform is singular, mirrored or not twelve numbers.

Published 23 Dec 2026, 05:06 IST

Catch a flattened or inside-out part before the slicer does.

## Why

Each item in the build section may carry a transform of twelve values describing a 4x3 matrix. A generator bug can emit a zero scale, a NaN, or too few numbers; a negative determinant mirrors the mesh and can turn its surface inside out. Slicers differ in how forgiving they are, so a file that opens on one machine may print nothing on another.

Print farms that queue files automatically feel this most, because nobody looks at a preview before the job starts.

## Install

```
cargo install poqog
```

## Usage

```
poqog bracket.3mf
poqog --volume 256x256x256 --allow-mirror out/*.3mf
```

```
let package = poqog::Package::open("bracket.3mf")?;
for item in package.bad_items() {
    println!("object {}: {:?}", item.object_id, item.problem);
}
```

Exit status 0 means every transform is usable, 1 means a bad one was found, 2 means the archive or its model part could not be parsed.

## Options

FlagPurpose

--volume XxYxZReport objects placed outside this build space

--allow-mirrorAccept negative determinants

--componentsCheck transforms inside composite objects too

--eps NDeterminant magnitude treated as zero

--jsonEmit one record per item

## Edge cases it handles

- The model part is located through the package relationships rather than by assuming a file name.

- A missing attribute means identity and is fine.

- The translation sits in the last three numbers, following the row-vector convention of the format.

- An objectid with no matching resource is reported.

- Model units such as inch or millimeter are honoured when comparing with --volume.

## FAQ

Is mesh geometry validated? Holes and self-intersections are a different check; only placement is judged.

Why is a small uniform scale accepted? It is a legitimate transform unless it falls below --eps in determinant.

Are production-extension parts followed? Objects kept in additional model parts are listed as unchecked.

## Limitations

Vendor metadata describing plates or per-part settings is ignored. The volume test uses transformed bounding boxes, which is conservative for rotated shapes.

A package with several plates is judged item by item, without regard to which plate each belongs.

## Example report

```
item 1 (object 4)  determinant 0, part is flat
item 2 (object 7)  mirrored
item 5 (object 9)  11 values, expected 12
3 bad items of 6
```

## Testing

Packages are zipped together on the fly from short XML strings during cargo test.

Mirrored, zero-scale and short-matrix fixtures each assert a distinct problem variant.

## Changelog

- 0.4.0: composite object transforms.

- 0.3.0: build volume check with unit conversion.

- 0.2.1: exponent notation in matrix values now parses.
