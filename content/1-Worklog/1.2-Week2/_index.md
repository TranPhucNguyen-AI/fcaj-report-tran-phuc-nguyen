---
title: "Week 2 Worklog"
date: 2026-09-28
weight: 2
chapter: false
pre: " <b> 1.2. </b> "
aliases: ["/1-worklog/week-02/"]
---

Period: 28/09/2026 to 04/10/2026.

### Week 2 objectives:

- Practice introductory shell commands before working on Linux.
- Run a small local webpage, inspect HTTP responses and read access logs.
- Distinguish EC2 components and prepare SSH tools/knowledge before AWS deployment.

### Tasks to implement this week:

| Day | Task | Start date | Completion date | Reference |
| --- | --- | --- | --- | --- |
| Monday | Shell paths, pwd, ls and mkdir in Git Bash. | 28/09/2026 | 28/09/2026 | [Git for Windows](https://gitforwindows.org/) |
| Tuesday | Create, read, copy, rename and search files; compare results. | 29/09/2026 | 29/09/2026 | [Git for Windows](https://gitforwindows.org/) |
| Wednesday | Run a local web server; check GET, HEAD, 404 and access logs. | 30/09/2026 | 30/09/2026 | [Python HTTP server](https://docs.python.org/3.12/library/http.server.html) |
| Thursday | Visit the office and learn to distinguish AMIs, instance types, EBS and security groups; generate offline sample EC2 parameters. | 01/10/2026 | 01/10/2026 | [EC2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html) |
| Friday | Attend Fireside Chat with Dr. Werner, check OpenSSH, read sample connection settings and review the prerequisites for SSH access to EC2. | 02/10/2026 | Not recorded | [SSH prerequisites](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/connect-linux-inst-ssh.html) |
| Saturday and Sunday | Consolidate notes, diagrams and evidence; verify lab-server cleanup and update the worklog. | 03/10/2026 | 03/10/2026 | [Report template](https://github.com/thienluhoan/fcj-workshop-template) |

### Week 2 achievements:

I study shell operations and web-server responses before working with EC2. The Windows Git Bash/Python exercise connects commands with file results and HTTP responses.

<!-- aws-real-images:start -->
#### AWS Console practice: Run Linux and HTTP on EC2

Launched one Amazon Linux t3.micro instance with IMDSv2 required and no public IPv4. User data ran whoami, uname, pwd, python3 --version and an HTTP server at 127.0.0.1:8080. curl received HTTP/1.0 200 OK. Commands ran through user data and were inspected in System log; this was not an interactive SSH session.

![The t3.micro instance is Running and has no public IPv4.](/images/aws-real-practice-2026-11-29/week02-ec2-running.png)

The t3.micro instance is Running and has no public IPv4.

![System log records Linux, Python 3.9.25 and HTTP 200.](/images/aws-real-practice-2026-11-29/week02-ec2-linux-http.png)

System log records Linux, Python 3.9.25 and HTTP 200.

Temporary lab resources were removed after capturing results and screenshots.
<!-- aws-real-images:end -->

#### 1. Shell and file operations

Ran pwd, ls, mkdir, printf, cat, cp, mv, grep, wc and cmp in an isolated lab directory. Created intro.txt with two lines, copied/renamed it to renamed.txt, verified identical contents and found the HTTP line using grep.

| Commands | Purpose in the exercise |
| --- | --- |
| pwd, ls | Inspect the working directory and files. |
| mkdir, printf, cat | Create a directory, write and read a file. |
| cp, mv | Copy and rename a file. |
| grep, wc, cmp | Search, count lines and compare files. |

The commands run in Bash/MSYS on Windows, helping me become familiar with shell operations before working on Linux.

#### 2. Web server and HTTP checks

Created an HTML page and served it using Python http.server bound to loopback 127.0.0.1, so it is accessible only from the local machine.

| Request | Actual result | Meaning |
| --- | --- | --- |
| GET /index.html | 200; body matches the source HTML | Correct page content returned. |
| HEAD /index.html | 200; zero-byte body | Headers without a response body. |
| GET /missing-page.html | 404 | The server responds but the requested file is absent. |

All three cases matched expectations. The deliberate 404 is different from inability to connect. Access logs were saved; the server was stopped and its port verified closed.

![Local HTTP flow](/images/week-02-concepts/http-flow.en.svg)

![Local lab page opened in a browser](/images/week-02-practice/http-demo.png)

#### 3. EC2 concepts and preparation

An EC2 instance is a virtual server. An AMI supplies its OS/software template; instance type determines compute configuration. EBS supplies block storage, and security groups control allowed network traffic.

![EC2 component concepts](/images/week-02-concepts/ec2-basics.en.svg)

The diagram explains concepts rather than deployed architecture. Used the CLI to generate sample run-instances input JSON with generate-cli-skeleton input, then read the JSON successfully. The command only generates an offline template; it does not call an API or create EC2 resources. The template has not been filled in for deployment.

Sources: [EC2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html), [CLI](https://docs.aws.amazon.com/cli/latest/reference/ec2/run-instances.html).

#### 4. SSH preparation

OpenSSH_for_Windows_9.5p2 ran successfully. ssh -G printed the configuration for a documentation-only example address, including user ec2-user and port 22; it made no network connection.

A real EC2 SSH connection still needs a ready instance, network reachability, suitable source-specific security-group access and correct login details for the AMI.

Source: [EC2 SSH](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/connect-linux-inst-ssh.html).

#### 5. Issues and consolidation

Docker's Linux engine was unavailable, so the shell exercise used Git Bash.

Key distinctions are shell commands versus a Linux environment, HTTP 404 versus connection failure, and SSH preparation versus a successful connection.

Additional sources: [Git for Windows](https://gitforwindows.org/), [Python HTTP server](https://docs.python.org/3.12/library/http.server.html).


