---
title: JWT checks and country routing
level: associate
order: 120
facts:
  - id: edge-function-jwt
    text: "A viewer-request CloudFront Function can validate a JWT using a key stored in CloudFront KeyValueStore."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/example_cloudfront_functions_kvs_jwt_verify_section.html
  - id: edge-cff-before-cache
    text: A viewer-request CloudFront Function executes before the cache lookup.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/function-code-choose-purpose.html#function-code-modify-request
  - id: edge-country-function
    text: "A viewer-request CloudFront Function can use the CloudFront viewer country header for a redirect when a cache or origin request policy includes that header."
    source: https://docs.aws.amazon.com/solutions/latest/secure-media-delivery-at-the-edge-on-aws/access-tokens-management-guide.html
  - id: edge-country-origin
    text: "An origin-request Lambda@Edge function can select an origin using the CloudFront viewer country header when the distribution caches by that header."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/lambda-examples.html#lambda-examples-content-based-S3-origin-request-trigger
cards:
  - id: cloudfront-098
    q: "How can a CloudFront Function check a signed JWT before a cached object is served?"
    a: "Validate the token in a viewer-request function, using a key from CloudFront KeyValueStore."
    facts: [edge-function-jwt, edge-cff-before-cache]
  - id: cloudfront-101
    q: "How can a CloudFront Function redirect a viewer according to the viewer country?"
    a: "Include the CloudFront viewer country header in a cache or origin request policy, then inspect it in a viewer-request function."
    facts: [edge-country-function]
  - id: cloudfront-099
    q: "How can a Lambda@Edge origin-request function choose an origin by viewer country?"
    a: "Include the country header in the cache key and select the origin from that header."
    facts: [edge-country-origin]
---
A viewer-request CloudFront Function can validate a JSON web token (JWT) before CloudFront serves cached content, or redirect viewers using their country. Lambda@Edge can select an origin by viewer country when CloudFront forwards a request.

### How it works

1. Validate a JWT in a viewer-request CloudFront Function with a key stored in CloudFront KeyValueStore. The function runs before the cache lookup, so it can check the token before CloudFront serves a cached object.
2. To redirect by viewer country, include the CloudFront viewer country header in a cache or origin request policy, then inspect it in a viewer-request CloudFront Function.
3. To select an origin by viewer country, use an origin-request Lambda@Edge function and have the distribution cache by the country header.

### Exam cues

- If the question says validate a JWT before a cached object is served, think a viewer-request CloudFront Function using a key from CloudFront KeyValueStore, because it runs before the cache lookup.
- If the question says redirect a viewer by country, think a viewer-request CloudFront Function with the viewer country header included in a cache or origin request policy, because the function needs that header.
- If the question says select an origin by viewer country, think an origin-request Lambda@Edge function and a distribution that caches by the country header, because the function uses that header when CloudFront forwards to the origin.

### Remember

- Viewer-request CloudFront Functions run before cache lookup.
- Country-based decisions need the viewer country header available through the relevant policy or cache configuration.

> **Trap:** A viewer-request CloudFront Function cannot use the viewer country header for a redirect unless a cache or origin request policy includes it. For origin selection, use an origin-request Lambda@Edge function with the distribution caching by that header.
