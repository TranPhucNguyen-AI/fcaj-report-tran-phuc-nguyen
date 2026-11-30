---
title: "Blog 3"
weight: 3
chapter: false
draft: false
pre: "<b>3.3. </b>"
aliases: ["/3-blogs/blog-3/"]
---

# Amazon RDS and Amazon DynamoDB — SQL and NoSQL differences on AWS

While learning about AWS databases, I realized that selecting a service should involve more than its SQL or NoSQL label. First, I need to understand the relationships in the data, the application's read/write requirements and the configuration the team can operate.

Starting from a reference article in AWS Study Group VN, I organized the differences between RDS and DynamoDB and checked AWS documentation to understand their usage conditions. [1]

## Publication details

| Field | Value |
| --- | --- |
| Title | Amazon RDS and Amazon DynamoDB — SQL and NoSQL differences on AWS |
| Reference article | [Open the source post on Facebook](https://www.facebook.com/groups/awsstudygroupfcj/permalink/2318740182224274/) |
| Topic | Comparing data models, queries and operations in Amazon RDS and Amazon DynamoDB. |

## Context and key concepts

### 1. Amazon RDS: operating relational databases

RDS helps set up and manage relational databases on AWS. Supported engines include PostgreSQL, MySQL, MariaDB and SQL Server. AWS manages many tasks such as backups and updates, while users still need to select suitable configurations. [2]

RDS for PostgreSQL supports standard SQL tools. Tables and relationships can represent connected entities, such as library members, books and loans. [3]

### 2. Amazon DynamoDB: accessing data by key

DynamoDB is a fully managed NoSQL service supporting key-value and document models. Users do not manage database servers, but still need to design data and access patterns. Serverless does not mean every query is a good fit. [4]

A table contains items made up of attributes. The primary key uniquely identifies an item and can consist of a partition key alone or a partition key and sort key. Non-key attributes need not be identical across all items. [5]

### 3. Compare application requirements

| Criterion | Amazon RDS | Amazon DynamoDB |
| --- | --- | --- |
| Model | Relational, depending on the engine. [2] | Key-value and document. [4] |
| Reads | SQL; combine tables according to the design and engine capabilities. [3] | GetItem by key, Query with key conditions, or Scan. [5][6][7] |
| Design | Tables, relationships and query requirements. | Access patterns, partition/sort keys and required indexes. |
| Read scaling | Read replicas where supported by the engine. [9] | Key distribution and suitable capacity settings. [4] |
| Responsibilities | Select the engine, resources and operational configuration. [2] | Design keys, access permissions and service settings. [4][5] |

RDS read replicas serve read workloads and generally receive changes through asynchronous replication. A replica should not be assumed to reflect a primary write immediately. [9]

### 4. Common misunderstandings

- **NoSQL does not mean no transactions.** DynamoDB provides transactional APIs that group actions so that they all succeed or all fail. [8]
- **Query is not an arbitrary attribute search.** It requires a partition-key value and can include a sort-key condition. [6]
- **A filter does not turn Scan into Query.** Scan reads items before filtering; pagination and read consumption still matter. [7]
- **DynamoDB is not limited to APIs such as GetItem.** It supports a subset of SQL-compatible PartiQL, without becoming a relational database with JOIN support. [4][10]

## Example or practice

### Example 1: Track library loans

Suppose an application needs the borrower's name, book title and due date. A relational model might contain `Members`, `Books` and `Loans`. An illustrative SQL query is:

```sql
SELECT m.name, b.title, l.due_date
FROM Loans AS l
JOIN Members AS m ON m.member_id = l.member_id
JOIN Books AS b ON b.book_id = l.book_id
WHERE l.status = 'BORROWED';
```

This helps me understand combining data across tables. Choosing RDS would still require examining transactions, data volume, query load and costs. The statement assumes a hypothetical schema; no execution result is claimed.

### Example 2: Read an access session's status

If an application frequently reads a session using a known `sessionId`, an example item might be:

```json
{
  "sessionId": "session-001",
  "userId": "user-001",
  "status": "ACTIVE"
}
```

With `sessionId` as the table's partition key, the application can read an item using its complete key. Listing every session for a user would require revisiting the key or index design instead of assuming Scan fits every requirement. [5][6][7]

Both examples explain data-model reasoning using sample data. They are neither database deployments nor benchmarks.

## Lessons, limitations and references

My main takeaway is to record access requirements before choosing a service. RDS supports relational models and SQL; DynamoDB requires attention to item identification and access patterns. Neither can be declared universally faster or cheaper without comparable measurements.

RDS estimates should consider the engine, instance configuration, storage and selected options. DynamoDB estimates should consider capacity mode, reads/writes, storage and related features. Free Tier and credits require separate eligibility checks; they do not establish a zero-cost result. [11][12]

This page records reading, comparison and educational examples. It does not present RDS instance creation, DynamoDB table creation or load-test results for Blog 3.

## Author and source attribution

| Field | Value |
| --- | --- |
| Community reference | Hậu Trần's article in AWS Study Group VN. |
| Report compiler | Trần Phúc Nguyên |
| My synthesis | Comparison table, common misunderstandings and two examples of relational versus key-based access. |
| Verification sources | AWS documentation and official pricing pages below. |
| Scope | A reference-based synthesis with source attribution; the source post is not represented as my own publication. |

## Illustrations

![Concept diagram comparing RDS relational modeling with DynamoDB key-based access](/images/3-BlogsPosted/blog3-rds-dynamodb.en.svg)

*Diagram prepared for the report using AWS documentation [2][3][5][6]. It illustrates organizing and accessing data, not a deployed architecture or performance test.*

## References

1. [Hậu Trần — reference article in AWS Study Group VN](https://www.facebook.com/groups/awsstudygroupfcj/permalink/2318740182224274/).
2. [What is Amazon RDS?](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html) — relational service and operational responsibilities.
3. [Amazon RDS for PostgreSQL](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html) — engine and SQL tools.
4. [What is Amazon DynamoDB?](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html) — NoSQL models and service operations.
5. [DynamoDB core components](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html) — tables, items, attributes and primary keys.
6. [Querying tables in DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.html) — Query key conditions.
7. [Scanning tables in DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Scan.html) — Scan, filters and pagination.
8. [DynamoDB transactions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html) — transactions spanning multiple actions.
9. [RDS read replicas](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html) — scaling read workloads.
10. [PartiQL for DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ql-reference.html) — supported query syntax.
11. [Amazon RDS pricing](https://aws.amazon.com/rds/pricing/) — RDS billing components.
12. [Amazon DynamoDB pricing](https://aws.amazon.com/dynamodb/pricing/) — DynamoDB capacity modes and billing components.
