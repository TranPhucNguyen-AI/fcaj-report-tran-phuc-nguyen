---
title: "5.3.8 Amazon SNS"
weight: 8
draft: false
---

### Practice objectives

This section implements Amazon Simple Notification Service (Amazon SNS) through AWS Management Console to provide email notifications for FLASHRUSH.

After completing it, the learner can:

- Create a Standard Amazon SNS topic.
- Configure its access policy to allow CloudWatch alarm publishing.
- Create an email subscription and confirm it through Gmail.
- Publish a test notification to verify email delivery.
- Prepare the topic for CloudWatch Alarm integration in the next section.

Note: use the flashrush-manual namespace in us-east-1. These manual AWS Console operations can incur charges. Keep flashrush-manual resources separate from other lab environments.

### Prerequisites

Before starting, ensure:

- An AWS account with Amazon SNS access is available.
- AWS Management Console sign-in is complete.
- The selected Region is US East (N. Virginia), us-east-1.
- A valid notification email address is available.
- The FLASHRUSH Workshop preparation is complete.

Configuration used in this exercise:

| Component | Value |
|---|---|
| AWS Region | us-east-1 |
| AWS Service | Amazon SNS |
| Topic type | Standard |
| Topic name | flashrush-manual-alerts |
| AWS Account ID | YOUR_AWS_ACCOUNT_ID |
| Subscription protocol | Email-JSON |
| Notification service | Amazon CloudWatch |

Replace YOUR_AWS_ACCOUNT_ID with the actual account ID when following the exercise.

### Deployment procedure

### 5.3.8.1 Open Amazon SNS

**Step 1.** Sign in to AWS Management Console at https://console.aws.amazon.com/.

![Open AWS Console](/images/5-Workshop/FLASHRUSH/evidence/5.3.8-SNS/update-001.png)

*Figure 5.3.8.1. Open AWS Console.*

**Step 2.** Search for SNS or Simple Notification Service in the AWS search bar.

![Search for SNS](/images/5-Workshop/FLASHRUSH/evidence/5.3.8-SNS/update-002.png)

*Figure 5.3.8.2. Search for SNS.*

**Step 3.** Select Simple Notification Service from the results.

**Step 4.** Check the upper-right Region selector and confirm us-east-1.

**Step 5.** In Amazon SNS, select Topics. Some interfaces may display Sections or Rubriques instead.

![Amazon SNS page and Topics menu](/images/5-Workshop/FLASHRUSH/evidence/5.3.8-SNS/update-003.png)

*Figure 5.3.8.3. Amazon SNS page and Topics menu.*

### 5.3.8.2 Create an Amazon SNS topic

**Step 1.** Select Create topic. Some interfaces label this Create the section.

**Step 2.** Under Details, configure:

| Setting | Value |
|---|---|
| Type / Kind | Standard |
| Name | flashrush-manual-alerts |
| Display name / Full name | Leave blank |
| Maximum message size | 256 KiB |

![Select Standard and the topic name](/images/5-Workshop/FLASHRUSH/evidence/5.3.8-SNS/update-004.png)

*Figure 5.3.8.4. Select Standard and the topic name.*

**Step 3.** Keep defaults for settings not yet needed:

Encryption

Access policy / Access strategy

Delivery policy / Distribution strategy

Delivery status logging

Tags

Active tracing

The access policy will be updated after topic creation.

**Step 4.** Select Create topic or Create section.

![Create the SNS topic](/images/5-Workshop/FLASHRUSH/evidence/5.3.8-SNS/update-005.png)

*Figure 5.3.8.5. Create the SNS topic.*

**Step 5.** Inspect the newly created topic.

The Topic ARN has this structure:

arn:aws:sns:us-east-1:YOUR_AWS_ACCOUNT_ID:flashrush-manual-alerts

The topic must be Standard and named exactly flashrush-manual-alerts.

![flashrush-manual-alerts topic details](/images/5-Workshop/FLASHRUSH/evidence/5.3.8-SNS/update-006.png)

*Figure 5.3.8.6. flashrush-manual-alerts topic details.*

### 5.3.8.3 Configure the access policy for CloudWatch

Amazon SNS uses an access policy to determine which principals may perform actions on a topic.

FLASHRUSH requires CloudWatch to publish to the SNS topic when the relevant alarms are triggered.

**Step 1.** Open:

Amazon SNS → Topics / Sections → flashrush-manual-alerts.

**Step 2.** Select Edit or To modify.

![Open Edit topic](/images/5-Workshop/FLASHRUSH/evidence/5.3.8-SNS/update-007.png)

*Figure 5.3.8.7. Open Edit topic.*

**Step 3.** Expand Access policy / Access strategy.

