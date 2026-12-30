# maxom examples

Worked examples for maxom: each one shows a small input with a field lint problem and the exact report it produces.

## Example 1

```
$ maxom sample1.txt
maxom: line 1: ok (field lint)
```

Exit status: 0.

## Example 2

```
$ maxom sample2.txt
maxom: line 2: fix (field lint)
```

Exit status: 1.

## Example 3

```
$ maxom sample3.txt
maxom: line 3: fix (field lint)
```

Exit status: 1.

