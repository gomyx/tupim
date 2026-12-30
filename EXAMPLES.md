# rozix examples

Worked examples for rozix: each one shows a small input with a pid fix problem and the exact report it produces.

## Example 1

```
$ rozix sample1.txt
rozix: line 1: warn (pid fix)
```

Exit status: 1.

## Example 2

```
$ rozix sample2.txt
rozix: line 2: ok (pid fix)
```

Exit status: 0.

## Example 3

```
$ rozix sample3.txt
rozix: line 3: fix (pid fix)
```

Exit status: 1.

