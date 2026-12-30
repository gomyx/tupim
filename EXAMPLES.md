# vukeb examples

Worked examples for vukeb: each one shows a small input with a xml audit problem and the exact report it produces.

## Example 1

```
$ vukeb sample1.txt
vukeb: element 1: ok (xml audit)
```

Exit status: 0.

## Example 2

```
$ vukeb sample2.txt
vukeb: element 2: fix (xml audit)
```

Exit status: 1.

## Example 3

```
$ vukeb sample3.txt
vukeb: element 3: warn (xml audit)
```

Exit status: 1.

