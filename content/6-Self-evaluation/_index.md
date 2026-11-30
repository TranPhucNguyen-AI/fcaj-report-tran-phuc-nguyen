---
title: "Self-evaluation"
weight: 6
chapter: false
draft: false
pre: "<b>6. </b>"
---

From the start of my internship on **21/09/2026** to the time of this review, I have studied AWS fundamentals, worked through small exercises, and explored the **FLASHRUSH** project. My assigned scope covers **Lambda, API Gateway, and S3**. This process has helped me understand how a request travels from the interface to the backend and how its data is processed.

I rate my internship progress as **Fair to Good**, with learning ability, initiative, willingness to improve, and source attribution as particular strengths. I have made progress in reading documentation, checking results, and explaining what I have learned. Technically, I continue to strengthen my independent deployment and troubleshooting skills when several services work together.

## Evaluation by criterion

| No. | Criterion | Specific comment | Good | Fair | Average |
| --- | --- | --- | --- | --- | --- |
| 1 | **Technical knowledge and skills** | I can explain the roles of IAM, S3, API Gateway, and Lambda; I need more practice with permissions and integration. | | X | |
| 2 | **Ability to learn** | I organize knowledge by week, consult AWS documentation, and explain it in Worklogs and blog content. | X | | |
| 3 | **Initiative** | I proactively break down my Lambda, API Gateway, and S3 learning according to my assigned tasks from Week 8 and identify topics to explore before integration. | X | | |
| 4 | **Responsibility** | I pay attention to checking results and recording gaps; I need to follow tasks through to completion. | | X | |
| 5 | **Discipline** | I organize my learning by week, but need to update notes after each session to avoid a backlog. | | X | |
| 6 | **Willingness to improve** | I recognize areas to strengthen in IAM and integration testing and identify the next review and practice activities. | X | | |
| 7 | **Communication** | I practice explaining knowledge through articles and the report; my questions need clearer context, errors, and attempted steps. | | X | |
| 8 | **Teamwork** | I have identified my scope and coordination points; there are not yet enough handover results to justify a higher rating. | | X | |
| 9 | **Professional conduct** | When compiling articles, I take care to name authors and sources and distinguish reference material from my own content and contributions. | X | | |
| 10 | **Problem-solving** | The exercises teach me to compare HTTP responses with logs and narrow down faults; I still need more independence. | | X | |
| 11 | **Contribution to the project/organization** | I focus on understanding and organizing the Lambda, API Gateway, and S3 content for the Workshop; personal deployment results still need to be added. | | X | |
| 12 | **Overall** | I rate my learning process and progress as Good, with Fair technical proficiency and strengths in learning, initiative, and willingness to improve; I continue to strengthen independent deployment skills. | X | | |

These ratings reflect my own review of the learning and tasks documented in the report. Punctuality, attendance, and the effectiveness of actual collaboration need to be checked against attendance records and the supervisor's feedback.

## Reviewing results and personal contribution

I follow the company's arrival and departure times, have no rule violations, attend all approved office days, and prepare and bring my own equipment.

In [Week 6]({{< relref "/1-Worklog/1.6-Week6/" >}}), the API exercise with DynamoDB Local passed **16/16 checks** after a bounded startup wait was added for Java. In [Week 7]({{< relref "/1-Worklog/1.7-Week7/" >}}), I studied how to match request IDs with logs when an API fails. These exercises helped me understand that one successful run is insufficient: invalid input and dependency failures also need checking. These are local practice results and do not replace tests on AWS.

From [Week 8]({{< relref "/1-Worklog/1.8-Week8/" >}}), I read Lambda handlers, API Gateway routing and CORS configuration, and the frontend files to be stored on S3. My contribution so far is most clearly reflected in understanding and organizing the material within my assigned scope. The [Workshop]({{< relref "/5-Workshop/" >}}) uses shared project documentation; I claim only my own work, rather than all team results as a personal contribution.

## Areas to improve

- **Independent deployment:** repeat a small API Gateway-to-Lambda flow in an authorized environment and retain the request, response, and logs for checking.
- **Permissions:** explain the operator's permissions separately from the execution role; test allowed and denied cases within the exercise scope.
- **Clear coordination:** record the endpoint, data structure, and S3 configuration for handover; agree on these with the frontend before joint testing.
- **Regular progress tracking:** record completed work, results, and the next step after each session; review outstanding items at the end of each week before updating the report.
