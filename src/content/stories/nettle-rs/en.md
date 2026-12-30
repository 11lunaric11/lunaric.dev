---
title: A crash in nettle-rs
short: A crash in nettle-rs
lead: In nettle-rs, a Rust library maintained by the Sequoia PGP project, using a copy of a private key could crash the application.
---

## When the crash appeared

The copy operation appeared to succeed. A test that stopped there would have passed. The failure only became visible when the program tried to use the new value.

## The public fix

I reported the crash through Sequoia PGP’s YesWeHack program on 11 March 2026. On 10 April, Neal H. Walfield committed a correction to the library’s copy operation. The commit credits me as **Dejan Schult (Lunaric)**.
