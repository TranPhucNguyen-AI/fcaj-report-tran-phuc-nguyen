---
title: "5.3.9 Amazon CloudWatch"
weight: 9
draft: false
---

### Practice objectives

This section deploys and configures Amazon CloudWatch to monitor FLASHRUSH on AWS.

CloudWatch collects operational logs, tracks performance metrics and configures alarms for system problems.

After completing it, the learner can:

- Inspect Lambda API, Lambda Worker and API Gateway logs.
- Monitor Amazon SQS and AWS Lambda operational metrics.
- Create three alarms for abnormal conditions.
- Connect CloudWatch alarms to Amazon SNS for email notifications.
- Inspect alarm states and collect deployment evidence.

Note: use the flashrush-manual namespace in us-east-1. Manual AWS Console operations can incur charges. Operate only on this exercise's flashrush-manual resources.

### Prerequisites

Before starting, ensure:

- An AWS account with CloudWatch access is available.
- AWS Management Console sign-in is complete.
- The selected Region is US East (N. Virginia), us-east-1.
- Lambda API and Lambda Worker are deployed.
- The SQS main queue and DLQ exist.
- API Gateway and access logging are configured.
- The SNS topic flashrush-manual-alerts exists and its email subscription is confirmed.

Resources used:

| Component | Resource name |
|---|---|
| AWS Region | us-east-1 |
| Lambda API | flashrush-manual-api |
| Lambda Worker | flashrush-manual-worker |
| SQS Queue | flashrush-manual-orders |
| SQS DLQ | flashrush-manual-dlq |
| SNS Topic | flashrush-manual-alerts |
| Monitoring | Amazon CloudWatch |

### Deployment procedure

### 5.3.9.1 Open Amazon CloudWatch

**Step 1.** Sign in to AWS Management Console at https://console.aws.amazon.com/.

![Open AWS Console](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-001.png)

*Figure 5.3.9.1. Open AWS Console.*

**Step 2.** Search for CloudWatch in the AWS search bar.

![Search for CloudWatch](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/image-02.png)

*Figure 5.3.9.2. Search for CloudWatch.*

**Step 3.** Select CloudWatch from the results.

**Step 4.** Verify us-east-1 in the upper-right Region selector.

**Step 5.** Identify these groups in the CloudWatch navigation:

Logs

Metrics

Alarms

![CloudWatch Logs, Metrics and Alarms menus](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-003.png)

*Figure 5.3.9.3. CloudWatch Logs, Metrics and Alarms menus.*

### 5.3.9.2 Inspect Lambda API logs

CloudWatch Logs records execution information, errors and events produced during Lambda operation.

**Step 1.** Select Logs → Log groups.

![Open Log groups](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-004.png)

*Figure 5.3.9.4. Open Log groups.*

**Step 2.** Find:

/aws/lambda/flashrush-manual-api

![Select the Lambda API log group](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-005.png)

*Figure 5.3.9.5. Select the Lambda API log group.*

**Step 3.** Open the log group.

**Step 4.** Choose a stream matching the most recent Lambda invocation time.

![Select an API log stream](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-006.png)

*Figure 5.3.9.6. Select an API log stream.*

**Step 5.** Inspect the log entries.

A Lambda invocation commonly includes lines such as:

START RequestId: ...

END RequestId: ...

REPORT RequestId: ...

These help identify execution duration, memory use and invocation status.

A successful Lambda invocation does not establish application business success. Also compare HTTP status and response content.

**Step 6.** If no logs appear, open:

Lambda → Functions → flashrush-manual-api → Test.

Use the GetProducts test event:

```json
{
"version": "2.0",
"rawPath": "/products",
"headers": {},
"requestContext": {
"requestId": "manual-read-test",
"http": {
"method": "GET",
"path": "/products"
}
}
}
```

Select Test to invoke Lambda.

Return to CloudWatch Logs, refresh the stream list and inspect the matching entry.

![API logs after the test event](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-007.png)

*Figure 5.3.9.7. API logs after the test event.*

### 5.3.9.3 Inspect Lambda Worker logs

