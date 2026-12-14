---
title: CloudFront operations and troubleshooting
level: associate
order: 110
facts:
  - id: origin-timeout-504
    text: "CloudFront can return HTTP 504 when the origin does not respond before the request expires."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-504-gateway-timeout.html
  - id: origin-header-overwrite
    text: "CloudFront replaces a matching viewer header value with its configured custom origin header value."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/add-origin-custom-headers.html
  - id: s3-moved-region
    text: "A bucket recreated with the same name in another Region can cause an AuthorizationHeaderMalformed error until the CloudFront distribution is updated for the current Region."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-400-bad-request.html
  - id: invalidation-status
    text: "A CloudFront invalidation can remain in progress after submission; its status becomes Completed when the batch finishes."
    source: https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_Invalidation.html
cards:
  - id: cloudfront-081
    q: "A CloudFront origin does not respond before the request expires. Which HTTP error can result?"
    a: "HTTP 504 Gateway Timeout."
    facts: [origin-timeout-504]
  - id: cloudfront-087
    q: "What happens when a viewer sends a header that matches a configured CloudFront custom origin header?"
    a: "CloudFront overwrites the viewer value with the configured value before forwarding."
    facts: [origin-header-overwrite]
  - id: cloudfront-080
    q: "An S3 origin bucket was recreated in another Region and CloudFront returns AuthorizationHeaderMalformed. What should the team do?"
    a: "Update the distribution so CloudFront finds the bucket in its current Region."
    facts: [s3-moved-region]
  - id: cloudfront-082
    q: "How can a team tell when a CloudFront invalidation has finished?"
    a: "Check the invalidation status until it is Completed."
    facts: [invalidation-status]
---
CloudFront origin errors and invalidation status help operators diagnose failed requests and unfinished cache updates. Custom origin headers also determine which values reach an origin.

### How it works

1. For AuthorizationHeaderMalformed after an S3 bucket is recreated in another Region, update the distribution for the bucket's current Region.
2. Treat HTTP 504 as a possible origin timeout: the origin may not have responded before the request expired.
3. Check an invalidation's status after submission. It becomes Completed when the batch finishes.
4. When a viewer header matches a configured custom origin header, CloudFront replaces the viewer value before forwarding.

### Exam cues

- If the question says a recreated S3 bucket causes AuthorizationHeaderMalformed, think update the distribution, because CloudFront must find the bucket's current Region.
- If the question says an origin fails to respond before expiry, think HTTP 504, because the origin request can time out.
- If the question says an invalidation was submitted, think check its status, because the batch can still be in progress.

### Remember

- Completed marks a finished invalidation batch.
- A configured custom origin header overwrites a matching viewer header.

> **Trap:** Submitting an invalidation does not mean it has completed. Check its status.
