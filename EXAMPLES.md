# teved examples

Worked examples for teved: each one shows a small input with a null report problem and the exact report it produces.

## Example 1

```
$ teved sample1.txt
teved: row 1: ok (null report)
```

Exit status: 0.

## Example 2

```
$ teved sample2.txt
teved: row 2: warn (null report)
```

Exit status: 1.

## Example 3

```
$ teved sample3.txt
teved: row 3: fix (null report)
```

Exit status: 1.

