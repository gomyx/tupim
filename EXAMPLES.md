# nifuw examples

Worked examples for nifuw: each one shows a small input with a reserved names problem and the exact report it produces.

## Example 1

```
$ nifuw sample1.txt
nifuw: path 1: warn (reserved names)
```

Exit status: 1.

## Example 2

```
$ nifuw sample2.txt
nifuw: path 2: ok (reserved names)
```

Exit status: 0.

## Example 3

```
$ nifuw sample3.txt
nifuw: path 3: fix (reserved names)
```

Exit status: 1.

