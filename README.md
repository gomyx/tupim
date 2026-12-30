# sehup

sehup ist ein kleines Python-Werkzeug für bogon trace bei Netzwerkbezeichnern: Es liest die Eingabe, meldet, was es findet, und beendet sich mit einem klaren Statuscode.

sehup: kompaktes Netzwerkwerkzeug für bogon trace (Python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) und [Wiki](https://github.com/gomyx/tupim/wiki)

## Warum

Die meisten Projekte begegnen diesem Problem nur an den Rändern, weshalb man es leicht falsch macht: Führende Nullen in IPv4 mit Punkten gelten bei manchen Bibliotheken als oktal, und 4-Byte-ASNs können als einfache Ganzzahlen oder in asdot-Notation geschrieben werden.

## Installation

```sh
pip install git+https://github.com/gomyx/tupim
```

Keine Laufzeitabhängigkeiten. Getestet mit Python 3.10+.

## Verwendung

```sh
python -m sehup input.net
```

Oder aus dem Code heraus:

```python
from main import run

status = run(["--report", "data.net"])
print(status)
```

Der Exit-Status ist 0, wenn jeder Datensatz besteht, 1, wenn etwas Aufmerksamkeit braucht, und 2 bei fehlerhafter Eingabe.

## Optionen

| Flag | Was es bewirkt |
|---|---|
| `--max N` | nach N Datensätzen anhalten |
| `--report json` | Befunde als ein JSON-Objekt pro Zeile ausgeben |
| `--strict` | beim ersten Problem fehlschlagen, statt alle zu sammeln |
| `--fix` | eine korrigierte Kopie neben die Eingabe schreiben |

## Randfälle, die abgedeckt sind

- IPv6-Adressen haben für denselben Wert mehrere gültige Textformen.
- Private und reservierte Bereiche ändern sich langsam, aber sie ändern sich (RFC 6890 und Nachfolger).
- CIDR-Blöcke mit gesetzten Host-Bits werden von manchen Werkzeugen akzeptiert und von anderen abgelehnt.
- Zonenbezeichner wie %eth0 gehören zum Text von Link-Local-IPv6-Adressen.

## FAQ

**Ist die Ausgabe stabil?**
Ja. Befunde werden sortiert, sodass zwei Läufe über dieselbe Eingabe identische Ausgabe erzeugen.

**Ändert es meine Netzwerkbezeichner?**
Nur mit `--fix`, und dann schreibt es eine neue Datei; die Eingabe wird nie an Ort und Stelle verändert.

**Warum keine größere Bibliothek?**
Nehmen Sie eine, wenn Sie ohnehin von ihr abhängen. Dieses Werkzeug ist für Skripte und CI-Jobs gedacht, in denen sich eine einzelne Datei leichter prüfen lässt.

**Läuft es in CI?**
Ja. Die Exit-Codes sind der Vertrag; `--report json` liefert maschinenlesbare Details.


## Einschränkungen

Länderspezifische Formate werden erkannt, aber nicht umgewandelt.

## Mitwirken

Kleine Pull Requests mit einem Testfall sind willkommen.

## Hintergrund

Führende Nullen in IPv4 mit Punkten gelten bei manchen Bibliotheken als oktal. 4-Byte-ASNs können als einfache Ganzzahlen oder in asdot-Notation geschrieben werden. IPv6-Adressen haben für denselben Wert mehrere gültige Textformen. Private und reservierte Bereiche ändern sich langsam, aber sie ändern sich (RFC 6890 und Nachfolger). CIDR-Blöcke mit gesetzten Host-Bits werden von manchen Werkzeugen akzeptiert und von anderen abgelehnt. Zonenbezeichner wie %eth0 gehören zum Text von Link-Local-IPv6-Adressen.

## Beispielbericht

```
sehup: record 1: warn - leading zeros in dotted IPv4 are octal to some libraries
sehup: record 2: fix - 4-byte ASNs can be written as plain integers or in asdot not
sehup: record 3: ok - IPv6 addresses have several valid textual forms for the same
sehup: record 4: warn - private and reserved ranges change slowly but do change (RFC
```

## Testen

Die Testsuite schickt jeden oben genannten Randfall durch den Einstiegspunkt main.py und vergleicht den Bericht Byte für Byte mit einer gespeicherten Erwartung. Fügen Sie für jeden behobenen Fehler eine Fixture und einen erwarteten Bericht hinzu.

## Designentscheidungen

Der Parser rät nie stillschweigend, sondern meldet Mehrdeutigkeit. Die Voreinstellungen sind streng; Flags lockern sie. Befunde werden sortiert, damit die Ausgabe stabil bleibt.

## Changelog

- 0.1.0: erste Version.
