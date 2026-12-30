# wexuj examples

Worked examples for wexuj: each one shows a small input with a slow fix problem and the exact report it produces.

## Example 1

```
$ wexuj sample1.txt
wexuj: line 1: ok (slow fix)
```

Exit status: 0.

## Example 2

```
$ wexuj sample2.txt
wexuj: line 2: warn (slow fix)
```

Exit status: 1.

## Example 3

```
$ wexuj sample3.txt
wexuj: line 3: fix (slow fix)
```

Exit status: 1.

