# FLASHRUSH Serverless Flash Sale

## Problem Statement

Flash sales create bursts against limited inventory. Naive read-then-write processing can oversell; retries and duplicate queue messages can repeat orders or stock decrements. FLASHRUSH separates request acceptance from fulfillment, protects stock with transactions, and enforces customer ownership and staff permissions.

## Proposed Solution

The full manual design targets US East (N. Virginia), us-east-1, under flashrush-manual-*. It uses ten AWS services, five DynamoDB tables and source a870b73bc225454d43b4394f975c00b210c8b50f. The guest baseline d6b3b2568bb2d9bea05d03391c9c7cb624f75f19 is a separate reference, not the full submission scope.

| Component | Purpose |
|---|---|
| React, private S3 and CloudFront OAC | HTTPS website delivery with private storage and SPA routing |
| Cognito User Pool | Customer/staff sign-in, email verification and access tokens; owner/manager/warehouse/support groups |
| API Gateway HTTP API | Public and protected routes, JWT authorizer and origin-specific CORS |
| Lambda API | Server-side quotes, ownership/current-group RBAC, idempotent intake, administration and monitoring |
| Standard SQS and DLQ | Buffer processing and isolate repeatedly failing messages |
| Lambda Worker | Duplicate-safe processing; transactional stock, order, checkout and redemption updates |
| DynamoDB Products / Orders / Campaigns | Catalog/stock, order state and campaign rules |
| DynamoDB Customers | userId + recordId: profile, cart, history and checkout records |
| DynamoDB Business | id: vouchers, redemptions and stock-adjustment journals |
| IAM | Separate API/Worker roles scoped to resources and responsibilities |
| CloudWatch and SNS | Logs/metrics, operational reads and alarms to confirmed email recipients |

Package the full backend modules app.py, customer.py, business.py, vouchers.py and monitoring.py. Configure all five table names, queue URL, Cognito settings and monitoring resource names consistently with workshop configuration. Do not combine manual resources with reference-lab identifiers. Create tables/queues/Cognito and log groups before finalizing roles, Lambda settings and the JWT authorizer; build the frontend with the matching API/Cognito configuration.

## End-to-End Workflow

