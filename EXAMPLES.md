# nixim examples

Worked examples for nixim: each one shows a small input with a continuation guard problem and the exact report it produces.

## Example 1

```
$ nixim sample1.txt
nixim: setting 1: ok (continuation guard)
```

Exit status: 0.

## Example 2

```
$ nixim sample2.txt
nixim: setting 2: ok (continuation guard)
```

Exit status: 0.

## Example 3

```
$ nixim sample3.txt
nixim: setting 3: fix (continuation guard)
```

Exit status: 1.

