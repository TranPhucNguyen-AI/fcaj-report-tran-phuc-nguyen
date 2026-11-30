---
title: "5.3.6 Amazon S3"
weight: 6
draft: false
---

Objective: create an S3 bucket for a private frontend; check bucket type, name, Object Ownership, Block Public Access and SSE-S3 encryption.

Prerequisites: complete [5.2 Preparation]({{< relref "/5-Workshop/5.2-Prerequisite/" >}}) and preceding 5.3 sections. Know the practicing account's ID for bucket naming.

How to read the figures: blue boxes identify controls, choices or values to check. Blue circles with white numbers use global steps 1–7. Each walkthrough image occupies a landscape page.

Required configuration values

Region: us-east-1. Bucket type: General purpose. The namespace selected in the image is Global namespace.

Bucket name: flashrush-manual-web-YOUR_AWS_ACCOUNT_ID-us-east-1. Replace YOUR_AWS_ACCOUNT_ID with your account ID. If the name already exists, verify its owner before use.

Object Ownership: Bucket owner enforced; ACLs disabled. Block all public access: enabled, with all four child options selected.

Default encryption: Server-side encryption with Amazon S3 managed keys (SSE-S3).

Retain Static website hosting = Disabled for the CloudFront flow; use an S3 REST origin with OAC in 5.3.7.

### 5.3.6.1 Open bucket creation

**Step 1.** Open Amazon S3 in us-east-1 and select Create bucket.

![Create bucket button on the Amazon S3 page](/images/5-Workshop/FLASHRUSH/evidence/5.3.6-S3/image-01.png)

*Figure 5.3.6.1. Create bucket button on the Amazon S3 page.*

### 5.3.6.1 Select Region and bucket type

**Step 2.** Verify AWS Region = US East (N. Virginia) us-east-1 and Bucket type = General purpose.

![Region us-east-1 and General purpose selection](/images/5-Workshop/FLASHRUSH/evidence/5.3.6-S3/image-02.png)

*Figure 5.3.6.2. Region us-east-1 and General purpose selection.*

### 5.3.6.1 Name the bucket

**Step 3.** Retain Global namespace and enter flashrush-manual-web-YOUR_AWS_ACCOUNT_ID-us-east-1. Replace the placeholder with your account ID; the image uses the screenshot account's ID.

![Global namespace and complete bucket name field](/images/5-Workshop/FLASHRUSH/evidence/5.3.6-S3/image-03.png)

*Figure 5.3.6.3. Global namespace and complete bucket name field.*

### 5.3.6.1 Retain ACLs disabled

**Step 4.** Under Object Ownership, retain ACLs disabled (recommended) and verify Bucket owner enforced.

![ACLs disabled and Object Ownership = Bucket owner enforced](/images/5-Workshop/FLASHRUSH/evidence/5.3.6-S3/image-04.png)

*Figure 5.3.6.4. ACLs disabled and Object Ownership = Bucket owner enforced.*

### 5.3.6.1 Block public access

**Step 5.** Keep Block all public access selected and check all four child options.

![Block all public access and all four child settings before creation](/images/5-Workshop/FLASHRUSH/evidence/5.3.6-S3/image-05.png)

*Figure 5.3.6.5. Block all public access and all four child settings before creation.*

### 5.3.6.1 Select encryption and create the bucket

**Step 6.** Under Default encryption, retain Server-side encryption with Amazon S3 managed keys (SSE-S3). Review the preceding settings and select Create bucket.

![SSE-S3 selection and Create bucket](/images/5-Workshop/FLASHRUSH/evidence/5.3.6-S3/image-06.png)

*Figure 5.3.6.6. SSE-S3 selection and Create bucket.*

### 5.3.6.2 Verify the created bucket

**Step 7.** Open the new bucket → Permissions. Verify the bucket name and Block all public access = On. Individual Block Public Access settings are collapsed in the image.

![Bucket exists; Permissions shows Block all public access = On](/images/5-Workshop/FLASHRUSH/evidence/5.3.6-S3/image-07.png)

*Figure 5.3.6.7. Bucket exists; Permissions shows Block all public access = On.*

### Cognito mapping

Keep the website bucket private behind CloudFront OAC. Cognito login does not require public S3, an Identity Pool or browser AWS credentials. Do not upload .env files or session artifacts.
