---
title: "Week 7 Worklog"
date: 2026-11-02
weight: 7
chapter: false
pre: " <b> 1.7. </b> "
aliases: ["/1-worklog/week-07/"]
---

Period: 02/11/2026 to 08/11/2026.

### Week 7 objectives:

- Understand permissions scoped by action and resource, and distinguish allowed, implicit deny and explicit deny decisions.
- Read environment configuration separately from request handling. Use JSON logs and request IDs to investigate an API failure.
- Practice input and access checks, recovery and cleanup before starting the existing flash-sale project in Week 8.

### Tasks to implement this week:

| Day | Task | Start date | Completion date | Reference |
| --- | --- | --- | --- | --- |
| Monday | Check CLI identity and distinguish caller credentials from application permissions. | 02/11/2026 | 02/11/2026 | [IAM evaluation](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html) |
| Tuesday | Write a sample policy restricted to an S3 prefix; use the simulator to test reads, writes, deletes and out-of-scope access. | 03/11/2026 | 03/11/2026 | [Policy Simulator](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html) |
| Wednesday | Visit the office, read environment configuration and check missing-token and incorrect-environment cases. | 04/11/2026 | 04/11/2026 | [Environment variables](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html) |
| Thursday | Run a local API; check valid requests, authorization and malformed JSON; record request IDs. | 05/11/2026 | 05/11/2026 | [JSON logs](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-logformat.html) |
| Friday | Inject a local storage fault; match HTTP 503 to logs and compare health with readiness. | 06/11/2026 | 06/11/2026 | [Log correlation](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-loggroups.html) |
| Saturday and Sunday | Recover storage, summarize errors, stop the server and check cleanup; review project prerequisites. | 07/11/2026 | 07/11/2026 | [Simulator limitations](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html) |

The weekend covers 07–08 November.

### Week 7 achievements:

I focus on access permissions and diagnosing failures. Six IAM Simulator cases and twenty local checks connect policies, configuration, request IDs and recovery.

<!-- aws-real-images:start -->
#### AWS Console practice: Inspect execution role and CloudWatch Logs

Created a separate Lambda API execution role with the PracticeOnly inline policy scoped to lab resource ARNs. After the worker processed the order, opened its CloudWatch log stream to inspect the order ID and request ID. The log records order-40260ff5 as CONFIRMED. This distinguishes execution permissions from operational evidence.

![The Lambda API execution role has the PracticeOnly inline policy.](/images/aws-real-practice-2026-11-29/week07-iam-role-policy.png)

The Lambda API execution role has the PracticeOnly inline policy.

![CloudWatch records the worker confirming order-40260ff5.](/images/aws-real-practice-2026-11-29/week07-cloudwatch-worker-log.png)

CloudWatch records the worker confirming order-40260ff5.

Temporary lab resources were removed after capturing results and screenshots.
<!-- aws-real-images:end -->

#### 1. Confirm the AWS account

STS confirmed account 444301506879 using profile nguyen-report and a root identity. The script checks the account before simulation and stops on a mismatch. It does not use flashrush-iam from the other account.

Root manages the account. An IAM user is an identity with assigned permissions; an IAM role can be assumed by an eligible identity or service to obtain temporary credentials. A CLI profile selects configuration and credentials; it is not an IAM role. No user or role was created, and no example policy was attached to root.

This exercise did not create an IAM user or role. The policy below is only input to the simulator; it is not attached to root and does not remove root's S3 delete permissions.

#### 2. Test permissions scoped to a prefix

The independent example policy allows s3:GetObject and s3:PutObject under practice/ in amzn-s3-demo-week7, and denies s3:DeleteObject in that prefix. These bucket/object ARNs are simulator inputs only; no bucket or object was created.

| Simulation | AWS decision |
| --- | --- |
| Read within practice/ | allowed |
| Write within practice/ | allowed |
| Delete within practice/ | explicitDeny |
| Read outside the prefix, under private/ | implicitDeny |
| Read from another bucket | implicitDeny |
| ListBucket without a grant | implicitDeny |

Within the supplied example, an absent matching Allow produces implicit deny; a matching Deny produces explicit deny. GetObject does not grant ListBucket: they are separate actions with different resource types. [S3 authorization reference](https://docs.aws.amazon.com/service-authorization/latest/reference/list_s3.html).

The simulator evaluates the supplied policy without issuing S3 data requests. Applying it to a real role also requires reviewing relevant policies and context. [AWS simulator guidance](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html).

![Separate AWS policy simulation and local operations exercise](/images/week-07-concepts/operations.en.svg)

Week 7 exercises: AWS policy simulation and local API operations.

#### 3. Validate configuration and API responses

The HTTP server binds only to 127.0.0.1 and stores notes in memory. It reads WEEK7_ENV and WEEK7_TOKEN from its process environment. The exercise accepts local/test environments and a token of at least 24 characters. Missing token and unsupported production environment are rejected. Temporary process variables are restored; Windows settings remain unchanged.

A random ephemeral Bearer token demonstrates application access checks; it is not IAM or Cognito authentication, or production-ready login. The token is not persisted. Non-sensitive configuration can be separated from code; real secrets need appropriate management before cloud deployment.

| Request | Observed response |
| --- | --- |
| GET /health | 200, process is running |
| GET /api/notes without a token | 401 |
| POST with malformed JSON | 400 |
| Valid POST followed by GET | 201 then 200, stored note matched |
| Unknown route | 404 |
| GET /api/notes during a controlled storage fault | 503 |
| GET /ready during the fault | 503 |
| GET /health during the fault | 200 |
| GET /ready after recovery | 200 |

These are application-defined responses. The exercise uses an in-memory list for fault injection, not DynamoDB Local or an AWS table.

#### 4. Investigate a controlled failure through logs

Each response has a unique server-generated X-Request-Id matched to a JSON log entry. Logs contain UTC time, environment, method, route, status, level, code and durationMs. All ten responses matched ten distinct log entries.

The deliberately unavailable storage caused HTTP 503 and code STORAGE_UNAVAILABLE. Filtering that code found two events: an API call and a readiness check. Restoring storage returned readiness to 200. Liveness indicates a responding process; readiness additionally considers the dependency needed to serve traffic.

Two of ten requests returned 503 because of controlled fault injection. The 2/10 figure describes only this small run, not production reliability. Concurrent load and performance have not been measured; durationMs is used only to observe the local exercise. Logs exclude the token, authorization header, sample note body and sample query value. Only selected fields are recorded.

The request-ID approach follows [AWS logging guidance](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-loggroups.html). These logs are local files; no CloudWatch ingestion, alarm or dashboard was configured.

#### 5. Clean up and prepare

The HTTP server stopped, its thread exited, the port closed and in-memory notes were cleared. The AWS portion used STS and SimulateCustomPolicy without creating new cloud resources.

Week 8 will introduce the project idea, how to run it and the main flows to test. Execution-role scope, user authentication, log retention and actionable alarms are the next areas to address.
