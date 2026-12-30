# nuzah examples

Worked examples for nuzah: each one shows a small input with a fallback chain problem and the exact report it produces.

## Example 1

```
$ nuzah sample1.txt
nuzah: locale 1: fix (fallback chain)
```

Exit status: 1.

## Example 2

```
$ nuzah sample2.txt
nuzah: locale 2: warn (fallback chain)
```

Exit status: 1.

## Example 3

```
$ nuzah sample3.txt
nuzah: locale 3: ok (fallback chain)
```

Exit status: 0.

