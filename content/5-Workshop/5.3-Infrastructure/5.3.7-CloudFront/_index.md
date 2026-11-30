---
title: "5.3.7 Amazon CloudFront"
weight: 7
draft: false
---

Objective: OAC, HTTPS, bucket policies and a SPA Function.

Prerequisites: complete [5.2 Preparation]({{< relref "/5-Workshop/5.2-Prerequisite/" >}}) and the preceding 5.3 sections. Use us-east-1 and replace YOUR_AWS_ACCOUNT_ID with the learner's correct account ID.

### 5.3.7.1 Create the distribution and OAC

Open AWS Management Console → search CloudFront → Distributions → Create distribution:

![Open CloudFront distributions](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/update-001.png)

*Figure 5.3.7.1. Open CloudFront distributions.*

Step 1 Choose a plan:

Select Pay as you go on the right, rather than Flat-rate plans.

Select Next.

Check that Pay as you go has a blue outline.

![Select Pay as you go](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/image-02.png)

*Figure 5.3.7.2. Select Pay as you go.*

Step 2 Get started:

Distribution name: enter flashrush-manual-web or another recognizable name.

Distribution type: retain Single website or app.

Select Next.

![Name the distribution](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/image-03.png)

*Figure 5.3.7.3. Name the distribution.*

Step 3 Specify origin:

Origin type: select Amazon S3.

![Select an Amazon S3 origin](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/image-04.png)

*Figure 5.3.7.4. Select an Amazon S3 origin.*

Origin: select Browse S3 and choose the correct bucket REST endpoint:

flashrush-manual-web-YOUR_AWS_ACCOUNT_ID-us-east-1.s3.us-east-1.amazonaws.com

Origin path: leave blank.

![Select the correct S3 REST bucket origin](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/update-005.png)

*Figure 5.3.7.5. Select the correct S3 REST bucket origin.*

Allow private S3 bucket access to CloudFront: retain the selected recommended option.

Origin settings: select Use recommended origin settings.

Cache settings: select Use recommended cache settings tailored to serving S3 content. After saving, open Behaviors → Default (*) and verify Redirect HTTP to HTTPS, GET/HEAD, Managed-CachingOptimized and Compress objects automatically = Yes.

Select Next.

![Allow private S3 access and choose cache settings](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/image-06.png)

*Figure 5.3.7.6. Allow private S3 access and choose cache settings.*

Step 4 Enable security:

Under Web Application Firewall (WAF), choose Do not enable security protections to avoid unintended lab charges.

Select Next.

![WAF choice for the lab](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/image-07.png)

*Figure 5.3.7.7. WAF choice for the lab.*

Step 5 Review and create:

Review all settings and select Create distribution.

Check that the browser opens the new distribution's detail page, with General, Origins, Behaviors and other tabs.

![Review the distribution before creation](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/update-008.png)

*Figure 5.3.7.8. Review the distribution before creation.*

![Distribution detail page](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/update-009.png)

*Figure 5.3.7.9. Distribution detail page.*

Baseline and OAC settings:

On the new distribution detail page, complete these two settings to match the exercise:

**Step 1.** Configure Default root object and Price class under General:

In General, select Edit at the upper right of Settings.

![Open General Settings for editing](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/update-010.png)

*Figure 5.3.7.10. Open General Settings for editing.*

Price class: select Use only North America and Europe (PriceClass_100).

Default root object: enter exactly index.html.

![Set PriceClass_100 and index.html default root object](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/update-011.png)

*Figure 5.3.7.11. Set PriceClass_100 and index.html default root object.*

Select Save changes.

**Step 2.** Create and attach the required OAC under Origins:

Open Origins → select the S3 origin → Edit.

![Open S3 origin configuration](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/update-012.png)

*Figure 5.3.7.12. Open S3 origin configuration.*

Under Origin access control, select flashrush-manual-oac if it exists. Select Create new OAC only for its initial creation.

![Select or create OAC](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/update-013.png)

*Figure 5.3.7.13. Select or create OAC.*

Name: flashrush-manual-oac

Signing behavior: retain Sign requests (recommended), using SigV4.

Origin type: S3 → Create.

![OAC name and request-signing behavior](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/image-14.png)

*Figure 5.3.7.14. OAC name and request-signing behavior.*

Choose flashrush-manual-oac from the dropdown and Save changes.

Reopen Origins and confirm that the S3 REST origin uses flashrush-manual-oac with Sign requests (recommended). The Edit origin image below illustrates the selection before saving.

![Attach OAC to the S3 origin](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/update-015.png)

*Figure 5.3.7.15. Attach OAC to the S3 origin.*

### 5.3.7.2 Update the S3 bucket policy for OAC and HTTPS

Open Amazon S3 → flashrush-manual-web-YOUR_AWS_ACCOUNT_ID-us-east-1 → Permissions.

![Open S3 Permissions](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/update-016.png)

*Figure 5.3.7.16. Open S3 Permissions.*

Scroll to Bucket policy → Edit. In Statement, add or update CloudFront read access and the insecure-HTTP deny condition using the template. Retain necessary existing statements, replace YOUR_AWS_ACCOUNT_ID and YOUR_DISTRIBUTION_ID, then Save changes.

