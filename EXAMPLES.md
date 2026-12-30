# cequx examples

Worked examples for cequx: each one shows a small input with a slot guard problem and the exact report it produces.

## Example 1

```
$ cequx sample1.txt
cequx: expression 1: ok (slot guard)
```

Exit status: 0.

## Example 2

```
$ cequx sample2.txt
cequx: expression 2: fix (slot guard)
```

Exit status: 1.

## Example 3

```
$ cequx sample3.txt
cequx: expression 3: warn (slot guard)
```

Exit status: 1.

