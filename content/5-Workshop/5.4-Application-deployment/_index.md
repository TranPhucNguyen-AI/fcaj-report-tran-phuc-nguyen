---
title: "5.4 Build and publish the application"
weight: 4
draft: false
---

**Prerequisites:** Complete section 5.3. In particular, have the HTTP API endpoint, private S3 bucket and CloudFront distribution from the same manual environment.

**Backend:** Section 5.3 creates two Lambda functions and all five modules from the baseline. If incomplete, return to **5.3.4**. Do not use Lambda code from another project.

## 5.4.1 Local React build appendix

This step generates application files; it does not deploy AWS resources. S3 does not compile React or unpack a frontend ZIP. Use only dist with a verified source SHA and API/Cognito settings for the same environment; rebuild from source if uncertain.

### 5.4.1.1 Create configuration in the editor

1. Open the frontend folder in VS Code.

2. Create `.env.local` beside package.json.

3. Paste the following, replacing the URL with the manual endpoint from 5.3.5 without appending /products.

```dotenv
VITE_ORDER_MODE=http
VITE_API_BASE_URL=https://YOUR_API_ID.execute-api.us-east-1.amazonaws.com
VITE_COGNITO_REGION=us-east-1
VITE_COGNITO_CLIENT_ID=YOUR_PUBLIC_CLIENT_ID
VITE_DEMO_SERVICE_ERROR=false
```

4. Save. Never put secrets in VITE variables because their values enter public JavaScript.

5. Node.js 22.12 or later is required; the project machine has run Node 24.

### 5.4.1.2 Build and return to Console

Open the VS Code terminal and run these local-only commands:

```powershell
Set-Location '<DUONG_DAN_TOI_THU_MUC_APP>\frontend'
Remove-Item Env:VITE_ORDER_MODE -ErrorAction SilentlyContinue
Remove-Item Env:VITE_API_BASE_URL -ErrorAction SilentlyContinue
Remove-Item Env:VITE_DEMO_SERVICE_ERROR -ErrorAction SilentlyContinue
Remove-Item Env:VITE_COGNITO_CLIENT_ID -ErrorAction SilentlyContinue
Remove-Item Env:VITE_COGNITO_REGION -ErrorAction SilentlyContinue
npm.cmd ci
if ($LASTEXITCODE -ne 0) { throw 'Cai dependency that bai' }
npm.cmd run lint
if ($LASTEXITCODE -ne 0) { throw 'Lint failed' }
npm.cmd test
if ($LASTEXITCODE -ne 0) { throw 'Tests failed' }
npm.cmd run build
if ($LASTEXITCODE -ne 0) { throw 'Build that bai, khong upload' }
```

Remove-Item here removes variables only from the current terminal environment, not files. It prevents Vite from reading an old shell API URL instead of .env.local. Wait for a successful build and inspect index.html and assets in frontend/dist. Return to 5.4.3 and upload using S3 Console.

Changing the API URL requires rebuilding. Do not upload src, package.json or an unextracted ZIP as a substitute for dist files.

## 5.4.2 Prepare the built frontend files

After obtaining the API endpoint in 5.3.5, complete **5.4.1** to generate frontend/dist pointing to the manual API, then return here. S3 does not build React source; src/package.json cannot replace dist.

## 5.4.3 Upload the frontend through S3 Console

In the bucket, choose Upload and select **the contents of frontend/dist**, including index.html, assets, images and other build files. Do not upload dist itself as a dist/ prefix.

Use the upload interface throughout:

1. Bucket → Objects → Upload → **Add folder**. Select assets inside dist, then images and any other folders.

2. Add files and select other root files, temporarily excluding index.html.

3. Upload → wait until all show Succeeded → Close.

4. Upload again → Add files → select only dist/index.html.

5. Under Properties → Metadata, if available, add Cache-Control=no-cache; it can also be edited later in object Properties.

6. Upload and wait for Succeeded.

7. Objects must show index.html at the root, with assets/ and images/, rather than dist/index.html.

8. Open index.html → Properties → Metadata and verify Content-Type=text/html.

9. Open a .js file and verify a JavaScript MIME type; .css must use text/css. Edit and save metadata if incorrect.

10. Do not grant public read access. After updating the website, invalidate CloudFront as in 5.4.4.

**Checkpoint:** index.html is at the bucket root. An anonymous object URL being denied is expected at this stage.

