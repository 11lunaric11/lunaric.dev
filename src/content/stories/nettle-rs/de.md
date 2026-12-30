---
title: Ein Absturz in nettle-rs
short: Ein Absturz in nettle-rs
lead: Die Rust-Bibliothek nettle-rs gehört zum Sequoia-PGP-Projekt. Bei der Verwendung einer Kopie eines privaten Schlüssels konnte die Anwendung abstürzen.
---

## Wann der Fehler auftrat

Das Kopieren schien zunächst zu funktionieren. Ein Test, der an dieser Stelle endet, hätte den Fehler übersehen. Erst als die Anwendung die Kopie verwendete, stürzte sie ab.

## Die Korrektur

Am 11. März 2026 meldete ich den Absturz über das YesWeHack-Programm von Sequoia PGP. Am 10. April korrigierte Neal H. Walfield die Kopierfunktion der Bibliothek. Der Commit nennt mich als **Dejan Schult (Lunaric)**.
