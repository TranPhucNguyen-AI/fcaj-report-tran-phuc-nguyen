# Week 4 S3 evidence and local verification

Schedule: 12–18 October 2026. Original assisted S3 session and verification date: 27 November 2026.

Run from the report folder: python tools/check-week4-s3-evidence.py --operator student

The script verifies the actual saved original/downloaded sample, compares bytes and SHA-256, detects a changed local copy and practices key encoding. It does not upload, call AWS APIs or rerun the original lab. Source captures are archived at submission/week-04-practice/source-lab for repeatability. Re-running on the same date updates local verification outputs.

results.json distinguishes saved cloud results from local checks. cleanup-observation.json is a separate read-only Console observation of the general-purpose bucket list. The original images and S3 session record retain their original paths and date. Final session-specific billing is not yet available. No static website hosting or CloudFront deployment is claimed.
