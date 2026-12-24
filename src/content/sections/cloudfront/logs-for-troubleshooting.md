---
title: CloudFront logs for troubleshooting
level: associate
order: 45
facts:
  - id: logs-edge-result-type
    text: "CloudFront x-edge-result-type response classifications include Hit, Miss, RefreshHit, Error, Redirect, LimitExceeded, CapacityExceeded and LambdaExecutionError."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/standard-logs-reference.html
  - id: logs-cache-result-meanings
    text: "CloudFront logs use Hit for a cached response, Miss for an origin request and RefreshHit for an expired cached object checked with the origin."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/standard-logs-reference.html
  - id: logs-error-result
    text: "CloudFront logs typically use Error for 4xx or 5xx responses, but also use it when a client disconnects before receiving the complete response."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/standard-logs-reference.html
  - id: reports-overview
    text: "CloudFront reports summarize distribution usage and activity, including popular content and top referrers."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/reports-and-monitoring.html
  - id: reports-popular
    text: "The CloudFront popular objects report shows frequently requested objects and statistics including requests, hits and misses."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/popular-objects-report.html
  - id: reports-usage
    text: "CloudFront usage reports show HTTP and HTTPS request counts by selected edge location region."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/usage-charts.html
  - id: reports-referrers
    text: "CloudFront top referrers reports identify domains referring viewers to content."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/top-referrers-report.html
  - id: reports-status
    text: "The HTTP status codes chart in CloudFront cache statistics groups viewer requests into 2xx, 3xx, 4xx and 5xx responses."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cache-statistics.html
  - id: reports-viewers
    text: "CloudFront viewers reports show browser types used to access content."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/viewers-reports.html
  - id: logs-sc-status
    text: "The sc-status field of a CloudFront standard access log holds the HTTP status code of the response."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/standard-logs-reference.html
cards:
  - id: cloudfront-078
    q: "A team sees frequent origin traffic and 5xx failures behind CloudFront and wants to inspect whether requests were served from cache, revalidated, or failed. Which CloudFront log field and values show this?"
    a: "Inspect `x-edge-result-type`: examples include **Hit** (cached), **Miss** (origin fetch), **RefreshHit** (expired object checked with origin), and **Error** (usually 4xx/5xx or client disconnect).\nOther values include Redirect, LimitExceeded, CapacityExceeded and LambdaExecutionError."
    facts: [logs-edge-result-type, logs-cache-result-meanings, logs-error-result]
  - id: cloudfront-089
    q: "CloudFront origin traffic is increasing. Which report should an operator use to identify frequently requested objects with cache misses?"
    a: "Use the popular objects report. Compare request, hit and miss counts for the frequently requested objects."
    facts: ["reports-popular"]
  - id: cloudfront-090
    q: "Which CloudFront cache statistics chart groups viewer requests into 2xx, 3xx, 4xx and 5xx responses?"
    a: "The HTTP status codes chart."
    facts: ["reports-status"]
  - id: cloudfront-091
    q: "An operator needs to compare HTTP and HTTPS traffic in a CloudFront edge location region. Which report should the operator use?"
    a: "Use the usage report and select the edge location region. It shows HTTP and HTTPS request counts."
    facts: ["reports-usage"]
  - id: cloudfront-167
    q: "Which field of an Amazon CloudFront standard access log shows that a viewer got a 403 or a 504?"
    a: "`sc-status`, the HTTP status code of the response."
    facts: [logs-sc-status]
revised:
  - date: 2026-12-11
    note: "CloudFront result classifications include redirects, quota and capacity failures, and Lambda execution failures alongside cache and error results."
    cards: [cloudfront-078]
---
CloudFront logs classify how each response was handled. When investigating origin requests or failed responses, inspect `x-edge-result-type` to distinguish cached delivery, an origin request, and an expired object checked with the origin.

### How it works

1. Read `x-edge-result-type` for the response being investigated. Its classifications include cache outcomes, errors, redirects, and specific failure categories.
2. Distinguish the cache outcomes: `Hit` means a cached response, `Miss` means an origin request, and `RefreshHit` means an expired cached object was checked with the origin.
3. Interpret `Error` carefully. It usually accompanies a 4xx or 5xx response, but can also mean that the client disconnected before receiving the complete response.
4. Look for the other classifications as well: `Redirect`, `LimitExceeded`, `CapacityExceeded`, and `LambdaExecutionError` are possible values. Do not reduce the field to just hits and misses.

### Exam cues

- If the question says identify popular CloudFront objects and their cache outcomes, think the popular objects report, because it includes request, hit and miss counts.
- If the question says compare CloudFront request protocols by edge region, think usage reports, because they show HTTP and HTTPS request counts.
- If the question says find referring domains, HTTP status groups or browser types, think top referrers, cache statistics or viewers reports, respectively.

- If the question says distinguish cached responses from origin requests, think `Hit` versus `Miss`, because those values identify the two outcomes.
- If the question says an expired cached object was checked with the origin, think `RefreshHit`, because that is the classification for this cache outcome.
- If the question says `Error` proves an origin failure, think client disconnect as another possibility, because an incomplete response can receive that classification too.

### Remember

| Value | Meaning |
|---|---|
| `Hit` | Cached response |
| `Miss` | Origin request |
| `RefreshHit` | Expired cached object checked with the origin |
| `Error` | Usually 4xx or 5xx, or an incomplete response after client disconnect |

- Other values include `Redirect`, `LimitExceeded`, `CapacityExceeded`, and `LambdaExecutionError`.
- `sc-status` is the HTTP status; `x-edge-result-type` is how CloudFront classified the response.

> **Trap:** An `Error` classification alone does not prove that the origin returned an error. A client disconnect before the complete response arrives can produce the same classification.
