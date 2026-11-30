---
title: "Week 8 Worklog"
date: 2026-11-09
weight: 8
chapter: false
pre: " <b> 1.8. </b> "
aliases: ["/1-worklog/week-08/"]
---

Period: 09/11/2026 to 15/11/2026.

### Week 8 objectives:

- Continue learning AWS through assigned FLASHRUSH tasks. Understand how the web interface communicates with the API and backend.
- Study Lambda handlers, events, responses and execution roles, plus API Gateway routing and CORS.
- Revisit S3 for frontend build and static assets. Break down the assigned Lambda, API Gateway and S3 work and identify integration points.

### Tasks to implement this week:

| Day | Task | Start date | Completion date | Reference |
| --- | --- | --- | --- | --- |
| Monday | Read the FLASHRUSH overview and frontend/backend structure; revisit the web-to-API flow and assigned responsibilities. | 09/11/2026 | 09/11/2026 | Project README, [HTTP API](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api.html) |
| Tuesday | Visit the office and study Lambda handlers, events and responses; compare app.api, app.worker and request parsing in the backend. | 10/11/2026 | 10/11/2026 | backend/app.py, [Python handlers](https://docs.aws.amazon.com/lambda/latest/dg/python-handler.html) |
| Wednesday | Revisit methods, routes, response codes and CORS; locate HTTP API and Lambda integration settings. | 11/11/2026 | 11/11/2026 | Project template, [HTTP API CORS](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html) |
| Thursday | Revisit S3 objects, keys and access; distinguish frontend source from build assets. | 12/11/2026 | 12/11/2026 | frontend/package.json, [S3 basics](https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html) |
| Friday | Study configuration and execution roles; identify frontend/API/Lambda integration points. | 13/11/2026 | 13/11/2026 | [Environment variables](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html), backend documentation |
| Saturday and Sunday | Consolidate learning, break down project tasks and record open questions and integration checks. | 14/11/2026 | 14/11/2026 | Study notes and project documentation |

The weekend covers 14 and 15 November.

### Week 8 achievements:

I connect AWS learning with the assigned FLASHRUSH Lambda, API Gateway and S3 scope. Source structure helps identify request handling, API configuration and frontend assets.

<!-- aws-real-images:start -->
#### AWS Console practice: Create an HTTP API with Lambda integration

Created a separate HTTP API with GET /product, POST /order and GET /order/{id}, Lambda integration and AWS_IAM authorization. Signed requests returned 200 for product reads and 202 for order submission, storing PENDING before queue processing. This supports the assigned Lambda/API Gateway learning scope; it does not deploy the FLASHRUSH source.

![GET /product has IAM authorization and an attached integration.](/images/aws-real-practice-2026-11-29/week08-api-gateway-route.png)

GET /product has IAM authorization and an attached integration.

Temporary lab resources were removed after capturing results and screenshots.
<!-- aws-real-images:end -->

#### 1. Understand the application flow and assigned scope

FLASHRUSH is an AWS flash-sale simulation. Users browse products, submit purchase requests and track order status. Its design addresses concurrent requests, duplicate processing and overselling.

The source includes a React/TypeScript/Vite frontend and Python Lambda backend. Reviewing the repository identified the backend, infrastructure configuration and frontend directories relevant to the assigned work.

| Area | Assigned responsibility |
| --- | --- |
| Lambda | Assigned backend functionality and coordination of input/output contracts. |
| API Gateway | Routes, methods, Lambda integration and frontend CORS settings. |
| S3 | Frontend build, static assets and appropriate access configuration. |

#### 2. Learn Lambda through backend structure

A handler processes an invocation event; context provides execution information. For HTTP API requests, the backend reads the method, path, headers and body before choosing its processing logic.

The template declares app.api and app.worker. The API receives web requests, while the worker supports asynchronous processing in the project design. Not every Lambda is invoked directly by a browser.

| Learning topic | Source connection |
| --- | --- |
| Input event | Read requestContext.http.method and rawPath. |
| Response | Review statusCode, headers and body construction. |
| Validation | Locate required-field checks before business processing. |
| Configuration | Separate resource names and environment settings from request handling. |

Configuration and permissions serve different purposes. Knowing a bucket or table name does not grant access; the execution role determines permitted operations. This connects the project with Week 7 IAM learning.

Learning sources: [Python handlers](https://docs.aws.amazon.com/lambda/latest/dg/python-handler.html), [environment variables](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html).

#### 3. Learn API Gateway and request/response flow

API Gateway receives and routes HTTP requests to configured processing. Routes combine method and path, such as GET for reading products or POST for submitting a purchase request. Lambda handles application logic.

Located HTTP API, route, integration and CorsConfiguration declarations in the template. Frontend integration requires agreement on endpoints, request data, response codes and error display.

![Illustrative browser to API Gateway to Lambda flow](/images/week-08-concepts/request-flow.en.svg)

Educational diagram showing component roles in an HTTP request.

| Situation | Interpretation |
| --- | --- |
| 2xx | Interpret the specific code: 202 means accepted for processing, not a confirmed purchase. |
| 4xx | Inspect the request, data, route and access requirements according to the code. |
| 5xx | Investigate service, integration or backend-processing failures. |
| Browser CORS error | Review allowed origins, methods and headers; inspect backend errors as needed. |

CORS controls browser cross-origin requests and does not replace user authentication or authorization. Diagnose the response rather than simply allowing every origin.

Sources: [HTTP API](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api.html), [HTTP API CORS](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html).

#### 4. Revisit S3 and prepare static assets

S3 stores objects in buckets, identified by keys. Frontend source differs from generated build assets: React/TypeScript files support development, while build output is prepared for web delivery.

Reviewed the frontend build script and template bucket declaration to identify HTML, JavaScript, CSS and related assets needed for the S3 assignment. This is source review and task preparation, not a recorded upload for the scheduled week.

| Topic | Purpose |
| --- | --- |
| Object keys and paths | Avoid incorrect script, stylesheet and image references. |
| Content-Type | Help browsers interpret content correctly. |
| Access permissions | Distinguish storage access from the chosen web-delivery approach. |
| Cache and updates | Avoid serving outdated frontend assets after changes. |

S3 stores files; changing order data belongs to API/backend storage workflows. Asset organization and access must align with the project's web-delivery configuration.

Sources: [S3 basics](https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html), [object metadata](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingMetadata.html).

#### 5. Apply learning to assigned project work

The source review produces smaller tasks that combine implementation with further study:

| Area | Next project task | Knowledge to apply |
| --- | --- | --- |
| Lambda | Select assigned functionality and trace request/response handling. | Handlers, JSON, validation, configuration and execution roles. |
| API Gateway | Align routes with frontend calls and review methods and integration. | HTTP, response codes, CORS and Lambda invocation permissions. |
| S3 | Prepare build assets and check file paths. | Object keys, metadata, access and cache. |

The worklog keeps the project description and responsibilities at overview level. Architecture, configuration, deployment and detailed testing belong in the [Technical Workshop]({{< relref "/5-Workshop/" >}}).
