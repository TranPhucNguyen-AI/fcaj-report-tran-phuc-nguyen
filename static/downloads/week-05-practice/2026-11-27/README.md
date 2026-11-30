# Week 5 local HTTPS/cache lab

Scheduled: 19–25 October 2026. Actual assisted execution: 27 November 2026.

Run from the report directory: python tools/run-week5-cache-lab.py --operator student

Requires Python and OpenSSL from the existing Git for Windows installation. Creates three temporary loopback servers, verifies localhost TLS using a temporary explicitly trusted certificate, checks MISS/HIT, real TTL expiry, local invalidation, no-store and 404, then stops servers and removes the private key. It does not change the system trust store or create AWS resources. The public certificate is retained only as a lab artifact; do not install it system-wide. The HTML preview is not the measured HTTPS endpoint.

results.json and access.log are local evidence. console-observation.json records read-only pricing/form inspection. cloudfront-readiness.json is preparation, not an applied deployment. No CloudFront access logs, OAC, AWS invalidation, S3 origin or cloudfront.net website were created. Re-running on the same date updates that day's local outputs and public test certificate.
