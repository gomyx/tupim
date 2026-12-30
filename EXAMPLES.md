# xagix examples

Worked examples for xagix: each one shows a small input with a nan diff problem and the exact report it produces.

## Example 1

```
$ xagix sample1.txt
xagix: table 1: warn (nan diff)
```

Exit status: 1.

## Example 2

```
$ xagix sample2.txt
xagix: table 2: ok (nan diff)
```

Exit status: 0.

## Example 3

```
$ xagix sample3.txt
xagix: table 3: fix (nan diff)
```

Exit status: 1.

