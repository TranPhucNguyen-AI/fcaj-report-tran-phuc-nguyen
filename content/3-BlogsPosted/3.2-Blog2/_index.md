---
title: "Blog 2"
weight: 2
chapter: false
draft: false
pre: "<b>3.2. </b>"
aliases: ["/3-blogs/blog-2/"]
---

# Application authentication and authorization on AWS with Amazon Cognito

After studying AWS access identities in Blog 1, I continued with the identities of application users. Two questions need separate answers: has the user signed in, and which actions may that user perform afterward?

Starting from a community article in AWS Study Group VN, I organized the responsibilities of Amazon Cognito and checked the access flows against AWS Documentation. [1][2]

## Publication details

| Field | Value |
| --- | --- |
| Title | Application authentication and authorization on AWS with Amazon Cognito |
| Source publication | AWS Study Group VN on Facebook |
| Reference article | [Open the source article and image on Facebook](https://www.facebook.com/photo/?fbid=2238787560388999&set=gm.2324981181600174&idorvanity=660548818043427) |
| Topic | Amazon Cognito, sign-in tokens, API protection and S3 access. |

## Context and key concepts

### 1. Choose a user pool or identity pool from the requirements

Cognito manages identities for web and mobile applications. User pools and identity pools can operate separately or together; applications do not always require both. [2]

| Requirement | Suitable component |
| --- | --- |
| Sign-up, sign-in and application tokens | User pool |
| Temporary AWS credentials for direct client access to AWS services | Identity pool |
| Sign-in followed by direct S3 access under IAM permissions | A user pool and identity pool can be combined |

A user pool is a user directory and OIDC identity provider. It supports direct or federated sign-in, with capabilities such as MFA and application integration. These are application users, rather than IAM users for administering the AWS Console. [3]

An identity pool provides temporary AWS credentials with permissions constrained by IAM roles and policies. It suits clients that need to make signed AWS requests; it does not replace user pool sign-in. [4]

### 2. Distinguish tokens from AWS credentials

| Type | Purpose |
| --- | --- |
| ID token | Contains user identity claims such as name or email. |
| Access token | Carries authorization information, such as scopes, for appropriately configured APIs. |
| Refresh token | Obtains new ID/access tokens through a supported refresh mechanism. |
| Temporary AWS credentials | An access key ID, secret access key and session token used to sign AWS requests. |

ID and access tokens are JWTs; a refresh token is not a JWT for the application to decode and validate in the same way. Tokens need protection in transit and storage. [5] Identity pool credentials serve a different access flow from sending a Bearer token to an API. [4]

### 3. Choose the authorizer for the API Gateway type

| API type | Integration |
| --- | --- |
| HTTP API | A JWT authorizer checks the token, issuer, audience, validity and scopes where required by the route. [6] |
| REST API | A Cognito user pools authorizer; ID/access token usage depends on the method's identity or OAuth scope requirements. [7] |

An HTTP API JWT authorizer does not automatically enforce every business rule from custom claims. I still need to define backend checks for access to individual records. A valid token alone does not establish permission to access another user's data.

## Example or practice

### Flow 1: Sign in and call the application's API

Consider a personal notes application with a user pool and an HTTP API:

1. The user signs in through the user pool and the application receives tokens.
2. The client sends an access token in `Authorization: Bearer ...`.
3. The JWT authorizer validates the token against the route configuration.
4. An accepted request reaches Lambda; the backend checks access to the requested note before reading data.

If the client only calls the backend with tokens, this flow does not require an identity pool. [2][6]

### Flow 2: Upload a file directly from the client to S3

For direct AWS access, a user pool can be configured as an identity provider for an identity pool. The client exchanges its token for temporary credentials and signs requests to S3. IAM roles and policies restrict the allowed actions and resources. [8]

This separates two responsibilities: tokens represent the application's signed-in session; temporary credentials allow AWS requests under granted permissions. This is an explanatory model, not a recorded Cognito deployment in my account.

## Lessons, limitations and references

My main takeaway is to draw the access flow before selecting services. For an application API, I examine token verification and backend authorization. For direct S3 access, I also examine identity pools and IAM permissions. These responsibilities are not interchangeable.

The synthesis does not retain absolute security or authorizer latency claims. It also does not treat the source's 50,000-MAU allowance as a universal condition. AWS pricing distinguishes feature plans, sign-in types and eligibility; SMS/email and related services require separate consideration. [9]

This page records reading and organizing knowledge. No actual user pool configuration, sign-in, API test or S3 upload result is presented as a deployment achievement.

## Author and source attribution

| Field | Value |
| --- | --- |
| Community reference | Hoàng Hải Phạm's article at the Facebook URL supplied by the user. |
| Report compiler | Trần Phúc Nguyên |
| My synthesis | Pool selection, tokens versus credentials, two authorizer types and two access flows. |
| Technical verification | AWS Documentation and official pricing, listed below. |
| Scope | A reference-based learning article; the source post is not represented as my own publication. |

## Illustrations

![Two Cognito access flows: API calls with tokens and S3 requests with temporary credentials](/images/3-BlogsPosted/blog2-cognito-flow.en.svg)

*Diagram prepared for the report using AWS documentation [2][6][8]. The branches show alternative access paths; an identity pool is needed when choosing to provide credentials to the client. This is not evidence of deployed infrastructure.*

## References

1. [Hoàng Hải Phạm — source article and image in AWS Study Group VN](https://www.facebook.com/photo/?fbid=2238787560388999&set=gm.2324981181600174&idorvanity=660548818043427).
2. [What is Amazon Cognito?](https://docs.aws.amazon.com/cognito/latest/developerguide/what-is-amazon-cognito.html) — choosing and combining Cognito components.
3. [Amazon Cognito user pools](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools.html) — sign-in and user directories.
4. [Amazon Cognito identity pools](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-identity.html) — temporary AWS credentials and IAM permissions.
5. [Understanding user pool JSON web tokens](https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-tokens-with-identity-providers.html) — token responsibilities and protection.
6. [JWT authorizers for HTTP APIs](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-jwt-authorizer.html) — token and scope validation.
7. [Cognito authorizers for REST APIs](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-integrate-with-cognito.html) — integration by API and token type.
8. [Accessing AWS services using an identity pool after sign-in](https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-integrating-user-pools-with-identity-pools.html) — sign-in and AWS service access.
9. [Amazon Cognito pricing](https://aws.amazon.com/cognito/pricing/) — pricing conditions and allowances by use case.
