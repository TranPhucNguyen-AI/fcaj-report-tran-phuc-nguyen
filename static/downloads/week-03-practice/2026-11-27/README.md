# Week 3 network and web practice

Schedule: 5–11 October 2026. Actual assisted execution: 27 November 2026.

Run: python tools/run-week3-network-lab.py --operator student
Preview: python tools/run-week3-network-lab.py --operator student --preview
Stop preview with Ctrl+C. Tests automatically stop their temporary servers.

Five CIDR checks, three simplified static IPv4 route selections and four inbound-rule matches run locally. They are not live AWS/VPC/firewall enforcement. Four real loopback HTTP tests cover the frontend page, healthy backend, missing route and stopped backend. No AWS resources or host firewall rules are changed. Python standard-library servers are for this educational lab, not production.

Evidence: results.json, network-models.json, http-access.log, summary.txt and preview-results.json. Re-running on the same date updates that day's result files. A static HTML copy is in demo/index.html; it intentionally disables API calls when opened through the report download path. Use --preview to inspect a live local backend.
