---
title: Path Traversal im Python-SDK von Verda
short: Pfadprüfung in Verdas Python-SDK
lead: Ein Ressourcenname konnte das Ziel einer API-Anfrage im Python-SDK von Verda verändern. Ich meldete den Fehler über YesWeHack und prüfte die Korrektur in Version 1.24.1.
---

## Ein Name mit zwei Bedeutungen

Der Name eines Deployments sollte die gewünschte Ressource bezeichnen. Beim Erstellen der Anfrage konnte das SDK Teile des Namens aber auch als Pfadangabe interpretieren. Dadurch konnte eine andere Ressource zum Ziel der Anfrage werden.

## Lokale Prüfung

Ein lokaler Server übernahm für meinen Test die Rolle der Verda-API. So konnte ich das tatsächliche Ziel der Anfrage beobachten, ohne die produktive Infrastruktur zu verändern.

## Von der Meldung bis zum Release

Ich meldete den Fehler am 27. Juli 2026. Am 10. August übernahm Verda [die Korrektur](https://github.com/verda-cloud/sdk-python/commit/cf751a4d2b02796a695e6f43b1ed47c38efb648c). Zwei Tage später erschien [Version 1.24.1](https://github.com/verda-cloud/sdk-python/releases/tag/v1.24.1).

Ich wiederholte die lokale Prüfung mit dem veröffentlichten Paket. Die Anfrage ging nicht mehr an die falsche Ressource. Am 22. Oktober schloss das Programm meine Meldung als behoben ab.
