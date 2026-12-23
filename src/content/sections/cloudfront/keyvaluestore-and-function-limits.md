---
title: CloudFront Functions, KeyValueStore and Lambda@Edge limits
level: professional
order: 150
facts:
  - id: kvs
    text: "CloudFront KeyValueStore is a global, low-latency datastore that CloudFront Functions read, so data can be updated without deploying function code."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/kvs-with-functions.html
  - id: kvs-runtime
    text: "KeyValueStore requires JavaScript runtime 2.0 and is not available to Lambda@Edge."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/edge-functions-choosing.html
  - id: kvs-uses
    text: "AWS lists URL rewrites or redirects, A/B testing and feature flags, and access authorization as KeyValueStore uses."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/kvs-with-functions.html
  - id: kvs-quota
    text: "One key value store holds up to 5 MB, and a function can use one key value store."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-limits.html
  - id: cff-size
    text: "A CloudFront Function is limited to 10 KB of code and 2 MB of memory; more data goes in a key value store."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-limits.html
  - id: edge-size
    text: "Lambda@Edge allows 50 MB of code and libraries, 128 MB of memory on viewer events and up to 10,240 MB on origin events."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/edge-functions-choosing.html
  - id: scale
    text: "CloudFront Functions scale to millions of requests per second; Lambda@Edge scales to 10,000 requests per second per Region."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/edge-functions-choosing.html
  - id: edge-needs
    text: "AWS suggests Lambda@Edge for functions that take several milliseconds or more, need third-party libraries including the AWS SDK, or need more than one network call."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/edge-functions-choosing.html
  - id: origin-change
    text: "A CloudFront Function can change the origin only on viewer request, so it runs on every request; Lambda@Edge changes it on origin request, which runs only on cache misses."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/helper-functions-origin-modification.html
  - id: cache-key
    text: "CloudFront Functions can transform headers, query strings, cookies and the URL path to build a better cache key and improve the cache hit ratio."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/edge-functions-choosing.html
  - id: edge-price
    text: "Lambda@Edge is charged per request and per duration of execution."
    source: https://aws.amazon.com/cloudfront/pricing/pay-as-you-go/
cards:
  - id: cloudfront-125
    q: "Marketing changes thousands of redirect rules often, and a CloudFront Function applies them. How do you update the rules without publishing code?"
    a: "**Keep them in CloudFront KeyValueStore.**\nThe data changes independently of the function code."
    facts: [kvs, kvs-uses]
  - id: cloudfront-126
    q: "A team wants Lambda@Edge to read its configuration from CloudFront KeyValueStore. Can it?"
    a: "**No.** KeyValueStore is for CloudFront Functions with JavaScript runtime 2.0."
    trap: true
    facts: [kvs-runtime]
  - id: cloudfront-127
    q: "A lookup table of 40 MB must be consulted by CloudFront edge code. Does one CloudFront KeyValueStore hold it?"
    a: "**No.** A store is limited to 5 MB and a function uses one store.\nShrink the data or look at another design."
    trap: true
    facts: [kvs-quota]
  - id: cloudfront-128
    q: "Edge logic for Amazon CloudFront needs the AWS SDK and takes tens of milliseconds. CloudFront Functions or Lambda@Edge?"
    a: "**Lambda@Edge.**\nFunctions are for very short, small code; third-party libraries and longer work belong in Lambda@Edge."
    facts: [edge-needs, cff-size]
  - id: cloudfront-129
    q: "Simple header edits must run on millions of requests per second at Amazon CloudFront viewer request. Which function type fits the scale?"
    a: "**CloudFront Functions.**\nLambda@Edge scales to 10,000 requests per second per Region."
    facts: [scale]
  - id: cloudfront-130
    q: "An origin must be picked per request on a highly cacheable Amazon CloudFront distribution. Which design runs the picking code less often?"
    a: "**Lambda@Edge on origin request.** It runs only on cache misses.\nA CloudFront Function can switch origins only on viewer request, so it runs every time."
    facts: [origin-change]
  - id: cloudfront-131
    q: "Query strings arrive in random order and lower the Amazon CloudFront hit ratio. Where do you normalize them most cheaply?"
    a: "**In a CloudFront Function on viewer request**, before the cache lookup uses them.\nAn origin request trigger would be too late to change what is looked up."
    trap: true
    facts: [cache-key]
  - id: cloudfront-132
    q: "A CloudFront Function outgrows its code size limit because of a large redirect map. What is the first fix?"
    a: "**Move the map to CloudFront KeyValueStore.**\nThe code limit is 10 KB and cannot hold growing data."
    facts: [cff-size, kvs]
---
CloudFront Functions are small and fast, and KeyValueStore gives them data that changes without a code release. Lambda@Edge covers what exceeds their limits.

### How it works

1. Create a key value store and load key-value pairs.
2. Associate it with a function that uses runtime 2.0.
3. The function looks up a key at the edge and rewrites, redirects or rejects the request.
4. Change the data in the store; the function stays as it is.

| Limit | CloudFront Functions | Lambda@Edge |
|---|---|---|
| Code size | 10 KB | 50 MB |
| Memory | 2 MB | 128 MB viewer, 10,240 MB origin |
| Scale | Millions of requests per second | 10,000 per second per Region |
| KeyValueStore | Yes | No |

### Exam cues

- If the question says redirects, tenant or feature flags that change often, think KeyValueStore with a CloudFront Function, because the data changes without a new function deployment.
- If the question says improve hit ratio by cleaning the request, think a viewer request function, because it can normalize the parts of the cache key before the lookup.
- If the question says libraries, several network calls or the request body, think Lambda@Edge, because a CloudFront Function is limited to 10 KB of code.
- If the question says run origin selection only on misses, think Lambda@Edge on origin request, because that event fires only on cache misses.

### Remember

- Store: 5 MB; one store per function.
- Function: 10 KB, 2 MB.
- Lambda@Edge: billed per request and duration.

> **Trap:** KeyValueStore does not remove the function limits. It holds data, not code.
