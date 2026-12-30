# wigol examples

Worked examples for wigol: each one shows a small input with a alloc guard problem and the exact report it produces.

## Example 1

```
$ wigol sample1.txt
wigol: amount 1: fix (alloc guard)
```

Exit status: 1.

## Example 2

```
$ wigol sample2.txt
wigol: amount 2: ok (alloc guard)
```

Exit status: 0.

## Example 3

```
$ wigol sample3.txt
wigol: amount 3: fix (alloc guard)
```

Exit status: 1.

