---
title: "Week 10 Worklog"
date: 2026-11-23
weight: 10
chapter: false
pre: " <b> 1.10. </b> "
aliases: ["/1-worklog/week-10/"]
---

Period: 23/11/2026 to 29/11/2026.

### Week 10 objectives:

- Study Amazon SQS and the connection between FLASHRUSH order intake and its Lambda worker. Distinguish synchronous/asynchronous processing and acceptance from final results.
- Understand messages, visibility timeout, retry, dead-letter queues and idempotency, connecting them with Week 9 conditional writes and transactions.
- Learn Hugo through the report website: directories, Markdown, front matter, images, links and Vietnamese/English content. Preview, build and review the resulting pages.

### Tasks to implement this week:

| Day | Task | Start date | Completion date | Reference |
| --- | --- | --- | --- | --- |
| Monday | Study queues, producers, consumers and asynchronous order intake. | 23/11/2026 | 23/11/2026 | Project README, [Lambda and SQS](https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html) |
| Tuesday | Review Records, body, messageId and batchItemFailures in the worker. | 24/11/2026 | 24/11/2026 | backend/app.py, [partial batch responses](https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html) |
| Wednesday | Visit the office and study visibility timeout, retry and DLQs; distinguish failed messages from out-of-stock requests. | 25/11/2026 | 25/11/2026 | [Visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html), [DLQ](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html) |
| Thursday | Review Hugo directories, config.toml, content, static, layouts and theme settings. | 26/11/2026 | 26/11/2026 | Report source, [directory structure](https://gohugo.io/getting-started/directory-structure/) |
| Friday | Write Week 10 with Markdown, metadata, tables and diagrams in both languages. | 27/11/2026 | 27/11/2026 | [Front matter](https://gohugo.io/content-management/front-matter/), [multilingual content](https://gohugo.io/content-management/multilingual/) |
| Saturday and Sunday | Run existing worker tests, build the report and check navigation, links, images and layout. | 28/11/2026 | 28/11/2026 | backend/test_app.py, [Hugo server](https://gohugo.io/commands/hugo_server/) |

### Week 10 achievements:

I split the work between SQS/Lambda processing and authoring the Hugo report. Five messaging tests and a report build provide inspectable local results.

<!-- aws-real-images:start -->
#### AWS Console practice: Verify SQS invokes a Lambda worker

Created an SSE-SQS encrypted Standard queue and connected it to the Lambda worker through an event source mapping. Lambda triggers recorded one trigger, and worker logs matched the DynamoDB order result. ReportBatchItemFailures was enabled. This supplementary exercise verifies one successful order, not load, DLQ or redrive behavior on AWS. Hugo below remains the local report website build.

![The actual SQS queue has one Lambda trigger.](/images/aws-real-practice-2026-11-29/week10-sqs-lambda-trigger.png)

The actual SQS queue has one Lambda trigger.

![Worker result after SQS delivery: order CONFIRMED.](/images/aws-real-practice-2026-11-29/week07-cloudwatch-worker-log.png)

Worker result after SQS delivery: order CONFIRMED.

Temporary lab resources were removed after capturing results and screenshots.
<!-- aws-real-images:end -->

#### 1. Understand the queue's role

A producer sends work to a queue and a consumer processes it. In the studied flow, the intake Lambda checks a purchase request and sends a message; the worker processes it later. The interface can show a pending state rather than treating submission as purchase success.

| Concept | Meaning in the exercise |
| --- | --- |
| Queue | Holds messages awaiting processing. |
| Producer | Creates and sends messages. |
| Consumer | Receives and processes messages. |
| Message | Work data, such as an order identifier and fields to verify. |
| HTTP 202 | Accepted under API conditions; read order status for the final result. |

![Educational order intake, SQS and worker flow](/images/week-10-concepts/queue-flow.en.svg)

The diagram omits other project components to focus on this flow.

Source: [Lambda with SQS](https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html).

#### 2. Distinguish visibility timeout, retry and DLQ

Receiving a message does not immediately delete it. It becomes temporarily invisible; if processing/deletion does not complete before the timeout, it may be received again. Do not assume a message is processed only once.

| Topic | Learning point |
| --- | --- |
| Visibility timeout | Temporary invisibility after receipt. |
| Retry | Process again after a failure, distinguishing transient faults from invalid data. |
| Dead-letter queue | Holds messages routed under a redrive policy for investigation. |
| Idempotency | Reprocessing must not unintentionally deduct stock or apply business changes again. |

A DLQ does not fix the underlying problem. Investigate and correct the data/code before reprocessing. Stock shortage is a business outcome; malformed messages and service failures are processing problems.

DLQ behavior was studied, not verified through a deployed AWS redrive exercise.

Sources: [Visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html), [dead-letter queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html).

#### 3. Study worker behavior through existing tests

The worker iterates Records, decodes each body and processes the order. Failed message IDs are returned in batchItemFailures. Lambda–SQS partial batch responses must also be enabled in the event source mapping.

Ran five existing tests with Moto and isolated dummy AWS credentials:

| Scenario | Observed outcome |
| --- | --- |
| Send timeout followed by retry | Retains one order; later intake can succeed. |
| Accepted message with lost acknowledgment | Recovery processes the order; sample stock falls from 10 to 9. |
| Active lease or attempt limit | Resend-prevention checks pass. |
| Invalid message body | Returns the failed message ID in batchItemFailures. |
| 100 sample requests and duplicate processing | Mock result: 10 CONFIRMED, 90 OUT_OF_STOCK, final stock 0; duplicate processing does not deduct more. |

All five tests passed. The 100-request case is an existing simulated logic test, not a concurrent load benchmark or an AWS result. Visibility, DLQ and event-source settings need separate deployment checks.

Source: [SQS error handling and partial batch responses](https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html).

#### 4. Understand Hugo and the report structure

Hugo combines content, configuration, layouts and themes into static HTML. The report website uses Hugo; FLASHRUSH business processing remains a separate backend.

| Location | Role |
| --- | --- |
| content/ | Worklog, Proposal, Workshop and other report pages. |
| static/ | Images and downloadable files. |
| layouts/ | Custom templates and partials. |
| themes/ | hugo-theme-learn and its workshop appearance. |
| config.toml | Languages, baseURL, theme, navigation and site settings. |
| public/ | Generated output; edit content in the source files. |

The report uses Hugo Extended 0.134.3. Reviewed bilingual configuration and theme behavior for weekly navigation, breadcrumbs, previous/next controls and visited pages.

![Markdown and configuration to static website flow](/images/week-10-concepts/hugo-flow.en.svg)

Source: [Hugo directory structure](https://gohugo.io/getting-started/directory-structure/).

#### 5. Author metadata, Markdown and translations

Added Week 10 under content/1-Worklog/1.10-Week10/. English uses _index.md and Vietnamese uses _index.vi.md under the report's default-language settings. Both versions retain matching topics, section order and results.

| Topic | Application |
| --- | --- |
| title | Set the displayed Week 10 heading. |
| weight | Keep Week 10 between Weeks 9 and 11 in this theme. |
| date | Associate a date with the page, separate from execution records. |
| aliases | Preserve redirects from older paths. |
| Markdown | Write headings, tables, images and source links. |

Diagrams live under static/images/week-10-concepts/ and are referenced from Markdown. Workshop links use relref to resolve the appropriate language page. Changes require checking both versions for stale headings or incorrect links.

Sources: [Front matter](https://gohugo.io/content-management/front-matter/), [multilingual content](https://gohugo.io/content-management/multilingual/).

