---
title: Why a removed package still looked installed
short: PatchMon’s Linux inventory
lead: PatchMon counted a package I’d removed from Debian. Its configuration file was still there.
caption: The configuration file can outlive the package.
---

## What I changed

I proposed checking the package status before adding it to the inventory. Only installed packages would make the list.

## How I tested it

I installed two test packages on Debian 12 and removed one. The updated agent listed only the package I’d kept.

## Why it matters

A software inventory helps administrators decide what to update. Leftover settings can make a machine look as if it still runs software that’s been removed.

I checked the agent directly. The remaining package kept its name, version and multiline description. The pull request includes my test results and a change to the administrator guide.
