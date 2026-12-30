# naxaf examples

Worked examples for naxaf: each one shows a small input with a code diff problem and the exact report it produces.

## Example 1

```
$ naxaf sample1.txt
naxaf: file 1: warn (code diff)
```

Exit status: 1.

## Example 2

```
$ naxaf sample2.txt
naxaf: file 2: ok (code diff)
```

Exit status: 0.

## Example 3

```
$ naxaf sample3.txt
naxaf: file 3: fix (code diff)
```

Exit status: 1.

