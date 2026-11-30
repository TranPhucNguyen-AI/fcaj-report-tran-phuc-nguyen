# Week 8 — Learn through FLASHRUSH tasks

## Lambda
Review handlers, events and responses against the backend. The template declares app.api and app.worker. The route function reads requestContext.http.method and rawPath; responses include statusCode. This connects previous HTTP/API learning with the existing backend structure.

## API Gateway
The template uses HTTP API. Review routes, Lambda integration and CorsConfiguration to locate frontend/backend integration work. Learn CORS while distinguishing browser cross-origin restrictions from backend processing errors.

## S3
Revisit buckets, objects, keys and access settings. Compare the frontend/package.json build script and template bucket declaration to distinguish React source from static build assets.

## Application and next steps
Assigned scope: Lambda, API Gateway and S3. Current work consists of source review, flow notes and integration-point identification. Next: select assigned Lambda functionality, align request/response contracts and prepare static assets. No project code edits, build or deployment were performed during this report update.

Learning sources:
- https://docs.aws.amazon.com/lambda/latest/dg/python-handler.html
- https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html

Actual review time is recorded in source-review.json; the weekly schedule does not certify historical completion.
