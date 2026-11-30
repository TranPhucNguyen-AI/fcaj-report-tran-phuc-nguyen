---
title: "Week 4 Worklog"
date: 2026-10-12
weight: 4
chapter: false
pre: " <b> 1.4. </b> "
aliases: ["/en/1-worklog/week-04/", "/en/1-worklog/1.10-week10/s3-practice/", "/en/1-worklog/week-10/s3-practice/", "/1-worklog/week-04/", "/1-worklog/1.10-week10/s3-practice/", "/1-worklog/week-10/s3-practice/"]
---

Period: 12/10/2026 to 18/10/2026.

### Week 4 objectives:

- Distinguish S3 buckets, objects, keys and prefixes.
- Review the S3 file lifecycle: upload, download, check contents and clean up resources.
- Understand private access, Block Public Access and SSE-S3 before later web-asset delivery exercises.

### Tasks to implement this week:

| Day | Task | Start date | Completion date | Reference |
| --- | --- | --- | --- | --- |
| Monday | Bucket/object/key/prefix, Region and metadata basics. | 12/10/2026 | Not recorded | [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html) |
| Tuesday | Offers/cost conditions; create a private bucket, BPA and Object Ownership. | 13/10/2026 | 13/10/2026 | [S3 security](https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html) |
| Wednesday | Visit the office and practice uploading/downloading a sample file; compare its contents and SHA-256 before and after download. | 14/10/2026 | 14/10/2026 | [Integrity](https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html) |
| Thursday | Check authenticated/anonymous access and SSE-S3 status. | 15/10/2026 | Not recorded | [SSE-S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingServerSideEncryption.html) |
| Friday | Delete the object/bucket; recheck cleanup and billing limits. | 16/10/2026 | 16/10/2026 | [S3 lifecycle tutorial](https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html) |
| Saturday and Sunday | Practice key/prefix encoding and changed-copy detection locally; consolidate notes and diagrams. | 17/10/2026 | 17/10/2026 | [Object keys](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html) |

### Week 4 achievements:

I use the S3 exercise to understand a file lifecycle: prepare, upload, download, verify and clean up. File contents, SHA-256, access observations and cleanup records support the results.

<!-- aws-real-images:start -->
#### AWS Console practice: Upload a real S3 object

Created a separate lab bucket and uploaded hello-aws.txt, 75 bytes. The object used SSE-S3; the bucket enabled all four Block Public Access settings and denied insecure HTTP. Console showed the object name, upload timestamp and Standard storage class. The bucket and object were removed after capture.

![hello-aws.txt appears in the lab S3 bucket.](/images/aws-real-practice-2026-11-29/week04-s3-object.png)

hello-aws.txt appears in the lab S3 bucket.

Temporary lab resources were removed after capturing results and screenshots.
<!-- aws-real-images:end -->

#### 1. Concepts and lab environment

A bucket contains objects. An object includes data and metadata; its case-sensitive key identifies it in the bucket. A prefix groups keys rather than representing a physical filesystem folder.

The lab used a temporary private bucket in us-east-1 and the 124-byte hello-s3.txt file. Block Public Access stayed enabled; Object Ownership was Bucket owner enforced, ACLs disabled, and the object used SSE-S3.

![Buckets, objects and prefixes](/images/week-04-concepts/bucket-object.en.svg)

Sources: [S3 Getting Started](https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html), [Keys](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html).

#### 2. S3 hands-on steps

| Step | Completed operation | Result |
| --- | --- | --- |
| 1 | Check applicable offers before provisioning | Active credit covering S3 was verified at execution time. |
| 2 | Create a temporary private bucket in us-east-1 | Block Public Access retained; ACLs disabled. |
| 3 | Upload hello-s3.txt | One 124-byte file succeeded, none failed. |
| 4 | Download through the signed-in Console | Retrieved the complete 124-byte file. |
| 5 | Compare source and downloaded file | Bytes and SHA-256 matched. |
| 6 | Anonymous GET while the object existed | HTTP 403 AccessDenied, matching the private-read test. |
| 7 | Inspect Properties and Permissions | SSE-S3 and Block Public Access verified. |
| 8 | Delete the object, then the bucket | Cleanup succeeded. |

![Sample file uploaded to S3](/images/labs/2026-11-27-s3/01-upload-success.png)

![SSE-S3](/images/labs/2026-11-27-s3/02-object-encryption.png)

![BPA](/images/labs/2026-11-27-s3/03-block-public-access.png)

![bucket deletion](/images/labs/2026-11-27-s3/04-cleanup-success.png)

#### 3. File integrity and key naming

Rechecked the actual saved source/downloaded files: both were 124 bytes, matching contents and recorded SHA-256. A deliberately modified local copy produced a different hash; it was not uploaded.

![Downloaded-file integrity check](/images/week-04-concepts/integrity-check.en.svg)

The local extension practiced prefixes and URL encoding for three keys. For example, images/sale banner.png encoded to images/sale%20banner.png and decoded correctly. All ten file/hash/key checks passed. Illustrative keys were not uploaded to S3.

#### 4. Cleanup and cost notes

A later Console check displayed General purpose buckets (0), No buckets and All AWS Regions. This observation concerns only that bucket category, not all AWS resources.

![General-purpose bucket list after cleanup](/images/week-04-practice/cleanup-recheck.png)

Credit eligibility was checked before the lab. Session-specific final billing is unavailable, so actual cost is not recorded as zero. Evidence review and report consolidation did not recreate the bucket or repeat upload/download.

Refer to [S3 pricing](https://aws.amazon.com/s3/pricing/) before creating further resources.

#### 5. Lessons

Private access and encryption serve different purposes: SSE-S3 protects data at rest and does not grant read access. The anonymous 403 was expected. Verify downloaded contents and remove temporary resources after a lab.

Week 4 covers object storage, access control, file integrity and cleanup. Website hosting and CloudFront are topics for subsequent work.

Repeat the local checks using python tools/check-week4-s3-evidence.py --operator student.

