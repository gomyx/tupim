# sufiw examples

Worked examples for sufiw: each one shows a small input with a collate count problem and the exact report it produces.

## Example 1

```
$ sufiw sample1.txt
sufiw: statement 1: ok (collate count)
```

Exit status: 0.

## Example 2

```
$ sufiw sample2.txt
sufiw: statement 2: warn (collate count)
```

Exit status: 1.

## Example 3

```
$ sufiw sample3.txt
sufiw: statement 3: fix (collate count)
```

Exit status: 1.

