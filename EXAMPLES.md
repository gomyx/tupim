# jegat examples

Worked examples for jegat: each one shows a small input with a prerelease count problem and the exact report it produces.

## Example 1

```
$ jegat sample1.txt
jegat: version 1: fix (prerelease count)
```

Exit status: 1.

## Example 2

```
$ jegat sample2.txt
jegat: version 2: ok (prerelease count)
```

Exit status: 0.

## Example 3

```
$ jegat sample3.txt
jegat: version 3: warn (prerelease count)
```

Exit status: 1.

