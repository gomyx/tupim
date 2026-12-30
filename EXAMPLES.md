# fipeg examples

Worked examples for fipeg: each one shows a small input with a ttl diff problem and the exact report it produces.

## Example 1

```
$ fipeg sample1.txt
fipeg: record 1: ok (ttl diff)
```

Exit status: 0.

## Example 2

```
$ fipeg sample2.txt
fipeg: record 2: ok (ttl diff)
```

Exit status: 0.

## Example 3

```
$ fipeg sample3.txt
fipeg: record 3: warn (ttl diff)
```

Exit status: 1.

