---
title: "Blog 1"
weight: 1
chapter: false
draft: false
pre: "<b>3.1. </b>"
aliases: ["/3-blogs/blog-1/"]
---

# Who is accessing AWS? Distinguishing the operator's identity from the application's role

When starting with AWS, I found it easy to confuse the permissions of the person signed in with those of a running application. This article uses a scenario where a person can read an S3 file but Lambda receives `AccessDenied` to explain root users, IAM users and IAM roles. The first questions to answer are **who is sending the request and what that identity is allowed to do**.

## Publication details

| Field | Value |
| --- | --- |
| Title | Who is accessing AWS? Distinguishing the operator's identity from the application's role |
| Published post | [Read the post in AWS Study Group VN](https://www.facebook.com/groups/awsstudygroupfcj/?multi_permalinks=2353694142062211) |
| Topic | AWS IAM, access identities, Lambda execution roles and an approach to AccessDenied errors |

## Context and key concepts

The article is for people beginning to use the AWS Console, CLI and Lambda. It focuses on identifying callers and understanding permissions through explanatory examples rather than reporting a deployed system.

### 1. The root user is the account's original identity

The root user has very broad access within an AWS account. AWS recommends protecting root with MFA, reserving it for tasks requiring root permissions and avoiding it for everyday work. An IAM user with administrator permissions remains an IAM user; it does not become the root user. [1][2]

### 2. An IAM user is an identity created in the account

Policies grant permissions to an IAM user. A user with a Console password can sign in; a user with an access key can call APIs. Every user does not necessarily have both credential types. [2]

AWS recommends that people use temporary credentials through identity federation, such as IAM Identity Center. Adding another person therefore does not always require creating an IAM user with a long-term access key. [3]

### 3. People and services can assume IAM roles

An IAM role has configured permissions but no fixed long-term password or access key like an IAM user. An authorized person or service can assume the role and receive temporary credentials for the role session. [4]

A person may assume a role to manage resources, while Lambda may use an execution role to access AWS services. Thinking of users as exclusively for people and roles as exclusively for applications is therefore incomplete.

### 4. Trust policies and permissions policies answer different questions

| Policy type | Question | Lambda example |
| --- | --- | --- |
| Trust policy | Who can assume the role? | Allows the Lambda service, identified by the service principal `lambda.amazonaws.com`, to assume the execution role. |
| Permissions policy | What actions can the role perform on which resources? | Allows the operations the function needs, such as `s3:GetObject` within the appropriate object scope. |

Permission to assume a role does not grant permission to perform every action. These two aspects need separate review when checking application access. [4][5]

## Example or practice

### Why can the operator read S3 while Lambda cannot?

Suppose the signed-in Console identity can read a file, while the Lambda execution role has not been granted permission to read it. The requests follow two different paths:

| Request sender | Identity used | Target resource |
| --- | --- | --- |
| Operator | The signed-in identity, which may be a user or a role session | An Amazon S3 object |
| Lambda | The execution role configured for the function | The same Amazon S3 object |

When the function is invoked, Lambda automatically assumes its configured execution role. The function does not automatically inherit its creator's permissions. Granting the operator additional permissions therefore does not supply permissions missing from the execution role. [5]

This is the published article's illustrative scenario, not a recorded S3–Lambda test in Blog 1. An actual error still requires reviewing the relevant policies and conditions; a missing `Allow` in the role is not the only possible cause of `AccessDenied`.

### Identify the CLI caller with GetCallerIdentity

The article introduces this command:

```bash
aws sts get-caller-identity
```

The response includes `Account`, `Arn` and `UserId`. The `Arn` field helps distinguish an IAM user from a role session. [6][7]

```text
IAM user:
arn:aws:iam::123456789012:user/student

Role session:
arn:aws:sts::123456789012:assumed-role/LabRole/session-name
```

The account ID and ARNs above are examples. Running the command on a personal computer identifies the credentials used by that CLI session. To identify Lambda's role, inspect the execution role in the function's permissions settings.

### Begin investigating AccessDenied

Before editing a policy, I need to establish:

1. Does the error occur during a person's operation or while the application runs?
2. Which user or role session sends the request?
3. Which action is denied on which resource?
4. Which policies and conditions apply to the request?

This approach helps locate the permissions that need review instead of immediately granting administrator access as a troubleshooting attempt.

## Lessons, limitations and references

Organizing the article helped me distinguish the operator's identity from the identity a running application uses. Sharing an AWS account does not mean two requests are evaluated using the same permissions. When inspecting a role, I also need to separate the conditions for assuming it from its permissions to act on resources.

The article summarizes AWS Documentation for community learning. Its scenario and ARNs explain concepts; they do not claim that commands were run against a real account or that a particular deployment error was resolved.

## Author and source attribution

| Field | Value |
| --- | --- |
| Post author | Trần Phúc Nguyên |
| Original post | [Post in AWS Study Group VN](https://www.facebook.com/groups/awsstudygroupfcj/?multi_permalinks=2353694142062211) |
| Knowledge sources | The seven AWS documents listed below. |
| My synthesis | Compare identities; explain the two S3 access paths; distinguish policy types; introduce caller identification and questions for investigating AccessDenied. |
| Authoring assistance | AI assistance was used for writing and generating the illustration. |

## Illustrations

![Diagram distinguishing operator and Lambda access to Amazon S3](/images/3-BlogsPosted/blog1-aws-identities.png)

*Concept illustration prepared for the article. The upper path shows the operator using the signed-in identity to access S3; the lower path shows Lambda using its execution role. The original illustration has Vietnamese labels and was generated with AI; it is not an AWS Console screenshot.*

![Blog 1 by Tran Phuc Nguyen displayed in AWS Study Group VN](/images/3-BlogsPosted/blog1-published-facebook.png)

*Screenshot of the published post in AWS Study Group VN, showing the author, title and opening text.*

## References

1. [AWS account root user](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html) — the root identity and usage recommendations.
2. [IAM users](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_users.html) — IAM users, credentials and the distinction from root.
3. [Security best practices in IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) — temporary credentials, federation and least privilege.
4. [IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html) — assuming roles, temporary credentials and role policies.
5. [Lambda execution role](https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html) — the role Lambda uses to access AWS services.
6. [GetCallerIdentity](https://docs.aws.amazon.com/STS/latest/APIReference/API_GetCallerIdentity.html) — information about the API caller's identity.
7. [IAM identifiers](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html) — ARN formats for IAM users and role sessions.
