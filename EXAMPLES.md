# mikez examples

Worked examples for mikez: each one shows a small input with a sha256 report problem and the exact report it produces.

## Example 1

```
$ mikez sample1.txt
mikez: digest 1: ok (sha256 report)
```

Exit status: 0.

## Example 2

```
$ mikez sample2.txt
mikez: digest 2: fix (sha256 report)
```

Exit status: 1.

## Example 3

```
$ mikez sample3.txt
mikez: digest 3: warn (sha256 report)
```

Exit status: 1.