The Worker processes orders placed in the SQS queue.

**Step 1.** Return to CloudWatch → Logs → Log groups.

**Step 2.** Find:

/aws/lambda/flashrush-manual-worker

**Step 3.** Open a stream matching the order test time.

**Step 4.** Inspect execution information and any errors.

Relevant FLASHRUSH events include:

worker_retry: the Worker needs to retry processing after an error.

worker_terminal_noop: the Worker received a message for an order already in a terminal state and does not deduct stock again.

**Step 5.** Use Search all log streams to find these messages.

**Step 6.** Adjust the search time range to the test.

These messages appear only if the deployed source logs them and execution reaches the corresponding branch.

![Worker log streams](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-008.png)

*Figure 5.3.9.8. Worker log streams.*

The updated screenshot shows /aws/lambda/flashrush-manual-worker and two streams with UTC event times. Open the stream matching the test to inspect Log events and capture the execution entry.

### 5.3.9.4 Inspect API Gateway access logs

API Gateway access logs help monitor incoming HTTP requests.

**Step 1.** Open Logs → Log groups in CloudWatch.

**Step 2.** Find the API Gateway access log group configured in 5.3.5.

![Select the API Gateway access log group](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-009.png)

*Figure 5.3.9.9. Select the API Gateway access log group.*

**Step 3.** Open the stream matching the request time.

**Step 4.** Inspect the configured access log fields, for example:

Request ID

HTTP method

Request path

HTTP status

Request time

**Step 5.** Compare HTTP status with the API call result.

If access logs are absent, check access logging on the API Gateway stage and log-writing permissions.

![Open an access log stream](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-010.png)

*Figure 5.3.9.10. Open an access log stream.*

![Request ID and HTTP status in access logs](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-011.png)

*Figure 5.3.9.11. Request ID and HTTP status in access logs.*

Note: record UTC timestamps when collecting evidence. Vietnam time is UTC+7.

### 5.3.9.5 Create the DLQ alarm

The first alarm detects messages appearing in the dead-letter queue.

Alarm name:

flashrush-manual-dlqalarm

**Step 1.** Open Alarms → All alarms.

![Open the alarm list](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-012.png)

*Figure 5.3.9.12. Open the alarm list.*

**Step 2.** Select Create alarm.

**Step 3.** Select Select metric.

![Select Create alarm and Select metric](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-013.png)

*Figure 5.3.9.13. Select Create alarm and Select metric.*

**Step 4.** Choose SQS (AWS/SQS) in the namespace list.

**Step 5.** Choose the metric group organized by Queue Name.

**Step 6.** Find:

flashrush-manual-dlq

**Step 7.** Select:

ApproximateNumberOfMessagesVisible

This metric describes messages currently available to receive from the queue.

![Select the DLQ metric with the correct QueueName](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-014.png)

*Figure 5.3.9.14. Select the DLQ metric with the correct QueueName.*

Select the row outlined in blue with QueueName = flashrush-manual-dlq and ApproximateNumberOfMessagesVisible, then select Select metric in Step 8.

**Step 8.** Select Select metric.

**Step 9.** Configure Metric and Conditions:

| Setting | Value |
|---|---|
| Namespace | AWS/SQS |
| Metric | ApproximateNumberOfMessagesVisible |
| Dimension | QueueName=flashrush-manual-dlq |
| Statistic | Maximum |
| Period | 1 minute |
| Threshold type | Static |
| Condition | Greater/Equal |
| Threshold value | 1 |
| Evaluation periods | 1 |
| Datapoints to alarm | 1 out of 1 |
| Missing data | Treat missing data as good (not breaching threshold) |

When the DLQ has at least one message and the metric satisfies evaluation conditions, the alarm can enter ALARM.

![DLQ conditions and notBreaching missing-data setting](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-015.png)

*Figure 5.3.9.15. DLQ conditions and notBreaching missing-data setting.*

The DLQ configuration image shows the correct queue, Maximum, 1 minute, threshold ≥ 1, 1 out of 1, and Treat missing data as good (not breaching threshold).

