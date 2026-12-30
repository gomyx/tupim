# wehol examples

Worked examples for wehol: each one shows a small input with a dist guard problem and the exact report it produces.

## Example 1

```
$ wehol sample1.txt
wehol: version 1: ok (dist guard)
```

Exit status: 0.

## Example 2

```
$ wehol sample2.txt
wehol: version 2: warn (dist guard)
```

Exit status: 1.

## Example 3

```
$ wehol sample3.txt
wehol: version 3: fix (dist guard)
```

Exit status: 1.

