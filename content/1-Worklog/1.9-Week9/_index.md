---
title: "Week 9 Worklog"
date: 2026-11-16
weight: 9
chapter: false
pre: " <b> 1.9. </b> "
aliases: ["/1-worklog/week-09/"]
---

Period: 16/11/2026 to 22/11/2026.

### Week 9 objectives:

- Study DynamoDB beyond the Week 6 CRUD exercise through FLASHRUSH product, campaign and order data.
- Understand tables, items, attributes, partition/sort keys and access patterns. Distinguish GetItem, Query and Scan.
- Study Lambda data access, conditional writes and transactions. Apply database knowledge to the assigned Lambda/API responsibilities and coordinate with the project's data layer.

### Tasks to implement this week:

| Day | Task | Start date | Completion date | Reference |
| --- | --- | --- | --- | --- |
| Monday | Revisit relational/NoSQL concepts, tables, items and attributes; identify product, campaign and order data. | 16/11/2026 | 16/11/2026 | [Core components](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html), project documentation |
| Tuesday | Study partition/sort keys and access patterns; compare them with the template's schemas. | 17/11/2026 | 17/11/2026 | Infrastructure template and data notes |
| Wednesday | Compare GetItem, Query, Scan and pagination with backend data reads. | 18/11/2026 | 18/11/2026 | [Query](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.html), [Scan](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Scan.html), backend/app.py |
| Thursday | Review table configuration, input/output data and Lambda execution-role responsibilities. | 19/11/2026 | 19/11/2026 | Backend documentation, [environment variables](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html) |
| Friday | Study conditional writes and transactions through order creation and stock/status updates. | 20/11/2026 | 20/11/2026 | [Conditions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html), [transactions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html) |
| Saturday and Sunday | Attend AWS Student Community Day Vietnam 2026 and run the existing data tests; consolidate knowledge, common errors and the coordination needed for integration. | 21/11/2026 | Not recorded | backend/test_app.py and study notes |

### Week 9 achievements:

I study data access to understand Lambda/API read and write requirements. Products, Campaigns, Orders and five existing data tests connect keys, access patterns, conditions and transactions with orders.

<!-- aws-real-images:start -->
#### AWS Console practice: Inspect processed data in DynamoDB

Created one isolated on-demand DynamoDB table with a String partition key named id. After one test order, Explore items returned two items: order-40260ff5 with status CONFIRMED and product-001 with stock 9, initially 10. The worker updated stock and order status in a conditional transaction. This is a simplified lab table, not the project schema.

![Explore items shows the CONFIRMED order and remaining stock 9.](/images/aws-real-practice-2026-11-29/week09-dynamodb-items.png)

Explore items shows the CONFIRMED order and remaining stock 9.

Temporary lab resources were removed after capturing results and screenshots.
<!-- aws-real-images:end -->

#### 1. Understand DynamoDB data components

Relational databases typically organize data using schemas and relationships. DynamoDB uses key-value/document models; this exercise focuses on key-based access and application read requirements.

Tables contain items, which contain attributes. The primary key uniquely identifies an item. An illustrative product has productId, name, price and stock; an order has orderId, productId, quantity and status.

| Project data | Main contents | Verified key |
| --- | --- | --- |
| Products | Product details, price and stock. | productId |
| Campaigns | Sale periods and purchase limits. | campaignId |
| Orders | Purchase request, quantity and processing status. | orderId |

Located these three groups in the template and backend. Other project tables can be reviewed as required for assigned functionality.

![Learning model of product, campaign and order data](/images/week-09-concepts/database-model.en.svg)

The diagram omits other components to focus on the data being studied.

Source: [DynamoDB core components](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html).

#### 2. Choose keys from access patterns

A table can use a partition key alone or a composite partition/sort key. With a composite key, both values identify an item. A sort key is optional rather than mandatory.

The reviewed Products, Orders and Campaigns schemas use simple keys. Sort keys are studied to understand grouping and ordering items sharing a partition key; no existing schemas were changed.

| Application need | Design consideration |
| --- | --- |
| Read one product | productId enables a direct item read. |
| Read order status | orderId plus backend access checks. |
| List a user's orders | Requires a suitable key/index access pattern, not merely a single-order lookup. |
| List sale campaigns | Identify selection criteria and the current list-reading approach. |

Start with how the application reads data before selecting keys or indexes. Creating attributes and using Scan for every screen is not a complete data-access design.

#### 3. Distinguish GetItem, Query and Scan

Reviewed GetItem calls for known identifiers and Scan for selected lists. Query was studied against documentation to understand its key requirements.

| Operation | Meaning | Consideration |
| --- | --- | --- |
| GetItem | Read one item by its complete primary key. | A composite key requires both key attributes. |
| Query | Read items sharing a partition-key value in the selected table/index. | A sort-key condition can narrow results where applicable. |
| Scan | Read through items in a table/index. | Consider growing data volume rather than using it as a substitute for every Query. |

Query does not search arbitrary attributes without key conditions. A filter is applied after data is read and does not convert Scan into Query. Continue pagination when LastEvaluatedKey is present.

Sources: [Query](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.html), [Scan](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Scan.html).

#### 4. Connect database learning with Lambda/API work

The code reads PRODUCTS_TABLE, ORDERS_TABLE and CAMPAIGNS_TABLE from configuration. These settings identify resources; execution-role permissions determine which operations Lambda can perform.

| Flow | Data coordination |
| --- | --- |
| Read a product | Receive its identifier, read the item and shape a frontend response. |
| Accept an order | Validate productId, quantity, sale eligibility and required order fields. |
| Read order status | Read by orderId, enforce access rules and return status. |
| Handle data errors | Distinguish missing data, failed write conditions and service failures. |

The assigned scope remains Lambda, API Gateway and S3. Database learning clarifies backend contracts and coordination. S3 stores static assets; changing product, stock and order data flows through the API/backend.

#### 5. Study conditional writes and transactions through tests

Conditional writes apply a change only if its condition holds. The reviewed order creation uses attribute_not_exists(orderId) to prevent overwriting an existing key; stock updates check available quantity.

A transaction groups changes so that they succeed or fail together. The worker combines stock deduction and the PENDING-to-CONFIRMED update. A transaction conflict must be distinguished from genuine stock shortage.

Ran five existing tests using Moto for DynamoDB and related backend dependencies:

| Check | Observed outcome |
| --- | --- |
| Replay and order lookup | Same request retains the order ID; changed payload conflicts; reads enforce access conditions. |
| Multi-quantity purchase | Sample stock 10, quantity 2: stock becomes 8 and order becomes CONFIRMED. |
| Stock adjustment | Atomic update and negative-stock rejection checks pass. |
| Transaction conflict | Initial failure leaves PENDING; a retry succeeds with stock 9 in the test. |
| Campaign create/update/read | Campaign write/read assertions pass. |

All five tests passed with mocked services. These validate selected data logic, not deployed AWS permissions or end-to-end integration.

Sources: [Condition expressions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html), [transactions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html).

