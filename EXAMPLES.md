# naxol examples

Worked examples for naxol: each one shows a small input with a encode lint problem and the exact report it produces.

## Example 1

```
$ naxol sample1.txt
naxol: URL 1: fix (encode lint)
```

Exit status: 1.

## Example 2

```
$ naxol sample2.txt
naxol: URL 2: ok (encode lint)
```

Exit status: 0.

## Example 3

```
$ naxol sample3.txt
naxol: URL 3: warn (encode lint)
```

Exit status: 1.

