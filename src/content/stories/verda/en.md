---
title: Path traversal in Verda’s Python SDK
short: A path traversal flaw in Verda’s SDK
lead: A resource name could change where Verda’s Python SDK sent an API request. I reported the issue through YesWeHack and verified the fix in version 1.24.1.
---

## A name with two meanings

The SDK used a deployment name to identify a resource. When it built the request, it could interpret part of that name as a path. A caller could select one deployment and end up sending a request for something else.

## A local check

I reproduced the problem with a local server standing in for Verda’s API. I could see exactly where the SDK sent the request without making changes to any live infrastructure.

## From report to release

I submitted the report on 27 July 2026. Verda [merged the fix](https://github.com/verda-cloud/sdk-python/commit/cf751a4d2b02796a695e6f43b1ed47c38efb648c) on 10 August and released [version 1.24.1](https://github.com/verda-cloud/sdk-python/releases/tag/v1.24.1) two days later.

I repeated the local check with the published package. The request no longer went to the wrong resource. The program marked my report resolved on 22 October.