1. The browser loads React through CloudFront, which reads private S3 using OAC. React calls the HTTP API directly; CORS permits the website origin.
2. Customers and staff sign in through Cognito at /auth. Protected routes use API Gateway JWT validation; the backend checks ownership and current Cognito groups. Client-supplied roles do not grant access.
3. Customers maintain profiles/carts in Customers. The API quotes products/campaigns/vouchers from server data.
4. Authenticated checkout submits an idempotency key. The API persists checkout and child orders, then sends SQS. HTTP 202 means accepted, not fulfilled.
5. The Worker revalidates stock, campaign and voucher constraints. A transaction protects stock, order/checkout state and redemption. Replay or terminal duplicates must not decrement stock twice.
6. Customers read checkout/history through protected /me/* routes. Guests retain public catalog/campaign/purchase routes; guest order lookup uses X-Order-Token.
7. /admin/* requires JWT and backend RBAC. Inventory permits owner/manager/warehouse; customer management permits owner/manager/support; staff management permits owner only; monitoring permits owner/manager.
8. Technical failures use partial batch retry. The main queue isolates messages in the DLQ after maxReceiveCount=5. DLQ arrival does not automatically mark an order FAILED.
9. API/Worker logs and Lambda/SQS metrics feed CloudWatch. Worker Errors, main-queue oldest-message age and DLQ-visible-message alarms publish to SNS for confirmed email subscribers. The Monitoring API reads CloudWatch using its execution role.
10. Preserve evidence before removing only owned resources, including five tables, Cognito, JWT authorizer, queues, functions, website resources, roles and monitoring resources.

Intake persistence and SQS send are separate operations. Investigate interrupted PENDING/enqueue state; no automatic reconciliation scheduler is included. There is no real payment or carrier integration, and no EC2, Identity Pool/STS or NAT Gateway requirement.

## Additional (Optional)

### Architecture and acceptance status

FLASHRUSH-architecture.xml is the selected draw.io export for submission, copied from FLASHRUSH-architecture.drawio.xml. FLASHRUSH-architecture.drawio remains the editable source, and FLASHRUSH-architecture.png is the rendered reference. The XML and PNG are the selected draw.io exports for submission and website display. The XML retains the same architecture components and connections as the editable source, without its revision label. The design includes Cognito/JWT, all five tables, authenticated checkout/RBAC, IAM and monitoring. Embedded icons do not depend on the temporary download folder. The diagram does not establish deployment, authorship or approval.

Full manual acceptance remains unverified. Preserve commit, date, environment and actual logs/results for login/logout, authenticated checkout, same-key replay/conflicting input, duplicate delivery, concurrent low-stock tests, customer/warehouse/owner permissions and alarm-to-email delivery. Sequential tests do not prove concurrent overselling protection. Unit/Moto results and reference-lab evidence are separate from a rebuilt manual environment. Configuration screenshots or HTTP 200 responses do not establish acceptance. Direct SNS Publish proves only the topic-to-email path.

## Cost

The full lab estimate saved on 29 November 2026 displays USD 1.41/month, USD 0 upfront and USD 16.92 for 12 months, excluding taxes:

https://calculator.aws/#/estimate?id=615e36250dd5ff89f6f540c24fea257d7a22af35

| Service | Displayed USD/month |
|---|---:|
| Amazon Cognito | 0.00 |
| API Gateway HTTP API | 0.01 |
| Lambda API + Worker | 0.01 |
| DynamoDB | 0.25 |
| S3 | 0.01 |
| CloudFront | 0.13 |
| SQS | 0.28 |
| CloudWatch | 0.72 |
| SNS | 0.00 |
| IAM | 0.00 |
| Total | 1.41 |

Assumptions: one month in us-east-1, 100 Cognito Essentials MAU, 10,000 HTTP API requests and 1,000 authenticated checkouts with two product lines each. Lambda API/Worker uses ARM64, 256 MB, 200 ms and 11,100 invocations including retries. Five DynamoDB tables share 0.5 GB, 180,000 WRUs and 100,000 strongly consistent read equivalents. SQS includes 700,000 requests for polling and processing. S3 stores 0.1 GB; CloudFront PAYG delivers 1 GB/10,000 HTTPS requests in Asia Pacific. CloudWatch includes 0.5 GB logs, three alarms, 16,000 requested metrics and 1,000 other API calls. SNS includes 100 publishes/email deliveries.

The total includes Calculator's automatic Cognito/SNS allowances, while other entered usage remains before applicable benefits. It is not a uniform before-Free-Tier total or an actual bill. CloudFront Functions is separately estimated at USD 0.001 for 10,000 invocations before allowances. Twenty monthly invalidation paths assume the account has enough of its shared 1,000-path allowance remaining. Calculator assumes one month of compressed log storage; the lab retains logs for seven days. No paid domain, SMS, SES, NAT, backups/PITR or paid support is included.

The original export and detailed assumptions are in static/downloads/flashrush-console/pricing-calculator-full-20261129.json and cost-workload.json. The export has duplicate-label limitations: its Lambda Architecture property says x86 from an unused provisioned-concurrency field; the active function form was verified as ARM. Read it with the saved estimate and workload. The Console import shows USD 1.29 because its 0.5 GB DynamoDB storage line is zero-priced; it also has an unconfigured Cognito draft and is not the submission reference.

A proposed USD 5 monthly monitoring budget is separate from the estimate. No Budget resource was created. Billing access was denied in the Console cost widget, so actual charges remain unverified. Usage, durations and item sizes are planning assumptions; measure them after deployment and recalculate for larger carts, scans, retries or longer lab lifetime. Preserve evidence and clean up owned resources when finished.

## References

- Workshop source and configuration: https://github.com/hoanghaip2005/fcj-internship-report
- AWS Pricing Calculator: https://calculator.aws/
- Calculator assumptions: https://aws.amazon.com/calculator/calculator-assumptions/
