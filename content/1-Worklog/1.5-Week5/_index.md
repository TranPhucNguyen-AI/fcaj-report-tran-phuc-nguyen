---
title: "Week 5 Worklog"
date: 2026-10-19
weight: 5
chapter: false
pre: " <b> 1.5. </b> "
aliases: ["/1-worklog/week-05/"]
---

Period: 19/10/2026 to 25/10/2026.

### Week 5 objectives:

- Understand CloudFront delivery using a private S3 origin.
- Distinguish HTTPS, cache, TTL and invalidation through local practice.
- Prepare CloudFront/OAC prerequisites, review costs and accurately scope results.

### Tasks to implement this week:

| Day | Task | Start date | Completion date | Reference |
| --- | --- | --- | --- | --- |
| Monday | CDN, origin, distribution and caching; prepare a small HTML page. | 19/10/2026 | 19/10/2026 | [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/GettingStarted.SimpleDistribution.html) |
| Tuesday | Review private S3 REST origin/OAC/BPA and Console pricing choices. | 20/10/2026 | 20/10/2026 | [OAC](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html) |
| Wednesday | Local HTTPS certificate validation and HTTP-to-HTTPS redirect. | 21/10/2026 | 21/10/2026 | [HTTPS](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-viewers-to-cloudfront.html) |
| Thursday | Local MISS/HIT/TTL and origin-content updates. | 22/10/2026 | 22/10/2026 | [TTL](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) |
| Friday | Local invalidation, no-store, 404 and log comparison. | 23/10/2026 | 23/10/2026 | [Invalidation](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html) |
| Saturday and Sunday | Stop servers, verify ports/key cleanup, consolidate screenshots, diagrams and worklog. | 24/10/2026 | 24/10/2026 | [Python TLS](https://docs.python.org/3.12/library/ssl.html) |

### Week 5 achievements:

After S3 storage, I study delivery and caching. Local HTTPS/cache checks demonstrate MISS, HIT and TTL; CloudFront/OAC work remains conceptual and preparatory.

<!-- aws-real-images:start -->
#### AWS Console practice: Review CloudFront options in Console

Opened Create distribution and inspected Choose a plan in the account. The screen displayed Free, Pro, Business, Premium and Pay as you go. This image documents a configuration review only: no distribution or OAC was created and no CloudFront cache HIT was verified. Local cache results below remain separate.

![CloudFront plan selection screen; no resource creation was confirmed.](/images/aws-real-practice-2026-11-29/week05-cloudfront-plan-review.png)

CloudFront plan selection screen; no resource creation was confirmed.

Temporary lab resources were removed after capturing results and screenshots.
<!-- aws-real-images:end -->

#### 1. CloudFront, origins and OAC

CloudFront is a CDN delivering content through edge locations. An origin holds source content; a distribution defines delivery configuration. Valid cached responses can reduce origin reads.

The intended setup following Week 4 is a private S3 REST bucket origin, always-sign OAC and retained Block Public Access. OAC does not support an S3 website endpoint. Bucket access must be scoped to the specific distribution and expected account rather than public access.

![CloudFront/private-S3 concepts](/images/week-05-concepts/cloudfront-s3.en.svg)

This is study material, not deployed architecture. Sources: [Getting started](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/GettingStarted.SimpleDistribution.html), [OAC](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html).

#### 2. Console cost inspection

The Console displayed Free at $0/mo and Access logs (Pro). A no-additional-payment configuration covering the complete exercise, including AWS logs, was not verified, so no distribution or paid plan was selected.

Refer to [CloudFront pricing](https://aws.amazon.com/cloudfront/pricing/) for the selected plan and current account conditions.

#### 3. Local website and HTTPS

Created an HTML page and ran three loopback processes: HTTP redirect, HTTPS cache and HTTP origin. HTTP GET returned 301 to the lab HTTPS URL. The HTTPS client verified the certificate and hostname using an explicitly trusted temporary localhost certificate. TLS verification was not disabled and the system trust store was not changed.

![HTML page used for the cache exercise](/images/week-05-practice/cache-demo.png)

The image is a static HTML preview through the report server. HTTPS results were separately measured by the test client and saved in JSON/logs; this is not a CloudFront website. The local origin uses loopback HTTP; CloudFront-to-S3 HTTPS/OAC was not tested.

#### 4. MISS/HIT, TTL and invalidation

The exercise TTL is two seconds. The first page request was MISS; the next was HIT without another origin read. After the origin changed version 1 to 2, the cache kept version 1 before expiry. After real TTL expiry, the next request fetched version 2. Changing the origin to version 3 and deleting the local cache entry made the next request fetch version 3.

![Local cache states](/images/week-05-concepts/cache-states.en.svg)

| Check | Result |
| --- | --- |
| HTTP-to-HTTPS redirect | 301 with the correct lab Location. |
| Initial page request | 200, MISS. |
| Repeated page request | HIT, no extra origin read. |
| Initial version read | Version 1, MISS. |
| Origin changed before expiry | HIT, version 1 retained. |
| TTL expiry | MISS, version 2 fetched. |
| Cache deletion after origin update | MISS, version 3 fetched. |
| Two no-store requests | Both BYPASS with fresh origin responses. |
| Missing path | 404, BYPASS in this lab. |
| Certificate/hostname verification | Successful. |

All ten checks passed. X-Lab-Cache is an exercise header, not an observed CloudFront header. The cache key uses only the path; this is not a complete implementation of CloudFront policies, cookie/query handling, revalidation or error caching.

Sources: [TTL](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html), [Invalidation](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html).

#### 5. Cleanup and limits

All three servers were stopped and their ports verified closed. The TLS private key was generated in a temporary directory outside the report and removed afterwards; only the public certificate is retained. No system trust-store changes or AWS resource creation occurred.

Completed work is local HTTPS/cache testing and CloudFront/OAC preparation. There is no cloudfront.net deployment URL, real direct-origin rejection test, AWS invalidation or CloudFront access log.


