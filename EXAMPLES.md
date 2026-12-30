# fujef examples

Worked examples for fujef: each one shows a small input with a minor units problem and the exact report it produces.

## Example 1

```
$ fujef sample1.txt
fujef: amount 1: fix (minor units)
```

Exit status: 1.

## Example 2

```
$ fujef sample2.txt
fujef: amount 2: warn (minor units)
```

Exit status: 1.

## Example 3

```
$ fujef sample3.txt
fujef: amount 3: ok (minor units)
```

Exit status: 0.