**Step 10.** Select Next to configure notifications.

**Step 11.** Under Notification:

Alarm state trigger: In alarm

Notification: Select an existing SNS topic

SNS Topic: flashrush-manual-alerts

Ensure alarm actions are enabled.

![Select the DLQ alarm SNS action](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-016.png)

*Figure 5.3.9.16. Select the DLQ alarm SNS action.*

**Step 12.** Select Next and enter Alarm name:

flashrush-manual-dlqalarm

![Name the DLQ alarm](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-017.png)

*Figure 5.3.9.17. Name the DLQ alarm.*

**Step 13.** Review the configuration and select Create alarm.

![Review and create the DLQ alarm](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-018.png)

*Figure 5.3.9.18. Review and create the DLQ alarm.*

![Alarm creation notification](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/image-21.png)

*Figure 5.3.9.19. Alarm creation notification.*

![DLQ alarm details](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-020.png)

*Figure 5.3.9.20. DLQ alarm details.*

### 5.3.9.6 Create the Lambda Worker Errors alarm

The second alarm monitors Lambda Worker execution errors.

Alarm name:

flashrush-manual-workererroralarm

**Step 1.** Open CloudWatch → Alarms → All alarms → Create alarm.

![Create the Worker Errors alarm](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-021.png)

*Figure 5.3.9.21. Create the Worker Errors alarm.*

**Step 2.** Select Select metric.

![Open the metric selector](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-022.png)

*Figure 5.3.9.22. Open the metric selector.*

**Step 3.** Choose Lambda (AWS/Lambda).

![Select AWS/Lambda](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/image-25.png)

*Figure 5.3.9.23. Select AWS/Lambda.*

**Step 4.** Choose By Function Name.

![Select By Function Name](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/image-26.png)

*Figure 5.3.9.24. Select By Function Name.*

**Step 5.** Find:

flashrush-manual-worker

![Select the correct Worker](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/image-27.png)

*Figure 5.3.9.25. Select the correct Worker.*

**Step 6.** Select Errors.

![Select Errors](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-026.png)

*Figure 5.3.9.26. Select Errors.*

The Step 6 image illustrates selecting the Worker's Errors metric. Use the condition values in Step 7.

**Step 7.** Configure:

| Setting | Value |
|---|---|
| Namespace | AWS/Lambda |
| Metric | Errors |
| Dimension | FunctionName=flashrush-manual-worker |
| Statistic | Sum |
| Period | 1 minute |
| Threshold | Greater/Equal 1 |
| Evaluation periods | 1 |
| Datapoints to alarm | 1/1 |
| Missing data | Treat missing data as good (not breaching threshold) |
| SNS Topic | flashrush-manual-alerts |
|  |  |

![Worker Errors with notBreaching](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-027.png)

*Figure 5.3.9.27. Worker Errors with notBreaching.*

The Edit alarm image above uses Maximum. Follow the current Step 7 table and choose Sum to count total Lambda execution errors per minute; retain threshold ≥ 1, 1 out of 1 and notBreaching. Per-message failures returned through partial batch responses may not increase Errors; also monitor logs, Queue Age and DLQ.

**Step 8.** Configure Notification for the In alarm state.

![Select the Worker SNS action](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-028.png)

*Figure 5.3.9.28. Select the Worker SNS action.*

**Step 9.** Enter Alarm name:

flashrush-manual-workererroralarm

**Step 10.** Review the configuration. Select Update alarm when editing an existing alarm or Create alarm for the first creation.

![Review or update the Worker alarm](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-029.png)

*Figure 5.3.9.29. Review or update the Worker alarm.*

Result

![List after saving the Worker alarm](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-030.png)

*Figure 5.3.9.30. List after saving the Worker alarm.*

Note: with SQS partial batch responses, the Worker can return batchItemFailures while the Lambda invocation completes successfully. Errors therefore does not capture every case needing a retry.

Use Worker logs, DLQ and related metrics together to assess order processing.

### 5.3.9.7 Create the SQS waiting-time alarm

The third alarm detects messages waiting too long in the queue.

Alarm name:

