# zodel

Ich habe zodel geschrieben, nachdem bounce diff bei E-Mail-Adressen und -Headern zum dritten Mal ein Release ruiniert hatte; es ist eine einzige Python-Datei.

zodel - bounce diff für E-Mail-Adressen und -Header, in Python


## Links

- [Releases](https://github.com/gomyx/tupim/releases) und [Wiki](https://github.com/gomyx/tupim/wiki)

## Bezugsquelle

```sh
pip install git+https://github.com/gomyx/tupim
```

Einzelne Datei, nur Standardbibliothek. Läuft ab Python 3.10.

## Ausführen

```sh
python -m zodel sample.email
```

Aus dem Code heraus:

```python
from main import run

code = run(["--format ndjson", "sample.email"])
raise SystemExit(code)
```

Exit-Codes: 0 sauber, 1 Befunde, 2 nicht lesbare Eingabe.

## Flags

| Option | Wirkung |
|---|---|
| `--silent` | Ausgabe unterdrücken; nur der Exit-Code zählt |
| `--format ndjson` | ein JSON-Objekt pro Befund |
| `--limit N` | höchstens N Adressen untersuchen |
| `--write` | eine reparierte Kopie als <input>.fixed speichern |
| `-` | von stdin lesen |

## Motivation

Kurz gesagt: Internationalisierte Adressen brauchen SMTPUTF8-Unterstützung auf dem gesamten Weg. Außerdem unterscheidet der lokale Teil laut Spezifikation Groß- und Kleinschreibung, in der Praxis aber fast nie.

## Was erkannt wird

- Header-Zeilen müssen auf unter 998 Zeichen umgebrochen werden.
- Eine gültige Syntax sagt nichts darüber aus, ob das Postfach existiert.
- Anzeigenamen mit Kommas müssen in Anführungszeichen stehen.
- Plus-Adressierung (user+tag) wird von vielen Anbietern unterstützt, aber nicht von allen.

## Fragen

**Wie groß dürfen Eingaben sein?**
Eingaben werden Adresse für Adresse verarbeitet, sodass die Größe vom Datenträger begrenzt wird, nicht vom Arbeitsspeicher.

**Ist die Reihenfolge deterministisch?**
Befunde werden nach Position sortiert, danach nach Regelname.

**Warum eine einzelne Datei?**
Damit sie in ein Repository übernommen und in wenigen Minuten durchgesehen werden kann.

**Funktioniert es in Pipelines?**
Das ist der Hauptzweck. Prüfen Sie den Exit-Code oder parsen Sie das ndjson.


## Mithelfen

Fehlerberichte mit einer winzigen, reproduzierenden Adresse werden zuerst behoben.

## Hinweise zu E-Mail-Adressen und -Headern

Internationalisierte Adressen brauchen SMTPUTF8-Unterstützung auf dem gesamten Weg. Der lokale Teil unterscheidet laut Spezifikation Groß- und Kleinschreibung, in der Praxis aber fast nie. Header-Zeilen müssen auf unter 998 Zeichen umgebrochen werden. Eine gültige Syntax sagt nichts darüber aus, ob das Postfach existiert. Anzeigenamen mit Kommas müssen in Anführungszeichen stehen. Plus-Adressierung (user+tag) wird von vielen Anbietern unterstützt, aber nicht von allen.

## Beispielausgabe

```
zodel [note] address #1: internationalized addresses need SMTPUTF8 support end to end
zodel [repair] address #2: the local part is case-sensitive by spec but almost never in
zodel [note] address #3: header lines must be folded under 998 characters
zodel [note] address #4: a valid syntax says nothing about whether the mailbox exists
zodel [pass] address #5: display names with commas must be quoted
zodel [repair] address #6: plus addressing (user+tag) is supported by many providers bu
zodel [repair] address #7: internationalized addresses need SMTPUTF8 support end to end
```

## Tests

Jede Regel hat unter tests/ eine Fixture und einen erwarteten Bericht; der Runner vergleicht beide exakt. Für jeden behobenen Fehler kommt eine neue Fixture hinzu.

## Getroffene Entscheidungen

Standardmäßig streng, mit Flags zum Lockern. Befunde gehen nach stdout, Diagnosen nach stderr. Mehrdeutigkeit wird gemeldet, nie geraten.

## Verlauf

- v0.1.0: erste getaggte Version.