![Open Access policy](/images/5-Workshop/FLASHRUSH/evidence/5.3.8-SNS/update-008.png)

*Figure 5.3.8.8. Open Access policy.*

**Step 4.** Select the JSON editor and inspect the existing default policy.

Do not remove existing administrative statements.

**Step 5.** Add the CloudWatch statement to the Statement array:

```json
{
"Sid": "AllowCloudWatchFlashrushAlarmsPublish",
"Effect": "Allow",
"Principal": {
"Service": "cloudwatch.amazonaws.com"
},
"Action": "sns:Publish",
"Resource": "arn:aws:sns:us-east-1:YOUR_AWS_ACCOUNT_ID:flashrush-manual-alerts",
"Condition": {
"StringEquals": {
"aws:SourceAccount": "YOUR_AWS_ACCOUNT_ID"
},
"ArnLike": {
"aws:SourceArn": "arn:aws:cloudwatch:us-east-1:YOUR_AWS_ACCOUNT_ID:alarm:flashrush-manual-*"
}
}
}
```

Explanation:

| Component | Meaning |
|---|---|
| Effect: Allow | Allows the specified action |
| Principal | Identifies the CloudWatch service |
| Action: sns:Publish | Allows publishing to the topic |
| Resource | Identifies the authorized SNS topic |
| aws:SourceAccount | Restricts the source account |
| aws:SourceArn | Restricts access to CloudWatch alarms whose names start with flashrush-manual- |

This statement is only part of the policy. The complete JSON must include Version and a Statement array while retaining default statements.

**Step 6.** Select Save changes.

![Add CloudWatch publishing permission](/images/5-Workshop/FLASHRUSH/evidence/5.3.8-SNS/update-009.png)

*Figure 5.3.8.9. Add CloudWatch publishing permission.*

**Step 7.** Check for the Console confirmation that the settings were saved successfully.

For InvalidParameter: Policy Error, inspect the JSON structure, commas between statements, ARNs and configured conditions.

![Topic policy save notification](/images/5-Workshop/FLASHRUSH/evidence/5.3.8-SNS/update-010.png)

*Figure 5.3.8.10. Topic policy save notification.*

### 5.3.8.4 Create an email subscription

Open flashrush-manual-alerts and inspect Subscriptions. If the intended endpoint already shows Confirmed with Email-JSON, reuse it and proceed to testing. Create a subscription only if that endpoint does not exist.

**Step 1.** Open the flashrush-manual-alerts topic.

![Inspect the existing subscription](/images/5-Workshop/FLASHRUSH/evidence/5.3.8-SNS/update-011.png)

*Figure 5.3.8.11. Inspect the existing subscription.*

**Step 2.** Select Subscriptions.

**Step 3.** Select Create subscription or Create a subscription.

![Open Create subscription](/images/5-Workshop/FLASHRUSH/evidence/5.3.8-SNS/update-012.png)

*Figure 5.3.8.12. Open Create subscription.*

**Step 4.** Enter:

| Setting | Value |
|---|---|
| Topic ARN | ARN of flashrush-manual-alerts |
| Protocol | Email-JSON |
| Endpoint | Notification recipient email address |
|  |  |

![Enter Email-JSON and endpoint](/images/5-Workshop/FLASHRUSH/evidence/5.3.8-SNS/update-013.png)

*Figure 5.3.8.13. Enter Email-JSON and endpoint.*

**Step 5.** Retain other options and select Create subscription.

The subscription may initially show Pending confirmation.

This means the email owner has not yet confirmed; it is not a subscription creation error.

![Subscription awaiting confirmation](/images/5-Workshop/FLASHRUSH/evidence/5.3.8-SNS/update-014.png)

*Figure 5.3.8.14. Subscription awaiting confirmation.*

### 5.3.8.5 Confirm through Gmail

Amazon SNS requires the email owner to confirm before receiving notifications.

**Step 1.** Open the Gmail inbox used for the subscription.

**Step 2.** Find the message with subject:

AWS Notification - Subscription Confirmation

The sender is usually:

AWS Notifications no-reply@sns.amazonaws.com

**Step 3.** Open the message and locate SubscribeURL or Confirm subscription.

**Step 4.** Follow the AWS confirmation link.

**Step 5.** Check the confirmation result.

**Step 6.** Return to the topic in AWS Console and refresh Subscriptions.

The correct topic's subscription must show Status = Confirmed and Protocol = Email-JSON.

Security note: do not publish SubscribeURL or confirmation tokens. Redact tokens, signatures and unnecessary personal information in screenshots.

![Subscription confirmation email with token and URL redacted](/images/5-Workshop/FLASHRUSH/evidence/5.3.8-SNS/update-015.png)

*Figure 5.3.8.15. Subscription confirmation email with token and URL redacted.*

