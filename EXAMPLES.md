# dewup examples

Worked examples for dewup: each one shows a small input with a etag sort problem and the exact report it produces.

## Example 1

```
$ dewup sample1.txt
dewup: digest 1: warn (etag sort)
```

Exit status: 1.

## Example 2

```
$ dewup sample2.txt
dewup: digest 2: warn (etag sort)
```

Exit status: 1.

## Example 3

```
$ dewup sample3.txt
dewup: digest 3: fix (etag sort)
```

Exit status: 1.

