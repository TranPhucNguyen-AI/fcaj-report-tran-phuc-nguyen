---
title: "Blog posts"
weight: 3
chapter: false
draft: false
pre: "<b>3. </b>"
aliases: ["/3-blogs/"]
---

This section introduces my published AWS Study Group VN article and learning syntheses from reference material. Each article presents its topic, key concepts, illustrations and sources. Blog 1 is my published post; Blogs 2 and 3 summarize community and AWS references with explicit attribution.

| Post | Topic | Publication or source URL | Source date | Status |
|---|---|---|---|---|
| 1 | Distinguishing the operator's identity from the application's role on AWS | [Facebook post](https://www.facebook.com/groups/awsstudygroupfcj/?multi_permalinks=2353694142062211) | 29/11/2026 | Published |
| 2 | Application authentication and authorization with Amazon Cognito | [Reference by Hoàng Hải Phạm](https://www.facebook.com/photo/?fbid=2238787560388999&set=gm.2324981181600174&idorvanity=660548818043427) | 02/11/2026 | Synthesized; no separate publication URL |
| 3 | Comparing Amazon RDS and Amazon DynamoDB | [Reference by Hậu Trần](https://www.facebook.com/groups/awsstudygroupfcj/permalink/2318740182224274/) | 28/10/2026 | Synthesized; no separate publication URL |

<!-- template-framework:start -->
### [Blog 1 — Who is accessing AWS?](3.1-blog1/)

This article distinguishes root users, IAM users and IAM roles through the operator and Lambda paths to S3. It explains trust policies, permissions policies, CLI caller identification and an approach to investigating AccessDenied.

### [Blog 2 — Authentication and authorization with Amazon Cognito](3.2-blog2/)

This article distinguishes user pools, identity pools, tokens and AWS credentials, then explains API calls and direct S3 access. The synthesis cites its sources, checks AWS documentation and identifies the reference article's author.

### [Blog 3 — Amazon RDS and Amazon DynamoDB](3.3-blog3/)

This synthesis compares relational and key-value/document models, queries, operations and costs. Library-loan and session-status examples explain reasoning from data-access needs, supported by a diagram and AWS references.
<!-- template-framework:end -->
