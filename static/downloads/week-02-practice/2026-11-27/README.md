# Week 2 local practice

Scheduled period: 28 September to 4 October 2026. Actual assisted execution: 27 November 2026.

Run from the report directory: python tools/run-week2-local-lab.py --operator student

Uses Git Bash on Windows, OpenSSH, Python and the workspace AWS CLI. It creates only local lab files, runs an ephemeral loopback HTTP server and shuts it down, reads example SSH settings, and generates an EC2 input skeleton offline. It does not authenticate to AWS, create cloud resources or connect to an EC2 server. The HTTP server is for learning only.

results.json contains actual outcomes. shell-output.txt, http-access.log and ssh-client-check.txt are evidence. ec2-input-skeleton.json is an incomplete parameter template, not a ready-to-run deployment. The sample HTML can be viewed through the report download route; that preview is separate from the ephemeral test endpoint recorded in results.json.
