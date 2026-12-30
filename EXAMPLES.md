# xilar examples

Worked examples for xilar: each one shows a small input with a wildcard diff problem and the exact report it produces.

## Example 1

```
$ xilar sample1.txt
xilar: record 1: ok (wildcard diff)
```

Exit status: 0.

## Example 2

```
$ xilar sample2.txt
xilar: record 2: ok (wildcard diff)
```

Exit status: 0.

## Example 3

```
$ xilar sample3.txt
xilar: record 3: warn (wildcard diff)
```

Exit status: 1.

