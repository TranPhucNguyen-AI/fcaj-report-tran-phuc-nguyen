---
title: "Week 3 Worklog"
date: 2026-10-05
weight: 3
chapter: false
pre: " <b> 1.3. </b> "
aliases: ["/1-worklog/week-03/"]
---

Period: 05/10/2026 to 11/10/2026.

### Week 3 objectives:

- Distinguish VPCs, subnets, CIDR, route tables and security groups.
- Check address ranges, route selection and inbound-rule matching with local models.
- Run a frontend-to-backend web exercise and use logs to distinguish missing routes from backend failure.

### Tasks to implement this week:

| Day | Task | Start date | Completion date | Reference |
| --- | --- | --- | --- | --- |
| Monday | VPC/subnet/CIDR basics; validate ranges, overlaps and outside-VPC candidates. | 05/10/2026 | 05/10/2026 | [Subnet CIDR](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html) |
| Tuesday | Visit the office and learn to read route tables; model IPv4 destination routing and longest-prefix matching locally. | 06/10/2026 | 06/10/2026 | [Route priority](https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html) |
| Wednesday | Source/protocol/port and simplified HTTP/SSH/database inbound-rule matching. | 07/10/2026 | 07/10/2026 | [Security groups](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html) |
| Thursday | Run local frontend/backend processes and proxy /api/health. | 08/10/2026 | 08/10/2026 | [HTTP server](https://docs.python.org/3.12/library/http.server.html) |
| Friday | Check 200, 404 and backend-down 502; compare access logs. | 09/10/2026 | 09/10/2026 | [HTTP client](https://docs.python.org/3.12/library/http.client.html) |
| Saturday and Sunday | Consolidate diagrams/evidence, stop servers, verify closed ports and update the worklog. | 10/10/2026 | Not recorded | [Template](https://github.com/thienluhoan/fcj-workshop-template) |

### Week 3 achievements:

I focus on where traffic goes and which component causes a failure. Local CIDR, route, inbound-rule and frontend/backend exercises connect networking concepts with observed responses.

<!-- aws-real-images:start -->
#### AWS Console practice: Inspect VPC, subnet and addressing

Inspected the subnet used by the supplementary EC2 instance and matched it to Instance summary. Its CIDR is 172.31.16.0/20 in us-east-1c, VPC vpc-08f04b16c6194b389. This is an existing default subnet. The lab security group had no inbound rules and the instance had no public IPv4, even though its subnet has an Internet route.

![The actual subnet shows its CIDR, Availability Zone, VPC and route table.](/images/aws-real-practice-2026-11-29/week03-vpc-subnet.png)

The actual subnet shows its CIDR, Availability Zone, VPC and route table.

Temporary lab resources were removed after capturing results and screenshots.
<!-- aws-real-images:end -->

#### 1. VPC, subnet and CIDR

A VPC is a logically isolated virtual network for an AWS account. A subnet is an address range in a VPC within one AZ. CIDR expresses a network address and prefix length; subnet ranges within a VPC must not overlap.

Used VPC 10.30.0.0/16 and subnets 10.30.1.0/24, 10.30.2.0/24. Both are contained and disjoint. The program also correctly detected an overlapping range and an outside-VPC candidate: all five checks passed.

Each /24 has 256 addresses; under standard AWS IPv4 subnet reservations, five are reserved, leaving 251 assignable. The script calculated these values; they are not an account inventory.

![VPC and two illustrative subnets](/images/week-03-concepts/vpc-subnets.en.svg)

Sources: [VPC](https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html), [Subnet sizing](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html).

#### 2. Route tables and paths

Routes map destinations to forwarding targets. These IPv4 examples use longest-prefix selection. All three checks passed: an in-VPC destination selects local; an external destination in the public example selects an illustrative IGW; the local-only private example has no route for the external destination.

This models route selection, not packet forwarding through AWS. An IGW default route alone does not establish instance Internet connectivity; IP addressing and traffic controls also matter.

Sources: [Route tables](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html), [Priority](https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html).

#### 3. Security groups and inbound rules

Security groups control allowed inbound/outbound traffic for associated resources. Source, protocol and port describe matching conditions. AWS security groups are stateful; this exercise only models basic inbound matching.

| Model case | Result |
| --- | --- |
| TCP 80 from any source with an allow rule | Allowed by the model. |
| TCP 22 from the example administrator address | Allowed by the model. |
| TCP 22 from another address | No matching allow rule. |
| TCP 3306 without a rule | No matching allow rule. |

All four checks passed. Administrator addresses are documentation examples, not the user's actual IP. No AWS or OS firewall rules were applied. Return traffic, NACLs and full security-group behavior are outside the model.

Source: [Security groups](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html).

#### 4. Local frontend and backend

Ran two separate processes. Frontend serves the page and forwards /api/health to backend /health, returning JSON to the browser. Both bind only to 127.0.0.1.

![Frontend-to-backend flow](/images/week-03-concepts/web-proxy.en.svg)

![Browser receiving HTTP 200 and backend JSON](/images/week-03-practice/frontend-backend.png)

Two loopback processes are not equivalent to two AWS subnets. This is a small exercise to prepare for later web integration.

#### 5. Responses, failures and cleanup

| Real local test | Result | Observation |
| --- | --- | --- |
| GET / | 200 | Correct HTML page title. |
| GET /api/health with backend running | 200 | JSON service week3-backend, status ok. |
| GET /missing | 404 | Frontend runs but the route is absent. |
| GET /api/health after backend stop | 502 | Frontend runs but backend is unavailable. |

All four tests passed. Saved labeled frontend/backend logs. Both test servers were stopped and ports verified closed. The screenshot-preview processes were also stopped and externally checked.

