---
title: "Week 12 Worklog"
date: 2026-12-07
publishDate: 2026-12-04
weight: 12
chapter: false
pre: " <b> 1.12. </b> "
aliases: ["/1-worklog/week-12/"]
---

Period: 07/12/2026 to 13/12/2026.

This plan covers Week 12. The preparatory practical results below were obtained on 04/12/2026; completion has not been recorded for the future dates of 07–13 December.

### Week 12 objectives:

- Learn to inventory resources by account, Region and service before closing a lab environment.
- Distinguish retained data, resources still in use and unnecessary permissions; save configuration before changes.
- Practice removing leftover resources and permissions, then verify through APIs and the AWS Console.
- Reconcile costs, record the scope checked and identify follow-up items. Keep completed weeks and the finished Workshop unchanged.

### Tasks to implement this week:

| Day | Task | Start date | Completion date | Reference |
| --- | --- | --- | --- | --- |
| Monday | Learn account/Region inventory; list resources in the services used and classify what to retain or investigate. | 07/12/2026 | 07/12/2026 (planned) | AWS CLI/SDK and lab-account inventory results |
| Tuesday | Learn dependencies, save configuration and establish the order for removing associations before deleting resources. | 08/12/2026 | 08/12/2026 (planned) | [Manage and delete IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_manage_delete.html), [Delete an S3 bucket](https://docs.aws.amazon.com/AmazonS3/latest/userguide/delete-bucket.html) |
| Wednesday | Remove resources verified as unused; save operation results and confirm absence through read-back checks. | 09/12/2026 | 09/12/2026 (planned) | Inventory evidence, configuration backup and cleanup log |
| Thursday | Learn role permission removal and distinguish it from temporary-session revocation; review retained permissions and reasons. | 10/12/2026 | 10/12/2026 (planned) | [Revoke role sessions](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_revoke-sessions.html), [IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_manage_delete.html) |
| Friday | Compare Bills, usage and invoices; distinguish estimates from final invoices and record follow-up items. | 11/12/2026 | 11/12/2026 (planned) | [Understand AWS bills](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/getting-viewing-bill.html) |
| Saturday | Verify retained IAM roles, deleted resources and access to websites that should remain available. | 12/12/2026 | 12/12/2026 (planned) | API results, IAM Console and HTTP checks |
| Sunday | Summarize resource-lifecycle, access and cost lessons; complete Week 12 and the post-internship follow-up list. | 13/12/2026 | 13/12/2026 (planned) | Week 12 practical results and handover list |

### Week 12 achievements:

This section records preparatory practical results already obtained; it does not certify that the internship week has ended. I focused on the resource lifecycle: read the current state, check dependencies, save configuration, act within the verified scope and read back the result. Completed weeks were not expanded or edited.

#### 1. Inventoried and classified AWS resources

I checked the CLI identity and enabled Regions before listing resources. Paginated APIs were read to the end rather than concluding that an account was empty from the first page.

Across 17 checked Regions, the lists for Lambda, HTTP/REST APIs, DynamoDB, SQS, EC2, EBS, Elastic IPs, NAT Gateways, CloudWatch Logs, existing CloudFormation stacks and SageMaker endpoints contained no resources. Account-wide listings also returned no S3 buckets or CloudFront distributions. These findings cover the checked services, not every AWS service.

Before cleanup, IAM contained six roles and one customer-managed policy: five service-linked roles and a Lambda tutorial role named `http-function-url-tutorial-role-t5lxgxet`. The tutorial role proceeded to dependency review; the service-linked roles were retained.

![Resource inventory before cleanup based on the recorded APIs](/images/week-12-cleanup/inventory.en.png)

*Review table generated from newly read AWS SDK responses. Transcribe could not be read in `ap-northeast-3`; its connection error is retained, and that Region is not marked as verified to contain no jobs.*

![Empty bucket listing in Amazon S3 Console](/images/week-12-cleanup/aws-console-s3-empty.png)

*Direct S3 Console screenshot: General purpose buckets (0), No buckets. It confirms an empty bucket listing when checked; no bucket deletion was performed in this practice run.*

#### 2. Checked dependencies and saved configuration before deletion

Before acting, I read the role's trust policy, attached policies, instance profiles and last-used information. Its trust allowed only the Lambda service; it had no instance profiles, inline policies or permissions boundary. Immediately before deletion, Lambda functions were listed again across 17 Regions and none were found.

The attached logging policy was customer managed even though its name started with `AWSLambdaBasicExecutionRole`. It was attached only to this role, not to users or groups, and was not used as a permissions boundary. The role configuration, trust policy and policy versions were saved before changes.

| Lesson | Application in this exercise |
| --- | --- |
| Dependencies | Check role consumers before removing permissions rather than relying on resource names. |
| AWS managed versus customer managed | Read the ARN, metadata and policy attachments instead of inferring ownership from the name. |
| Configuration backup versus data preservation | Save IAM configuration documents; these are not application-data backups or a guarantee that the former IAM identity can be restored. |
| S3 data deletion | Study data and dependency checks before bucket deletion; this run had no bucket on which to practice deletion. |

![Role and policy dependency checks and saved configuration](/images/week-12-cleanup/dependency-backup.en.png)

*Review table derived from actual dependency checks and saved configuration. Original files remain outside the website's publication directory.*

![Empty Lambda Event Functions listing in us-east-1](/images/week-12-cleanup/aws-console-lambda-empty.png)

*Direct Lambda Console screenshot in us-east-1: Event Functions (0). This image covers the displayed Region only; the 17-Region scope is documented separately by API results.*

References: [Delete IAM roles and instance profiles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_manage_delete.html), [Delete an S3 bucket](https://docs.aws.amazon.com/AmazonS3/latest/userguide/delete-bucket.html).

#### 3. Removed the unused role and policy

Three operations were performed within the reviewed scope: detach the policy, delete the Lambda tutorial role and delete its sole-use policy. Results were saved after each step. Final `GetRole` and `GetPolicy` checks both returned `NoSuchEntity`.

IAM roles decreased from six to five and customer-managed policies from one to zero. This run did not delete application data, buckets or Lambda functions, or change the credentials used for administration.

![Before-and-after comparison for policy detachment and role deletion](/images/week-12-cleanup/cleanup-result.en.png)

*Review table derived from the actual API operation log. The three successful operations and both absence checks are saved separately without overwriting pre-change evidence.*

![IAM Console finds no match for the deleted policy UUID](/images/week-12-cleanup/aws-console-policy-absent.png)

*Direct IAM Console screenshot filtered by the deleted policy’s UUID: 0 matches, No matches. Policies (1644) is the total list including AWS-managed policies; the image does not mean the account has no policies of any type.*

I learned to pair deletion acknowledgments with read-back checks. Detaching a policy, deleting a role and revoking temporary sessions are distinct operations. These results confirm only the recorded operations, not revocation of every account session.

References: [Delete IAM roles using the CLI/API](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_manage_delete.html), [Revoke role sessions](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_revoke-sessions.html).

#### 4. Checked retained permissions and websites

I reopened IAM Console to compare it with the API results. The five remaining roles are service-linked roles for API Gateway, RDS, Resource Explorer, Support and Trusted Advisor. A role's existence alone does not establish that it is redundant; AWS service-linked roles were retained in this exercise.

![Five retained service-linked roles in IAM Console](/images/week-12-cleanup/iam-roles-after.png)

*Direct IAM Console screenshot after cleanup: the Lambda tutorial role no longer appears.*

The checked account listed no IAM users, so there were no user access keys in that listing to deactivate. I do not claim to have rotated or revoked every access key, and the existing administration session was not changed.

The FLASHRUSH website and public report website both returned HTTP 200 when their HTML was fetched after cleanup. This confirms page access, not every application function. The checked account listed no CloudFront distributions, so the account owning FLASHRUSH's serving resources has not been established; those resources are not attributed to this account.

#### 5. Reconciled costs and recorded follow-up items

I reread Billing Console and queried December invoice summaries. Bills remained `Pending`; Charges by service displayed 12 services and total pre-tax service charges of USD 0.00 at the time checked. The invoice API returned no invoice for this period.

![Service charges in AWS Billing Console](/images/week-12-cleanup/bills-services.png)

*Direct screenshot of Charges by service. Twelve refers to services recorded by Billing during the period, not twelve running resources. The displayed amount is not a final invoice.*

Inventory describes resources that currently exist within the checked scope; Billing describes usage and charges for the period. Deletion does not erase usage history, and absence of an invoice does not establish that credits have offset every charge.

Follow-up items include the invoice when the period closes, the unread Transcribe scope in Osaka and ownership of FLASHRUSH's serving resources. Inventory evidence, saved configuration, deletion operations, verification results and Console images were preserved. The final internship reflection will be updated from work actually performed during Week 12.

Reference: [Understand estimated charges and AWS invoices](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/getting-viewing-bill.html).
