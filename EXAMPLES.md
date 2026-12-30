# tavup examples

Worked examples for tavup: each one shows a small input with a iso diff problem and the exact report it produces.

## Example 1

```
$ tavup sample1.txt
tavup: timestamp 1: fix (iso diff)
```

Exit status: 1.

## Example 2

```
$ tavup sample2.txt
tavup: timestamp 2: ok (iso diff)
```

Exit status: 0.

## Example 3

```
$ tavup sample3.txt
tavup: timestamp 3: warn (iso diff)
```

Exit status: 1.

