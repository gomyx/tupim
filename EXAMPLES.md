# silul examples

Worked examples for silul: each one shows a small input with a jsonl guard problem and the exact report it produces.

## Example 1

```
$ silul sample1.txt
silul: line 1: ok (jsonl guard)
```

Exit status: 0.

## Example 2

```
$ silul sample2.txt
silul: line 2: warn (jsonl guard)
```

Exit status: 1.

## Example 3

```
$ silul sample3.txt
silul: line 3: fix (jsonl guard)
```

Exit status: 1.

