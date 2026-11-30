---
title: "5.3.4 AWS Lambda"
weight: 4
draft: false
---

## Create API and Worker from the same source

Prerequisites: five tables, SQS/DLQ, Cognito and complete execution roles. Use the SHA in 5.2 for frontend and backend.

1. Lambda → Create function → Author from scratch → `flashrush-manual-api`; Python 3.12, ARM64, API role. Create all five modules at Code root as below; Deploy.
2. Runtime settings → Handler `app.api` → Save; General configuration → 256 MB, timeout 15 seconds, no VPC.
3. Environment variables → Edit → enter all settings below, including Cognito and monitoring; Save and verify. Ignore older three/four-variable screenshots.
4. Create `flashrush-manual-worker` with the same modules/shared settings, handler `app.worker`, Worker role, Python 3.12/ARM64, 256 MB/15 seconds.
5. Worker → Add trigger → main SQS queue ARN; batch size 1, window 0, maximum concurrency 5 if quota permits; enable ReportBatchItemFailures. Wait for Enabled; do not create duplicate mappings.
6. API → Test → use the HTTP API 2.0 event below; require statusCode=200 and items JSON, not merely Lambda succeeded. This does not test Gateway/CORS.

```json
{"version":"2.0","rawPath":"/products","requestContext":{"http":{"method":"GET"}},"headers":{},"body":"","isBase64Encoded":false}
```


Both API and Worker packages must include app.py, business.py, customer.py, monitoring.py and vouchers.py at package root from one reviewed revision. Handlers remain app.api/app.worker. Configure both functions from the manual inventory:

```dotenv
PRODUCTS_TABLE=flashrush-manual-products
ORDERS_TABLE=flashrush-manual-orders
CAMPAIGNS_TABLE=flashrush-manual-campaigns
CUSTOMERS_TABLE=flashrush-manual-customers
BUSINESS_TABLE=flashrush-manual-business
QUEUE_URL=YOUR_MANUAL_MAIN_QUEUE_URL
USER_POOL_ID=YOUR_MANUAL_POOL_ID
USER_POOL_CLIENT_ID=YOUR_MANUAL_PUBLIC_CLIENT_ID
CUSTOMER_CLIENT_ID=YOUR_MANUAL_PUBLIC_CLIENT_ID
CUSTOMER_ISSUER=https://cognito-idp.us-east-1.amazonaws.com/YOUR_MANUAL_POOL_ID
```

API also needs MONITORING_API_FUNCTION, MONITORING_WORKER_FUNCTION, MONITORING_QUEUE_NAME, MONITORING_DLQ_NAME and MONITORING_ALARM_NAMES for the manual namespace. Environment names do not grant IAM permissions. Do not enable legacy API-key bypass to avoid JWT, or place secrets in VITE variables. Retain SQS partial batch failures and visibility settings.

### Cognito mapping

USER_POOL_CLIENT_ID and CUSTOMER_CLIENT_ID must equal frontend client ID and authorizer audience. CUSTOMER_ISSUER must be the exact pool issuer. Business identity reads live Cognito groups; customer identity requires verified email.

API: set monitoring variables to match alarm names in 5.3.9:

```dotenv
MONITORING_API_FUNCTION=flashrush-manual-api
MONITORING_WORKER_FUNCTION=flashrush-manual-worker
MONITORING_QUEUE_NAME=flashrush-manual-orders
MONITORING_DLQ_NAME=flashrush-manual-dlq
MONITORING_ALARM_NAMES=flashrush-manual-dlqalarm,flashrush-manual-queueagealarm,flashrush-manual-workererroralarm
```

## Reference Console screenshots

Historical images illustrate Console locations only. Fewer-table/variable/route settings in images are not the target; follow the full instructions above. Images do not establish manual acceptance.

![Source uses PRODUCTS_TABLE, ORDERS_TABLE and the SQS client](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-01.png)

*Source uses PRODUCTS_TABLE, ORDERS_TABLE and the SQS client.*

![Create Lambda Event Function button](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-02.png)

*Create Lambda Event Function button.*

![Function name, runtime and IAM role dropdown](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-03.png)

*Function name, runtime and IAM role dropdown.*

![Two configuration switches, role dropdown and Save](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-04.png)

*Two configuration switches, role dropdown and Save.*

![Complete function creation after saving the role](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-05.png)

*Complete function creation after saving the role.*

![app.py, the handler in source and Deploy](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-06.png)

*app.py, the handler in source and Deploy.*

![Runtime settings, default handler and Edit](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-07.png)

*Runtime settings, default handler and Edit.*

![app.api handler field and Save settings](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-08.png)

*app.api handler field and Save settings.*

![Configuration menu, current values and Edit](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-09.png)

*Configuration menu, current values and Edit.*

![Memory, Timeout and role values with Save](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-10.png)

*Memory, Timeout and role values with Save.*

![Environment variables menu, current variable count and Edit](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-11.png)

*Environment variables menu, current variable count and Edit.*

![Key and Value fields, add-row control and Save](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-12.png)

*Key and Value fields, add-row control and Save.*

![Three variables before saving; QUEUE_URL uses the main queue URL](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-13.png)

*Three variables before saving; QUEUE_URL uses the main queue URL.*

![Verify three Lambda API environment variables](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-14.png)

*Verify three Lambda API environment variables.*

![Create GetProducts test event with Synchronous invocation](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-15.png)

*Create GetProducts test event with Synchronous invocation.*

![Complete Event JSON editor for GET /products](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-16.png)

*Complete Event JSON editor for GET /products.*

![Successful execution status and Test](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-17.png)

*Successful execution status and Test.*

![HTTP 200 and complete body containing the test product](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-18.png)

*HTTP 200 and complete body containing the test product.*

![Worker name and three variables; inspect handler, memory and timeout in Console](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-19.png)

*Worker name and three variables; inspect handler, memory and timeout in Console.*

![Trigger configuration and source dropdown](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-20.png)

*Trigger configuration and source dropdown.*

![Upper row: DLQ; lower row: selected main queue](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-21.png)

*Upper row: DLQ; lower row: selected main queue.*

![ARN and URL highlighted across both lines; DLQ is Enabled](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-22.png)

*ARN and URL highlighted across both lines; DLQ is Enabled.*

![Image shows Batch size = 10 before editing; value 1 is not confirmed](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-23.png)

*Image shows Batch size = 10 before editing; value 1 is not confirmed.*

![Image shows concurrency 5, selected checkbox and Add; Batch size/window are outside the image](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-24.png)

*Image shows concurrency 5, selected checkbox and Add; Batch size/window are outside the image.*

![Main queue flashrush-manual-orders is Creating](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-25.png)

*Main queue flashrush-manual-orders is Creating.*

![Complete main queue name, Creating state and Details](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-26.png)

*Complete main queue name, Creating state and Details.*

![Complete main queue name and State: Enabled](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-27.png)

*Complete main queue name and State: Enabled.*

![Unreserved mode, value 10 and no provisioned configuration](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-28.png)

*Unreserved mode, value 10 and no provisioned configuration.*

![POST /orders Event JSON in ManualPostOrderTest](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-29.png)

*POST /orders Event JSON in ManualPostOrderTest.*

![Steps 20–21 result: successful execution, HTTP 202 and PENDING order](/images/5-Workshop/FLASHRUSH/evidence/5.3.4-Lambda/image-30.png)

*Steps 20–21 result: successful execution, HTTP 202 and PENDING order.*
