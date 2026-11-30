---
title: "Week 6 Worklog"
date: 2026-10-26
weight: 6
chapter: false
pre: " <b> 1.6. </b> "
aliases: ["/1-worklog/week-06/"]
---

Period: 26/10/2026 to 01/11/2026.

### Week 6 objectives:

- Understand how a website sends HTTP requests and receives JSON data.
- Identify the responsibilities of API Gateway, Lambda and DynamoDB: request routing, application logic and storage.
- Build a small local notes API, check create/read/update/delete operations and retain evidence. This prepares basic knowledge for the project starting in Week 8.

### Tasks to implement this week:

| Day | Task | Start date | Completion date | Reference |
| --- | --- | --- | --- | --- |
| Monday | Study HTTP methods, routes, JSON and response codes; outline the website-to-API flow. | 26/10/2026 | 26/10/2026 | [HTTP API](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api.html) |
| Tuesday | Read the Lambda proxy event/response format; write a local request handler. | 27/10/2026 | 27/10/2026 | [Lambda proxy](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-lambda.html) |
| Wednesday | Visit the office and create a DynamoDB Local table; distinguish tables, items, attributes and partition keys. | 28/10/2026 | 28/10/2026 | [DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html) |
| Thursday | Connect the API to the SDK; create, read, update and delete notes and verify stored data. | 29/10/2026 | 29/10/2026 | [Boto3](https://boto3.amazonaws.com/v1/documentation/api/latest/guide/dynamodb.html) |
| Friday | Check malformed JSON, invalid fields, duplicate keys and missing items; save logs. | 30/10/2026 | 30/10/2026 | [Boto3](https://boto3.amazonaws.com/v1/documentation/api/latest/guide/dynamodb.html) |
| Saturday and Sunday | Try the browser form, save evidence, delete the local table and stop processes; review through 1 November. | 31/10/2026 | 31/10/2026 | [DynamoDB Local](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamoDBLocal.DownloadingAndRunning.html) |

The weekend covers 31 October and 1 November.

### Week 6 achievements:

I move from static files to reading and saving data through an API. The DynamoDB Local notes exercise has sixteen passing HTTP checks that connect CRUD operations with stored data.

<!-- aws-real-images:start -->
#### AWS Console practice: Invoke Lambda and inspect AWS data

Deployed a small Python Lambda with an execution role scoped to the lab table and queue. Clicking Test in Lambda Console returned succeeded and statusCode 200, with product-001 and stock 9 in the body. The handler defaults to reading the product when the test event has no path. Signed HTTP API requests were verified separately in the result record; this Test screenshot is a direct invocation.

![Lambda Test succeeds with statusCode 200 and product data.](/images/aws-real-practice-2026-11-29/week06-lambda-test-success.png)

Lambda Test succeeds with statusCode 200 and product data.

Temporary lab resources were removed after capturing results and screenshots.
<!-- aws-real-images:end -->

#### 1. Website-to-API flow

A request contains a method, path and optional data. The API returns an HTTP status and JSON for the interface. GET reads, POST creates, PATCH partially updates and DELETE removes an item.

In the AWS model being studied, API Gateway receives/routes requests, Lambda runs application logic and DynamoDB stores data. An S3-hosted website distributes files; saving changing notes requires an API and data store.

![API Gateway, Lambda and DynamoDB responsibilities](/images/week-06-concepts/aws-api.en.svg)

This is a study diagram, not deployed architecture. Sources: [HTTP API](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api.html), [Lambda proxy](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-lambda.html).

#### 2. Handler and local table

Wrote an HTTP adapter producing a subset of an HTTP API v2 event: version, rawPath, requestContext.http.method, body and isBase64Encoded. The handler returns statusCode, headers and a JSON-string body. This is local Python execution; real Lambda runtime and API Gateway integration have not been tested.

DynamoDB Local 3.3.1 runs on Java 17. The archive SHA-256 matched the published checksum before extraction. Boto3 connects to a 127.0.0.1 endpoint with explicit dummy credentials scoped to the exercise; AWS credentials/profiles were not changed or used.

The table has a String partition key noteId. Each item contains noteId, a String title and a Boolean done. The initial sample is note-001, AWS API practice, done=false. The partition key identifies the item to read or update; no sort key or secondary index is used here.

![Executed local CRUD flow](/images/week-06-concepts/local-crud.en.svg)

Sources: [local setup](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamoDBLocal.DownloadingAndRunning.html), [tables/items/keys](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html).

#### 3. Create, read, update and delete

| Operation | Request | Observed result |
| --- | --- | --- |
| Create | POST /api/notes | 201; note-001 stored with done=false. |
| Read by key | GET /api/notes/note-001 | 200; matches the stored item. |
| Update status | PATCH /api/notes/note-001 | 200; done=true and title unchanged. |
| List | GET /api/notes | 200; one item with the updated status. |
| Delete | DELETE /api/notes/note-001 | 204; empty response and empty table contents. |
| Read after deletion | GET /api/notes/note-001 | 404; item no longer exists. |

Compared stored data directly after creation, update and deletion. Single-item reads use GetItem by key. Listing uses Scan with a paginator to retain all result pages. A full-table Scan suits this tiny exercise; Query requires a partition-key condition and supports access-pattern-based designs for larger applications.

Source: [Boto3 DynamoDB](https://boto3.amazonaws.com/v1/documentation/api/latest/guide/dynamodb.html).

#### 4. Errors and browser interaction

Malformed JSON, a blank title or a string instead of a Boolean done return 400. A duplicate noteId returns 409 through a conditional write without overwriting the existing item. Updating/deleting a missing key returns 404. An unsupported method returns 405. These are application-defined responses, not universal default AWS API errors.

The initial run timed out while Java was starting. Added a bounded startup wait for connection timeouts, then reran the complete suite: 16/16 passed. The endpoint remained local.

In the browser, created “Phan biet GET, POST, PATCH va DELETE”, marked it complete and read the list again. Recorded POST 201, PATCH 200 and GET 200, with done=true in the returned data.

![Browser connected to the local API and DynamoDB Local](/images/week-06-practice/api-demo.png)

Screenshot of the interface after interacting with the local API.

#### 5. Cleanup and next questions

Deleted the local table, stopped the HTTP server and Java process and verified both ports closed after the automated and browser runs. DynamoDB Local used in-memory mode with telemetry disabled. No AWS resources were created.

Further study: how a Lambda execution role grants access to one table, API protection and useful service-error responses. IAM integration, CloudWatch, concurrency and deployed API costs remain unverified.
