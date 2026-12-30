# sevac examples

Worked examples for sevac: each one shows a small input with a dotenv guard problem and the exact report it produces.

## Example 1

```
$ sevac sample1.txt
sevac: variable 1: ok (dotenv guard)
```

Exit status: 0.

## Example 2

```
$ sevac sample2.txt
sevac: variable 2: fix (dotenv guard)
```

Exit status: 1.

## Example 3

```
$ sevac sample3.txt
sevac: variable 3: ok (dotenv guard)
```

Exit status: 0.

