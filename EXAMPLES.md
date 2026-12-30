# torop examples

Worked examples for torop: each one shows a small input with a idx guard problem and the exact report it produces.

## Example 1

```
$ torop sample1.txt
torop: statement 1: fix (idx guard)
```

Exit status: 1.

## Example 2

```
$ torop sample2.txt
torop: statement 2: warn (idx guard)
```

Exit status: 1.

## Example 3

```
$ torop sample3.txt
torop: statement 3: ok (idx guard)
```

Exit status: 0.