flashrush-manual-queueagealarm

**Step 1.** Open CloudWatch → Alarms → All alarms → Create alarm.

**Step 2.** Select Select metric.

![Create the Queue Age alarm](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-031.png)

*Figure 5.3.9.31. Create the Queue Age alarm.*

**Step 3.** Choose SQS (AWS/SQS).

![Select AWS/SQS](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/image-34.png)

*Figure 5.3.9.32. Select AWS/SQS.*

**Step 4.** Choose the metric group organized by Queue Name.

**Step 5.** Find:

flashrush-manual-orders

**Step 6.** Select:

ApproximateAgeOfOldestMessage

![Select oldest-message age for the main queue](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/image-35.png)

*Figure 5.3.9.33. Select oldest-message age for the main queue.*

**Step 7.** Configure:

| Setting | Value |
|---|---|
| Namespace | AWS/SQS |
| Metric | ApproximateAgeOfOldestMessage |
| Dimension | QueueName=flashrush-manual-orders |
| Statistic | Maximum |
| Period | 1 minute |
| Threshold | Greater/Equal 300 |
| Evaluation periods | 1 |
| Datapoints to alarm | 1/1 |
| Missing data | notBreaching |
| SNS Topic | flashrush-manual-alerts |

The threshold is 300 seconds, or 5 minutes. This lab threshold allows the queue to process short bursts; the period remains 1 minute. For actual operations, adjust the threshold to the application's acceptable order waiting time.

When the oldest-message age reaches or exceeds 300 seconds and satisfies evaluation conditions, the alarm enters the warning state.

![Message age threshold of 300 seconds](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-034.png)

*Figure 5.3.9.34. Message age threshold of 300 seconds.*

**Step 8.** Configure Notification for In alarm.

![Select the Queue Age SNS action](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-035.png)

*Figure 5.3.9.35. Select the Queue Age SNS action.*

**Step 9.** Enter Alarm name:

flashrush-manual-queueagealarm

![Name the Queue Age alarm](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-036.png)

*Figure 5.3.9.36. Name the Queue Age alarm.*

**Step 10.** Select Create alarm.

![Save the Queue Age alarm](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-037.png)

*Figure 5.3.9.37. Save the Queue Age alarm.*

### 5.3.9.8 Check all three alarm states

After creation, verify that the complete configurations were saved.

**Step 1.** Open CloudWatch → Alarms → All alarms.

**Step 2.** Verify these three alarms exist:

| No. | Alarm name | Purpose |
|---|---|---|
| 1 | flashrush-manual-dlqalarm | Monitor DLQ messages |
| 2 | flashrush-manual-workererroralarm | Monitor Lambda Worker errors |
| 3 | flashrush-manual-queueagealarm | Monitor SQS waiting time |

**Step 3.** Inspect each alarm state.

Common states:

OK: the metric does not breach the condition in the current evaluation.

ALARM: the metric breaches the alarm condition.

INSUFFICIENT_DATA: not enough data is available to determine the state.

**Step 4.** Open each alarm and compare metric, dimension, threshold, missing data treatment and SNS action with the tables above.

**Step 5.** Confirm alarm actions are enabled.

![Three OK alarms with actions enabled in the supplied image](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/update-038.png)

*Figure 5.3.9.38. Three OK alarms with actions enabled in the supplied image.*

The supplied list shows all three alarms in OK, Actions enabled and their corresponding thresholds. Inspect each detail page to verify missing data treatment and SNS action.

For existing alarms, inspect flashrush-manual-dlqalarm and flashrush-manual-workererroralarm. If treatment remains missing, choose Actions → Edit → Additional configuration → Missing data treatment → Treat missing data as good (not breaching threshold). Continue through the screens, retain In alarm → flashrush-manual-alerts and select Update alarm.

Reopen each updated alarm and capture metric, dimension, threshold, missing data and SNS action. DLQ uses AWS/SQS, ApproximateNumberOfMessagesVisible, QueueName=flashrush-manual-dlq, ≥ 1. Worker uses AWS/Lambda, Errors, FunctionName=flashrush-manual-worker, ≥ 1. DLQ uses Maximum; Worker Errors uses Sum. Both use a 1-minute period and 1/1 datapoints to alarm.

