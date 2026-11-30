---
title: "5.3.2 Amazon SQS"
weight: 2
draft: false
---

**Objective:** Standard Queue, DLQ and redrive policy.

> **Method:** Manual creation through **AWS Management Console**. These operations create or update real AWS resources and can incur charges. Use only `flashrush-manual-*`, leaving the CloudFormation `flashrush-lab` environment untouched. Practice images appear below; points without sufficient evidence need another AWS check.

**Prerequisites:** complete [5.2 Preparation]({{< relref "/5-Workshop/5.2-Prerequisite/" >}}) and the preceding 5.3 sections. Use Region `us-east-1`; replace `YOUR_AWS_ACCOUNT_ID` with the learner's correct account ID.

### 5.3.2.1 Create the DLQ first

**Step 1.** Console → SQS → Create queue.

![Open Create queue](/images/5-Workshop/FLASHRUSH/evidence/5.3.2-SQS/image-01.png)

*Figure 5.3.2.1. Open Create queue.*

**Step 2.** Type: **Standard**; name `flashrush-manual-dlq`.

![Select Standard and name the DLQ](/images/5-Workshop/FLASHRUSH/evidence/5.3.2-SQS/image-02.png)

*Figure 5.3.2.2. Select Standard and name the DLQ.*

**Step 3.** Message retention: **14 days**, or 1,209,600 seconds.

![Configure DLQ message retention](/images/5-Workshop/FLASHRUSH/evidence/5.3.2-SQS/image-03.png)

*Figure 5.3.2.3. Configure DLQ message retention.*

**Step 4.** Encryption: SQS managed keys, SSE-SQS.

![Select SSE-SQS encryption](/images/5-Workshop/FLASHRUSH/evidence/5.3.2-SQS/image-04.png)

*Figure 5.3.2.4. Select SSE-SQS encryption.*

**Step 5.** Retain an account-private access policy; do not use a public Principal.

![Check the private access policy](/images/5-Workshop/FLASHRUSH/evidence/5.3.2-SQS/image-05.png)

*Figure 5.3.2.5. Check the private access policy.*

**Step 6.** Create queue and copy its ARN and URL.

![Create the DLQ and inspect queue details](/images/5-Workshop/FLASHRUSH/evidence/5.3.2-SQS/image-06.png)

*Figure 5.3.2.6. Create the DLQ and inspect queue details.*

![Create the DLQ and inspect queue details](/images/5-Workshop/FLASHRUSH/evidence/5.3.2-SQS/image-07.png)

*Figure 5.3.2.7. Create the DLQ and inspect queue details.*

### 5.3.2.2 Create the main queue

**Step 1.** Create queue → Standard → name `flashrush-manual-orders`.

![Name the main queue](/images/5-Workshop/FLASHRUSH/evidence/5.3.2-SQS/image-08.png)

*Figure 5.3.2.8. Name the main queue.*

**Step 2.** Visibility timeout: **90 seconds**.

**Step 3.** Message retention: **4 days**, or 345,600 seconds.

**Step 4.** Receive message wait time: **20 seconds**.

![Receive message wait time 20 seconds, visibility timeout 90 seconds and retention 4 days](/images/5-Workshop/FLASHRUSH/evidence/5.3.2-SQS/update-001.png)

*Receive message wait time 20 seconds, visibility timeout 90 seconds and retention 4 days.*

![DLQ and maxReceiveCount 5 configuration; recheck after Save](/images/5-Workshop/FLASHRUSH/evidence/5.3.2-SQS/update-002.png)

*DLQ and maxReceiveCount 5 configuration; recheck after Save.*

**Step 5.** Delivery delay: 0.

![Configure visibility timeout, retention and long polling](/images/5-Workshop/FLASHRUSH/evidence/5.3.2-SQS/image-09.png)

*Figure 5.3.2.9. Configure visibility timeout, retention and long polling.*

**Step 6.** Encryption: SSE-SQS.

![Encrypt the main queue](/images/5-Workshop/FLASHRUSH/evidence/5.3.2-SQS/image-10.png)

*Figure 5.3.2.10. Encrypt the main queue.*

**Step 7.** Enable Dead-letter queue, choose the DLQ just created and set Maximum receives to **5**.

![Select the DLQ and maximum receives](/images/5-Workshop/FLASHRUSH/evidence/5.3.2-SQS/image-11.png)

*Figure 5.3.2.11. Select the DLQ and maximum receives.*

**Step 8.** Create the queue and record Queue URL and ARN.

![Create the main queue and verify DLQ is enabled](/images/5-Workshop/FLASHRUSH/evidence/5.3.2-SQS/image-12.png)

*Figure 5.3.2.12. Create the main queue and verify DLQ is enabled.*

![Create the main queue and verify DLQ is enabled](/images/5-Workshop/FLASHRUSH/evidence/5.3.2-SQS/image-13.png)

*Figure 5.3.2.13. Create the main queue and verify DLQ is enabled.*

**Step 9.** Open DLQ → Edit → Redrive allow policy → By queue. Allow only the new main queue to use this DLQ.

![Restrict redrive allow policy to the main queue](/images/5-Workshop/FLASHRUSH/evidence/5.3.2-SQS/image-14.png)

*Figure 5.3.2.14. Restrict redrive allow policy to the main queue.*

![Restrict redrive allow policy to the main queue](/images/5-Workshop/FLASHRUSH/evidence/5.3.2-SQS/image-15.png)

*Figure 5.3.2.15. Restrict redrive allow policy to the main queue.*

![Restrict redrive allow policy to the main queue](/images/5-Workshop/FLASHRUSH/evidence/5.3.2-SQS/image-16.png)

*Figure 5.3.2.16. Restrict redrive allow policy to the main queue.*

Visibility timeout 90 seconds equals 6 × the Worker's 15-second timeout; recalculate if the timeout or batching window increases. This follows AWS Lambda/SQS integration guidance. [Event source mapping configuration](https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html).

A Standard queue can deliver a message repeatedly. Duplicate protection belongs in Worker logic and transaction conditions; the queue does not establish exactly-once processing.

**Checkpoint:** the main queue targets the correct DLQ with maxReceiveCount=5. Do not use Send message to place arbitrary strings in the order demo queue; the Worker requires a valid payload and an order already created by the API.

### Cognito mapping

Do not put access/refresh tokens in messages. The Worker uses its execution role and stored order/customer references; browser JWT authorizers do not attach to SQS.