```json
{
"Version": "2012-10-17",
"Statement": [
{
"Effect": "Allow",
"Principal": {"Service": "cloudfront.amazonaws.com"},
"Action": "s3:GetObject",
"Resource": "arn:aws:s3:::flashrush-manual-web-YOUR_AWS_ACCOUNT_ID-us-east-1/*",
"Condition": {"StringEquals": {
"AWS:SourceArn": "arn:aws:cloudfront::YOUR_AWS_ACCOUNT_ID:distribution/YOUR_DISTRIBUTION_ID"
}}
},
{
"Effect": "Deny",
"Principal": "*",
"Action": "s3:*",
"Resource": [
"arn:aws:s3:::flashrush-manual-web-YOUR_AWS_ACCOUNT_ID-us-east-1",
"arn:aws:s3:::flashrush-manual-web-YOUR_AWS_ACCOUNT_ID-us-east-1/*"
],
"Condition": {"Bool": {"aws:SecureTransport": "false"}}
}
]
}
```

![Edit the CloudFront OAC bucket policy](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/update-017.png)

*Figure 5.3.7.17. Edit the CloudFront OAC bucket policy.*

![Read permission restricted by distribution ARN](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/update-018.png)

*Figure 5.3.7.18. Read permission restricted by distribution ARN.*

![Save the bucket policy and HTTPS requirement](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/update-019.png)

*Figure 5.3.7.19. Save the bucket policy and HTTPS requirement.*

Retain Block Public Access. OAC requires an S3 REST origin and does not work the same way with a website endpoint. Reference: OAC and bucket policy.

![Verify S3 Block Public Access](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/image-20.png)

*Figure 5.3.7.20. Verify S3 Block Public Access.*

### 5.3.7.3 Create a CloudFront Function for React SPA routing

Return to CloudFront → Functions in the left menu → Create function:

![Open CloudFront Functions](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/image-21.png)

*Figure 5.3.7.21. Open CloudFront Functions.*

Name: flashrush-manual-spa-rewrite

Runtime: cloudfront-js-2.0

Select Create function.

![Set the Function name and runtime](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/image-22.png)

*Figure 5.3.7.22. Set the Function name and runtime.*

In Build, replace the sample code with the following and select Save changes:

JavaScript

```javascript
function handler(event) {
var request = event.request;
var appRoute = /^\/(products|checkout|orders|admin|monitoring)(\/.*)?$/.test(request.uri);
var filePath = /\.[^/]+$/.test(request.uri);
if (appRoute && !filePath) request.uri = '/index.html';
return request;
}
```

![Save SPA rewrite code](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/image-23.png)

*Figure 5.3.7.23. Save SPA rewrite code.*

Open Test:

![Open Function Test](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/image-24.png)

*Figure 5.3.7.24. Open Function Test.*

Enter URL path /products/manual-sku-001 and select Run test.

![Test a product route in DEVELOPMENT](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/update-025.png)

*Figure 5.3.7.25. Test a product route in DEVELOPMENT.*

Change the path to /assets/missing.js and select Run test.

![Test that an asset path retains its URI](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/update-026.png)

*Figure 5.3.7.26. Test that an asset path retains its URI.*

Compare the uri output: /products/manual-sku-001 must become /index.html, while /assets/missing.js must remain unchanged. The two available images show Success in DEVELOPMENT; Output screenshots are still needed to verify both URIs.

Only when deploying a new version, open Publish and select Publish function to promote it to LIVE. For an existing Function, inspect LIVE before changing it.

![Publish the Function to LIVE](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/image-27.png)

*Figure 5.3.7.27. Publish the Function to LIVE.*

Return to Distributions → YOUR_DISTRIBUTION_ID → Behaviors → select Default (*) → Edit.

![Open the default behavior](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/update-028.png)

*Figure 5.3.7.28. Open the default behavior.*

Under Function associations → Viewer request, check CloudFront Functions and flashrush-manual-spa-rewrite (LIVE). Retain an already-correct saved configuration. Otherwise select the Function, Save changes and wait for the distribution to deploy.

![Associate the Function with Viewer request](/images/5-Workshop/FLASHRUSH/evidence/5.3.7-CloudFront/update-029.png)

*Figure 5.3.7.29. Associate the Function with Viewer request.*

Checks after saving and deployment

If S3 has no build or the website returns HTTP 403, inspect deployed contents before concluding the distribution is misconfigured. Coordinate frontend deployment: place build contents at the private bucket root, upload assets before index.html, retain Block Public Access, then invalidate /* and wait for Completed.

Once the frontend is deployed and the website origin is allowed by API Gateway CORS, check the HTTPS homepage, product page, /orders refresh and API responses in Network → Fetch/XHR.

## Full-version configuration

Use the complete configuration on this page together with [5.3.10 Cognito]({{< relref "/5-Workshop/5.3-Infrastructure/5.3.10-Cognito/" >}}). Do not mix a lab User Pool/client/tables with another manual environment.

SPA rewrites must include `/auth`, `/staff/login`, `/cart`, `/cart/checkout`, `/account/*` and `/admin/*` in addition to products/orders/checkout. Publish the Function to LIVE and associate it with Viewer request; Save alone is insufficient. Do not rewrite missing assets to HTML 200. `/staff/login` is now a React redirect to `/auth?next=/admin`, not a separate admin view.

After uploading dist, assets first and index last, invalidate `/*` and wait for Completed. Check the homepage, `/auth`, `/account/orders`, `/admin` and `/cart/checkout` with the new index. HTTP 200 only confirms SPA delivery; login/JWT needs separate testing. The CORS origin must match the newly released domain.

### Cognito mapping

SPA rewrites must serve /auth, /account and /admin without converting API errors to HTML. The CloudFront domain must match API CORS. Direct password authentication does not require hosted-login callbacks.
