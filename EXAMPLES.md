# zubak examples

Worked examples for zubak: each one shows a small input with a apt audit problem and the exact report it produces.

## Example 1

```
$ zubak sample1.txt
zubak: instruction 1: ok (apt audit)
```

Exit status: 0.

## Example 2

```
$ zubak sample2.txt
zubak: instruction 2: warn (apt audit)
```

Exit status: 1.

## Example 3

```
$ zubak sample3.txt
zubak: instruction 3: ok (apt audit)
```

Exit status: 0.

