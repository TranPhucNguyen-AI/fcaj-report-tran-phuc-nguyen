# Week 7 evidence — 29/11/2026

Scheduled period: 02–08/11/2026. Actual operator: assistant. Student completion during the scheduled period is not confirmed.

Run from the report root:

    python tools/run-week7-operations-lab.py --date YYYY-MM-DD --operator student --profile nguyen-report

Use the actual execution date. Reusing a date replaces evidence in that date's directory; archive it first when preserving an earlier run. Requires Python 3.11+, AWS CLI v2, and an authenticated profile for account 444301506879. No third-party Python packages required. IAM simulator access is required; AccessDenied is recorded as a failed simulation, never treated as success.

AWS operations: sts:GetCallerIdentity and iam:SimulateCustomPolicy only. S3 ARNs are examples; no S3 requests, deployed policies, IAM roles, log groups, billing queries or infrastructure changes. The CLI caller was root; the example policy does not constrain that caller.

Local exercise: loopback-only HTTP server, synthetic per-run Bearer token, in-memory notes, environment validation, selected JSON log fields, deliberate storage fault, recovery and cleanup. No real AWS credentials are passed to the API or copied into evidence. Bearer authentication is an exercise, not Cognito or IAM. No frontend or Week 6 storage integration is claimed.

Results: 6/6 AWS simulations, 20/20 local checks; 10 HTTP requests, including two deliberate 503s. Server/thread/port/data cleanup verified. Readiness differs from process liveness. No CloudWatch, Lambda or alarm deployment, production uptime claim or performance benchmark. The account's total bill and Free Tier eligibility were not assessed.

Files: results.json, identity.json, exercise-policy.json, six simulator request/response pairs, iam-results.json, http-responses.json, access.jsonl, metrics.json, week-07-plan.csv and summary.html. Mirrors live under submission/week-07-practice/2026-11-29/.

References:
- https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html
- https://docs.aws.amazon.com/service-authorization/latest/reference/list_s3.html
- https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html
- https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-loggroups.html