![Confirmed Email-JSON subscription with recipient redacted](/images/5-Workshop/FLASHRUSH/evidence/5.3.8-SNS/update-016.png)

*Figure 5.3.8.16. Confirmed Email-JSON subscription with recipient redacted.*

The confirmed flashrush-manual-alerts subscription. The screenshot shows Confirmed and EMAIL-JSON.

### 5.3.8.6 Test notification publishing

After confirming the email subscription, test SNS Publish.

**Step 1.** Open flashrush-manual-alerts.

**Step 2.** Select Publish message or Publish the message.

![Open Publish message](/images/5-Workshop/FLASHRUSH/evidence/5.3.8-SNS/update-017.png)

*Figure 5.3.8.17. Open Publish message.*

**Step 3.** Enter Subject:

TEST LAB - FLASHRUSH SNS

**Step 4.** Enter Message body:

TEST LAB - FLASHRUSH

This is a test notification from Amazon SNS.

Project: FLASHRUSH

Topic: flashrush-manual-alerts

Region: us-east-1

Status: SNS email notification test.

![Enter TEST LAB content](/images/5-Workshop/FLASHRUSH/evidence/5.3.8-SNS/update-018.png)

*Figure 5.3.8.18. Enter TEST LAB content.*

**Step 5.** Select Publish message.

![Send the test notification](/images/5-Workshop/FLASHRUSH/evidence/5.3.8-SNS/image-19.png)

*Figure 5.3.8.19. Send the test notification.*

**Step 6.** Inspect the Console result notification.

**Step 7.** Open Gmail to verify arrival of the test email.

If absent from Inbox, check Spam/Junk and the subscription confirmation status.

![SNS accepts the Publish request](/images/5-Workshop/FLASHRUSH/evidence/5.3.8-SNS/update-020.png)

*Figure 5.3.8.20. SNS accepts the Publish request.*

![Received TEST LAB email with sensitive information redacted](/images/5-Workshop/FLASHRUSH/evidence/5.3.8-SNS/update-021.png)

*Figure 5.3.8.21. Received TEST LAB email with sensitive information redacted.*

### Verify results

Acceptance criteria:

| No. | Criterion | Expected result |
|---|---|---|
| 1 | SNS topic creation | flashrush-manual-alerts exists |
| 2 | Topic type | Standard |
| 3 | Access policy | Includes CloudWatch sns:Publish permission |
| 4 | Email subscription creation | Uses Email-JSON |
| 5 | Subscription confirmation | No longer Pending confirmation |
| 6 | Publish message | AWS accepts the test notification |
| 7 | Gmail check | TEST LAB email received |

Practice result: the Standard topic and access policy save operation were recorded. The topic's Subscriptions screenshot shows Confirmed with Email-JSON. Gmail received the TEST LAB message from direct SNS Publish. Testing CloudWatch Alarm → SNS → email remains pending the agreed scenario.

### Common errors

Error 1: Amazon SNS cannot be found

Possible causes include searching for Topics in the AWS service search bar or a different Console language.

Resolution: search Simple Notification Service, then select Topics, Sections or Rubriques in its menu.

Error 2: Edit is not visible

The interface may show To modify instead of Edit.

Resolution: open the topic detail page and find the editing control at the upper right.

Error 3: InvalidParameter: Policy Error

Usually caused by invalid JSON or a missing required policy structure.

Resolution: retain the default policy and add the CloudWatch statement to the Statement array. Do not replace the entire policy with a standalone statement.

Error 4: Subscription remains Pending confirmation

The recipient has not confirmed through email.

Resolution: open the AWS Notifications message, follow SubscribeURL and refresh AWS Console.

Error 5: Publish succeeds but no email arrives

Check subscription status, recipient address, Spam/Junk and publishing details. SNS accepting Publish does not guarantee Inbox delivery.

### Conclusion

Amazon SNS provides FLASHRUSH's email alert channel.

Practice covers creating a Standard topic, configuring CloudWatch access, creating and confirming an email subscription, and publishing a test message.

This supports operations monitoring by sending notifications when CloudWatch alarms detect abnormal conditions.

However, direct SNS Publish tests only the SNS-to-email path. Verifying that a CloudWatch alarm actually triggers SNS is addressed in the next section.

### References

AWS Documentation Amazon SNS: https://docs.aws.amazon.com/sns/

AWS Documentation Sending Amazon SNS messages to an email address: https://docs.aws.amazon.com/sns/latest/dg/sns-email-notifications.html

AWS Documentation Amazon CloudWatch alarm notifications: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/US_SetupSNS.html

### Cognito mapping

Confirming SNS alarm email differs from Cognito email verification. Confirming one does not replace the other or grant an application role.
