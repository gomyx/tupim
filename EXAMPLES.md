# mebik examples

Worked examples for mebik: each one shows a small input with a punycode count problem and the exact report it produces.

## Example 1

```
$ mebik sample1.txt
mebik: URL 1: ok (punycode count)
```

Exit status: 0.

## Example 2

```
$ mebik sample2.txt
mebik: URL 2: fix (punycode count)
```

Exit status: 1.

## Example 3

```
$ mebik sample3.txt
mebik: URL 3: ok (punycode count)
```

Exit status: 0.

