---
title: Four access control issues in pREST
short: Access control in pREST
lead: I reported four cases where pREST, a REST API for PostgreSQL, let clients read or change data beyond the permissions their roles allowed.
---

## A write-only role

Imagine a service that accepts applications. It needs to save each submission, but it has no reason to read anyone else’s application. That distinction between writing and reading ran through my work on pREST.

## What counts as a read?

A full record is easy to recognize as sensitive. A count or a list of table names is less obvious. I looked at what the client could learn from each response and compared it with the permissions its role actually had.

The pREST maintainers credit me as **11lunaric11** in each of the four advisories below.
