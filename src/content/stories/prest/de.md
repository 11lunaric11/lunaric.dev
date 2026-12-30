---
title: Vier Fehler bei der Zugriffskontrolle in pREST
short: Zugriffsrechte in pREST
lead: pREST stellt PostgreSQL-Daten über eine REST-API bereit. Ich habe vier Fälle gemeldet, in denen Clients mehr Rechte hatten als vorgesehen.
---

## Schreiben ohne Leserechte

Ein Dienst nimmt Bewerbungen entgegen. Er muss jede neue Bewerbung speichern können. Dafür muss er aber keine fremden Bewerbungen lesen dürfen. Diese Trennung von Schreib- und Leserechten hat mich bei pREST beschäftigt.

## Was verrät eine Antwort?

Bei einem vollständigen Datensatz fällt sofort auf, wenn er vertrauliche Informationen enthält. Bei einer Trefferzahl oder einer Liste von Tabellennamen ist das weniger offensichtlich. Deshalb habe ich die Antworten der API mit den Rechten der jeweiligen Rolle verglichen.

Das pREST-Team nennt mich in allen vier Sicherheitshinweisen unter meinem GitHub-Namen **11lunaric11** als Melder.
