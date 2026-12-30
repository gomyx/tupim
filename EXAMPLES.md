# nekut examples

Worked examples for nekut: each one shows a small input with a reserved names problem and the exact report it produces.

## Example 1

```
$ nekut sample1.txt
nekut: path 1: ok (reserved names)
```

Exit status: 0.

## Example 2

```
$ nekut sample2.txt
nekut: path 2: warn (reserved names)
```

Exit status: 1.

## Example 3

```
$ nekut sample3.txt
nekut: path 3: fix (reserved names)
```

Exit status: 1.