Once the frontend works and the team agrees on a scenario, compare Alarm History with the email from that same test. Direct Publish in the SNS section confirms only the topic-to-inbox path.

### 5.3.9.9 Check log retention

Inspect retention on all three log groups to limit log storage in this practice environment.

**Step 1.** Open CloudWatch → Logs → Log groups.

**Step 2.** Select a Lambda API, Lambda Worker or API Gateway group.

**Step 3.** Locate Retention setting.

**Step 4.** If it differs from the baseline, set it to 7 days.

**Step 5.** Save and check again.

Repeat for all three groups.

![Seven-day retention for all three log groups](/images/5-Workshop/FLASHRUSH/evidence/5.3.9-CloudWatch/image-41.png)

*Figure 5.3.9.39. Seven-day retention for all three log groups.*

The Log groups image records 1 week (7 days) for all three groups.

### Verify results

Acceptance criteria:

| No. | Criterion | Expected result |
|---|---|---|
| 1 | Lambda API logs | Open the log group and inspect actual logs |
| 2 | Lambda Worker logs | Open the log group and inspect actual logs |
| 3 | API Gateway logs | Access logs are visible if enabled and requests have occurred |
| 4 | DLQ alarm | Correct metric, dimension and threshold ≥ 1 |
| 5 | Worker Errors alarm | Correct Errors metric for flashrush-manual-worker |
| 6 | Queue Age alarm | Correct metric, dimension and threshold ≥ 300 seconds |
| 7 | SNS notification | All three alarms target flashrush-manual-alerts |
| 8 | Log retention | All three groups retain logs for 7 days |

Review result: updated DLQ and Worker Errors configuration images show notBreaching. The list shows all three alarms in OK with Actions enabled. Seven-day retention was recorded for all three log groups. CloudWatch Alarm → SNS → email testing remains pending the agreed scenario.

### Common errors

Error 1: Log group cannot be found

Possible causes: Lambda has not been invoked, the Region is wrong or log-writing permission is missing.

Resolution: check the Region, invoke Lambda with a test event and verify execution-role log permissions.

Error 2: Metrics do not appear

Lambda or SQS may not yet have generated activity producing the required metric data.

Resolution: generate valid activity on the correct resource, check the time range and refresh metrics. Do not select another resource's metric.

Error 3: Alarm remains INSUFFICIENT_DATA

CloudWatch may not have enough data to evaluate it.

Resolution: check the metric, evaluation window and missing data treatment.

Error 4: CloudWatch alarm does not send email

Check alarm actions, SNS topic, access policy and email subscription status.

SNS can send to the endpoint only after subscription confirmation.

Error 5: Lambda Errors does not increase although the Worker needs retries

The Worker may use partial batch responses, returning failed record IDs without failing the Lambda invocation.

Resolution: inspect Worker logs, queue age, DLQ and throttles as well.

### Conclusion

CloudWatch plays an important role in monitoring and operating FLASHRUSH.

CloudWatch Logs lets learners inspect Lambda API and Worker executions and HTTP requests passing through API Gateway.

The three alarms detect abnormal DLQ message counts, Worker execution errors and SQS waiting time.

Connecting the alarms to SNS supports email notifications when an alarm enters its warning state.

However, alarms represent only their configured conditions and metrics. They do not replace inspection of logs, order states or business-test evidence.

### References

AWS Documentation Amazon CloudWatch: https://docs.aws.amazon.com/cloudwatch/

AWS Documentation Missing data in CloudWatch alarms: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html

AWS Documentation Amazon SQS metrics: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-available-cloudwatch-metrics.html

AWS Documentation Amazon CloudWatch Logs: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/WhatIsCloudWatchLogs.html

### Cognito mapping

The Monitoring API requires a staff JWT, backend permissions and CloudWatch read permissions on the API execution role. Owner/manager may use monitoring; support does not automatically receive access. Never log passwords, bearer tokens or verification codes.
