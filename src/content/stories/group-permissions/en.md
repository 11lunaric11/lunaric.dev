---
title: A flaw in group permissions
short: A flaw in group permissions
lead: An administrator could set a limit on group size, but the application didn’t consistently enforce it.
---

## Why it mattered

Administrators relied on that limit to control how large a group could grow. The application allowed a group to exceed the size its administrator had chosen.

## Disclosure

I reported the issue through YesWeHack. The program marked it resolved. I’ve kept the service and the private report details out of this summary.
