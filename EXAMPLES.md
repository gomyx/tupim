# rimur examples

Worked examples for rimur: each one shows a small input with a hsl guard problem and the exact report it produces.

## Example 1

```
$ rimur sample1.txt
rimur: color 1: warn (hsl guard)
```

Exit status: 1.

## Example 2

```
$ rimur sample2.txt
rimur: color 2: fix (hsl guard)
```

Exit status: 1.

## Example 3

```
$ rimur sample3.txt
rimur: color 3: ok (hsl guard)
```

Exit status: 0.

