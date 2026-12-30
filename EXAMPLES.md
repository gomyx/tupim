# sudol examples

Worked examples for sudol: each one shows a small input with a alloc count problem and the exact report it produces.

## Example 1

```
$ sudol sample1.txt
sudol: amount 1: fix (alloc count)
```

Exit status: 1.

## Example 2

```
$ sudol sample2.txt
sudol: amount 2: warn (alloc count)
```

Exit status: 1.

## Example 3

```
$ sudol sample3.txt
sudol: amount 3: ok (alloc count)
```

Exit status: 0.

