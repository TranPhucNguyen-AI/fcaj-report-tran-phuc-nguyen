# Week 6 local notes API

Schedule: 26 October-1 November 2026. Actual assisted execution: 27 November 2026.

This is a Python HTTP adapter and handler using real official DynamoDB Local, not deployed AWS Lambda or API Gateway. In-memory data is discarded after cleanup. The HTML form reads/writes local notes only. It does not modify the flash-sale project.

## Prerequisites

Python 3.12+ and Boto3; Java 17+; official DynamoDB Local v3.x. On this workspace Boto3 is isolated in `.tools/week6-python-libs` and the Java archive in `.tools/dynamodb-local-v3`, outside the report ZIP. To reproduce elsewhere, install Boto3 in a Python virtual environment and download/extract DynamoDB Local from the official guide after verifying its published SHA-256. Do not copy your AWS access keys into this exercise.

- Setup: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamoDBLocal.DownloadingAndRunning.html
- Download used: https://d1ni2b6xgvw0s0.cloudfront.net/v3.x/dynamodb_local_latest.zip
- Checksum: https://d1ni2b6xgvw0s0.cloudfront.net/v3.x/dynamodb_local_latest.zip.sha256
- Exact checksum/version: environment.json. Dependencies are not bundled in the ZIP.

## Run from the report directory

With Java on PATH and workspace defaults: `python tools/run-week6-api-lab.py --operator student`

With explicit installation paths: `python tools/run-week6-api-lab.py --operator student --java "C:/path/to/java.exe" --dynamodb-home "C:/path/to/dynamodb-local"`

For an interactive browser run add `--preview --stop-file "C:/path/to/new-stop-file"`. Read the printed URL, add a note and mark it complete. Create that stop file to request graceful cleanup; the preview also stops after 10 minutes. Choose a previously nonexistent stop file. Do not force-kill Python while Java is running. Only the HTTP adapter explicitly binds 127.0.0.1; DynamoDB Local uses its default listener on a temporary port. Run on a trusted development machine.

The runner uses explicit dummy credentials, a loopback database endpoint, disabled telemetry and no cloud clients. It creates a unique local table and deletes it before stopping Java. Native resources are not shared concurrently without a lock. Results are written under static/downloads/week-06-practice/<current Asia/Bangkok date>/. Rerunning on the same date replaces that day's outputs; archive prior evidence first. Completed report entries are not automatically rewritten by student reruns.

## Evidence

results.json: 16 automated HTTP cases and cleanup. data-snapshots.json: stored items after create/update/delete. event-response.json: successful local HTTP-v2-shaped event, not an AWS invocation capture. access.log: automated requests. preview-* files: browser interactions and separate cleanup. dynamodb.log: official Java program version/configuration. cloud-readiness.json: unverified deployment work. api-demo.png is saved under static/images/week-06-practice/.

The form's final GET and stored done=true were checked before screenshot capture. Its missing favicon returns 404 without affecting CRUD. No authentication, IAM enforcement, managed-service scaling or production error handling is claimed.
