---
title: "Week 1 Worklog"
date: 2026-09-21
weight: 1
chapter: false
pre: " <b> 1.1. </b> "
aliases: ["/1-worklog/week-01/"]
---

Period: 21/09/2026 to 27/09/2026.

### Week 1 objectives:

- Learn about First Cloud AI Journey and the internship report format.
- Explore AWS fundamentals, Management Console and account security.
- Prepare learning tools before gradually bringing the flash-sale project to AWS.

### Tasks to implement this week:

Completion dates are filled in after confirming the work has been carried out.

| Day | Task | Start date | Completion date | Reference |
| --- | --- | --- | --- | --- |
| Monday | Review FCAJ and reporting requirements. Set personal learning goals and create a notes/evidence folder. | 21/09/2026 | 21/09/2026 | [FCAJ](https://hcm-rules.awsfcaj.com/), [Report template](https://github.com/thienluhoan/fcj-workshop-template) |
| Tuesday | Visit the office and learn Cloud Computing and AWS service groups: Compute, Storage, Networking, Database. Distinguish Regions and Availability Zones. | 22/09/2026 | 22/09/2026 | [AWS overview](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/introduction.html), [Regions/AZs](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html) |
| Wednesday | Explore Console service search and Region selection. View Free Tier and Billing information. | 23/09/2026 | 23/09/2026 | [Console](https://docs.aws.amazon.com/awsconsolehelpdocs/latest/gsg/getting-started.html), [Free Tier](https://aws.amazon.com/free/) |
| Thursday | Distinguish root users, IAM users and roles. Check root MFA and learn least privilege. | 24/09/2026 | 24/09/2026 | [IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html), [Root security](https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html) |
| Friday | Check Git and AWS CLI. Verify CLI version, then set and read local Region/output settings. | 25/09/2026 | 25/09/2026 | [CLI install](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html), [CLI config](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html) |
| Saturday and Sunday | Attend Buildrathon Kickoff: Code the Future with CMC Global and review the concepts learned. Compile notes, save evidence and update the Week 1 worklog. | 26/09/2026 | 26/09/2026 | Learning notes |

### Week 1 achievements:

I focus first on AWS foundations and preparing a learning environment. Notes and Console, MFA, Git and CLI checks help me distinguish concepts from account-management operations.

<!-- aws-real-images:start -->
#### Inspect MFA in IAM

Opened Security credentials to inspect the account. IAM showed one Virtual MFA device named Authapp. This was an inspection of the existing device.

![IAM shows one MFA device for account 444301506879.](/images/aws-real-practice-2026-11-29/week01-root-mfa.png)

IAM shows one MFA device for account 444301506879.

Temporary lab resources were removed after capturing results and screenshots.
<!-- aws-real-images:end -->

#### 1. Notes and report preparation

A daily study guide and locations for notes, images and command output are available. The worklog retains the template's objectives, tasks and results. Each entry states the work, observed result and supporting evidence.

#### 2. AWS foundations

AWS provides on-demand cloud technology resources. The introductory notes distinguish four service groups:

| Group | Basic purpose |
| --- | --- |
| Compute | Computing resources to run applications. |
| Storage | Store files and data. |
| Networking | Connect systems and control network traffic. |
| Database | Store and query application data. |

A Region is an AWS geographic area. Each Region contains multiple isolated Availability Zones. Region and AZ refer to different levels of location.

![Concept illustration of isolated Availability Zones within a Region](/images/week-01-concepts/region-az.en.svg)

The diagram helps distinguish a Region from the AZs within it.

Sources: [AWS overview](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/introduction.html), [Regions/AZs](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html).

#### 3. Console and cost information

Opened IAM Dashboard and EC2 Console. IAM displayed Global; EC2 displayed Asia Pacific (Singapore), ap-southeast-1. Check the selected Region when viewing regional resources.

The Free Tier screen showed five offers in use and none at or above the displayed limits. Free Tier limits, credits and the total invoice are different information; the Free Tier screen alone does not establish zero account charges.

![Console Region image](/images/week-01-checks/2026-11-27/console-region.png)

#### 4. Identities and account security

IAM Dashboard showed existing root MFA and no active root access keys. MFA was already enabled; this session inspected its status.

Root is the account owner identity with broad authority. An IAM user is an account identity granted permissions. A role has permissions and can be assumed by a user or service, providing temporary session credentials. Least privilege means granting only what the task needs.

![Comparison of root, IAM users and IAM roles](/images/week-01-concepts/iam-identities.en.svg)

The diagram summarizes the differences between the three types of identity.

Sources: [IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html), [Roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html).

![MFA image](/images/week-01-checks/2026-11-27/root-mfa.png)

![root-key image](/images/week-01-checks/2026-11-27/root-access-keys.png)

#### 5. Git and AWS CLI checks

Four local tool/configuration checks were run:

| Item | Result |
| --- | --- |
| Git version | 2.45.1.windows.1 |
| AWS CLI version | 2.42.4 |
| fcaj-week1 profile Region | ap-southeast-1 |
| Output format | json |

Git tracks source-code changes; AWS CLI works with AWS through commands. A profile groups environment settings. Setting Region/output does not establish sign-in.

All four commands succeeded. The aws command was not on PATH, so the workspace executable's full path was used. Sign-in and account API calls were not checked.