## 5.4.4 Connect the CloudFront website to the HTTP API

1. Return to API Gateway → CORS and add `https://YOUR_DOMAIN.cloudfront.net`.

2. Wait for the distribution to finish deploying.

3. Open the HTTPS homepage, visit a product, place a test order and open My Orders.

4. Directly refresh `/products/manual-sku-001` and `/orders`.

5. In DevTools → Network, products/orders must call the manual API rather than only run browser mocks.

6. Open `/assets/definitely-missing.js`: expect 403/404 rather than index.html returned with 200.

7. After a frontend change, create invalidation `/*` in Invalidations and wait for Completed.

Managed-CachingOptimized has a minimum TTL; no-cache on index does not guarantee immediate CDN cache bypass. After each Console upload, create the invalidation described in 5.4.4. Design and test a different production cache policy separately if needed.

**Checkpoint:** the CloudFront homepage returns 200, product routes survive refresh, S3 objects remain private and order placement uses the real API. Check /auth, /account/orders, /cart/checkout and /admin permissions in 5.5; HTTP 200 does not establish authorization.

## 5.4.5 Deployment checkpoint

- [ ] `frontend/dist/index.html` is uploaded at the S3 bucket root, not under `dist/`.
- [ ] S3 retains Block Public Access and CloudFront uses OAC.
- [ ] The HTTP API endpoint is configured during the React build.
- [ ] CORS includes the exact CloudFront HTTPS origin.
- [ ] The homepage and product detail page open through CloudFront; route refresh does not fail.
- [ ] DevTools Network shows `/products` requests going to the manual API Gateway rather than only reading mocks.

Next: [5.5 Testing and monitoring]({{< relref "/5-Workshop/5.5-Testing-and-monitoring/" >}}).

## Align the build with the source baseline

Use the application root at the commit pinned in 5.2. Do not use ZIPs/snapshots without provenance. Home/Listing/Detail read products and campaigns over HTTP. If schema/campaign data is missing, fix the configuration rather than switching to mocks to hide errors. Guest purchases use /checkout; /orders is guest history associated with the browser/API. The full version must also test authenticated carts, vouchers, admin and monitoring with Cognito and all five tables configured.

Do not configure another environment's VITE_COGNITO_CLIENT_ID or VITE_COGNITO_REGION in .env.local. Remove existing terminal values for these two variables before building. Rebuild after endpoint changes; do not upload .env files or secrets to S3.

For a new upload, retain the previous dist for rollback, upload assets before index, check file hashes/names and MIME types, invalidate `/*` and wait for Completed. Do not delete older assets while browsers might retain older index files. Roll back using the saved dist in the same upload order, then invalidate.

## Full-version configuration

Use the complete configuration on this page together with [5.3.10 Cognito]({{< relref "/5-Workshop/5.3-Infrastructure/5.3.10-Cognito/" >}}). Do not mix a lab User Pool/client/tables with another manual environment.

A full-feature build requires a Cognito public client from **the same environment** as the API:

```dotenv
VITE_ORDER_MODE=http
VITE_API_BASE_URL=https://YOUR_API_ID.execute-api.us-east-1.amazonaws.com
VITE_COGNITO_REGION=us-east-1
VITE_COGNITO_CLIENT_ID=YOUR_PUBLIC_CLIENT_ID
VITE_DEMO_SERVICE_ERROR=false
```

The Pool ID belongs to the backend. Do not place client secrets, passwords or access tokens in frontend .env files. Rebuild after API/client changes. Run npm ci, lint, test and build; do not upload .env files. Customers/admins sign in at `/auth`; the `/auth/me` role check selects `/admin` for owner/manager/support, `/admin/inventory` for warehouse, or `/account` for customers. Detailed authorization remains enforced by the API.

Current CI/CD automatically releases the **lab frontend** after main pushes/checks; it does not provision infrastructure or deploy the backend. A separate manual Console environment must not assume the pipeline updates its bucket. The backend must be compatible before a frontend depends on new APIs. Record each delivered commit/artifact; a successful pipeline log does not establish data/schema migration.

### Cognito mapping

Use VITE_API_BASE_URL, VITE_COGNITO_CLIENT_ID and VITE_COGNITO_REGION from the same environment. The shared /auth page calls /auth/me for the role. Frontend-only CI does not update Cognito, API routes or Lambda.
