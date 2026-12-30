---
title: Warum ein entferntes Paket als installiert galt
short: Das Linux-Inventar in PatchMon
lead: PatchMon zählte ein Paket mit, das ich unter Debian entfernt hatte. Nur die Konfigurationsdatei war noch da.
caption: Die Konfigurationsdatei kann erhalten bleiben.
---

## Mein Vorschlag

Der Agent soll vor der Aufnahme ins Inventar den Paketstatus prüfen. So landen nur installierte Pakete in der Liste.

## Mein Test

Unter Debian 12 habe ich zwei Testpakete installiert und eines entfernt. Nach der Änderung listete der Agent nur das verbliebene Paket auf.

## Warum das zählt

Anhand des Softwareinventars entscheiden IT-Teams, was sie aktualisieren müssen. Eine übrig gebliebene Konfigurationsdatei kann den Eindruck erwecken, ein längst entferntes Programm sei noch im Einsatz.

Ich habe den Agenten direkt getestet. Beim installierten Paket blieben Name, Version und mehrzeilige Beschreibung erhalten. Im Pull Request stehen meine Testergebnisse und eine Änderung am Administrationshandbuch.
