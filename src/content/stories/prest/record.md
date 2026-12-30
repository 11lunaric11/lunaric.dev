---
category: research
subject: pREST
slug: { en: prest, de: prest }
date: "2026-12-28"
dateCaption: { en: Latest advisory, de: Letzter Sicherheitshinweis }
status: published
severity: { en: "1 high, 3 medium", de: "1 hoch, 3 mittel" }
source: https://github.com/prest/prest/security
sourceLabel: { en: pREST advisories on GitHub, de: pREST-Hinweise auf GitHub }
advisories:
  - id: GHSA-h25q-9rmj-646h
    date: "2026-10-30"
    severity: high
    fixed: "2.5.3"
    title:
      en: Who can change a field?
      de: Wer darf ein Feld ändern?
    detail:
      en: Administrators could restrict which fields a role was allowed to change. pREST ignored those restrictions when a client created or updated a record.
      de: Eine Rolle durfte in eine Tabelle schreiben, einzelne Felder waren aber gesperrt. Beim Anlegen und Ändern von Datensätzen setzte pREST diese Einschränkungen nicht durch.
  - id: GHSA-r27p-x99g-f6w8
    date: "2026-12-18"
    severity: medium
    fixed: "2.5.3"
    title:
      en: Reading data after a write
      de: Leserechte nach einer Änderung
    detail:
      en: After a change or deletion, pREST could return the contents of a record to a client that had permission to modify it but no permission to read it.
      de: Nach einer Änderung oder Löschung konnte pREST den Inhalt eines Datensatzes zurückgeben, obwohl der Client dafür nur Schreibrechte hatte.
  - id: GHSA-5j54-fcf8-r3ph
    date: "2026-12-19"
    severity: medium
    fixed: "2.8.0"
    title:
      en: What a row count reveals
      de: Was die Anzahl der Zeilen verrät
    detail:
      en: Even when pREST withheld the records themselves, the number of matching rows could reveal information about values a client had no right to see.
      de: Auch wenn pREST die Datensätze selbst ausblendete, ließ die Anzahl der Treffer Rückschlüsse auf Werte zu, die der Client nicht lesen durfte.
  - id: GHSA-c469-hr2j-9pf8
    date: "2026-12-28"
    severity: medium
    fixed: "2.8.2"
    title:
      en: Visibility in the database catalog
      de: Sichtbarkeit im Datenbankkatalog
    detail:
      en: The catalog could list database objects that administrators had excluded from the API or restricted to other roles.
      de: Der Katalog konnte Datenbankobjekte auflisten, die nur für andere Rollen freigegeben waren oder in der API gar nicht sichtbar sein sollten.
---
