---
title: "5.2 AWS Console prerequisites"
weight: 2
draft: false
---

## 5.2.1 Prepare in AWS Console

Create regional resources in US East (N. Virginia), Region code us-east-1. Resource names use the flashrush-manual- prefix to identify this exercise. Replace YOUR_AWS_ACCOUNT_ID in policy templates with your 12-digit AWS account ID.

### 5.2.1.1 Sign in to the correct account and Region

1. Open [Console us-east-1](https://us-east-1.console.aws.amazon.com/console/home?region=us-east-1#).

2. Sign in with the IAM user provided to you. If AWS requires an initial password change, complete it on the AWS website.

3. Open the account menu at the upper right and check Account ID **YOUR_AWS_ACCOUNT_ID**.

4. In the Region menu, select **US East N. Virginia us-east-1**.

5. Use the search bar to open each service. Multiple tabs can help when copying ARNs and URLs between configuration pages.

6. Console practice does not require creating an access key. Do not store passwords in Lambda, S3 or an .env file.

IAM and CloudFront are global services. Keep regional services in us-east-1 throughout the exercise.

### 5.2.1.2 Resource names and notes to retain

| Group | Exercise names |
|---|---|
| DynamoDB | flashrush-manual-products; flashrush-manual-orders; flashrush-manual-campaigns; flashrush-manual-customers; flashrush-manual-business |
| SQS | flashrush-manual-orders; flashrush-manual-dlq |
| IAM | flashrush-manual-api-role; flashrush-manual-worker-role |
| Lambda | flashrush-manual-api; flashrush-manual-worker |
| API Gateway | flashrush-manual-api |
| S3 | flashrush-manual-web-YOUR_AWS_ACCOUNT_ID-us-east-1 |
| CloudFront OAC and Function | flashrush-manual-oac; flashrush-manual-spa-rewrite |
| SNS | flashrush-manual-alerts |

Before selecting Create, search the resource list to avoid duplicates. For resources supporting tags, add Project=FLASHRUSH and Environment=manual. An SQS queue and a DynamoDB table may share a name because they belong to different services.

Create a local notes file and update it after each step. Record the five table ARNs, main queue URL and ARN, DLQ ARN and the two IAM roles. You also need the API endpoint, CloudFront Distribution ID, CloudFront domain and SNS Topic ARN for later configuration. Do not include order tokens in shared notes.

### 5.2.1.3 Prepare source code

The application folder is `<DUONG_DAN_TOI_THU_MUC_APP>`, containing backend and frontend.

- In the Lambda editor, create five files at the root: app.py, business.py, customer.py, monitoring.py and vouchers.py. Take all five from the same commit. The API uses handler app.api; the Worker uses app.worker.

- Once the API URL is available, follow section 5.4.1 to build frontend/dist locally and upload its files using S3 Console.

- If reusing an existing dist, check the API URL in the built files before uploading.

Open Service Quotas, choose AWS Lambda and inspect Concurrent executions for the account's concurrency limit. The exercise Worker processes at most 5 batches concurrently. The API and other applications share this quota, so check it before increasing load.

## 5.2.2 Before-you-start checks

- [ ] The account has permission to use DynamoDB, SQS, IAM, Lambda, API Gateway, S3, CloudFront, CloudWatch, SNS and Cognito; obtain the required permissions first if role creation or policy editing is unavailable.
- [ ] The learner has verified the account ID and selected `us-east-1`.
- [ ] Check whether `flashrush-manual-*` resources already exist; do not overwrite another team's resources.
- [ ] Plan cost monitoring and understand that Budgets/Alerts notify rather than automatically stop overspending.
- [ ] Have `backend/app.py` and `frontend/` in the application root, with permission to run local build tools.
- [ ] Record resources to be created for cleanup in section 5.6.

Proceed to [5.3 Create AWS services]({{< relref "/5-Workshop/5.3-Infrastructure/" >}}) only after these conditions are met.

## Retrieve the correct source revision

The Workshop uses commit `a870b73bc225454d43b4394f975c00b210c8b50f` for both frontend and backend. This revision is pinned to match the instructions and may differ from the latest main branch. If an existing source copy has no provenance manifest, retrieve it again with Git. These commands download source locally and do not create AWS resources:

```powershell
git clone https://github.com/kinnynee/FLASHRUSH-Serverless-Flash-Sale.git
Set-Location FLASHRUSH-Serverless-Flash-Sale
git checkout --detach a870b73bc225454d43b4394f975c00b210c8b50f
if ($LASTEXITCODE -ne 0) { throw 'Khong lay duoc baseline' }
$workshopSha = git rev-parse HEAD
if ($LASTEXITCODE -ne 0 -or $workshopSha -ne 'a870b73bc225454d43b4394f975c00b210c8b50f') { throw 'Unexpected source revision' }
Set-Location FLASHRUSH-Serverless-Flash-Sale
Test-Path backend/app.py
Test-Path frontend/package-lock.json
```

Both Test-Path commands must return True. The nested FLASHRUSH-Serverless-Flash-Sale directory inside the repository is the application root; retain this structure. If a clone already exists, save your changes before checkout and do not run reset --hard.

Use Node.js 22.12 or later and npm ci to install dependencies from package-lock. Lambda runs Python 3.12. Git and Node.js support source retrieval and local builds; infrastructure is still created through AWS Console. This application version requires all five tables—Products, Orders, Campaigns, Customers and Business—plus Cognito, all public and authenticated routes, and five Lambda modules. Configure the complete set before testing.

Use flashrush-manual as the resource prefix. If several people share an account, agree on naming with the person responsible before creating resources. Follow the Console steps rather than substituting scripts/deploy/deploy.py or deleting a stack.

## Full-version configuration

Complete the preparation on this page and [5.3.10 Cognito]({{< relref "/5-Workshop/5.3-Infrastructure/5.3.10-Cognito/" >}}). Each manual environment must use its own User Pool, app client and tables; do not fill in values from the reference lab.

Before copying modules or building, verify that git rev-parse HEAD returns `a870b73bc225454d43b4394f975c00b210c8b50f`. If this commit cannot be retrieved, stop and check the repository rather than switching to main or guest-only source. When comparing with the lab, read the release notes: a deployment may update only selected components, so AWS modules do not necessarily all match main.

Add UserPoolId, UserPoolClientId, JWT authorizer ID, CustomersTable and BusinessTable to the resource inventory. Obtain values from the environment being built instead of hardcoding reference lab IDs.

Create DynamoDB and SQS first, then the Cognito pool, app client and groups using steps 1–6 of section 5.3.10. Continue with IAM, Lambda, API Gateway and JWT, then S3 and CloudFront. Finally configure SNS and CloudWatch and test. Although listed as 5.3.10, Cognito is required before integrating Lambda and the API.

### Cross-check Cognito configuration

Before integration, record AccountId, Region, UserPoolId, UserPoolClientId, issuer, API URL and CloudFront origin to compare configuration across services.
