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
cards:
  - id: cloudfront-078
    q: "A team sees frequent origin traffic and 5xx failures behind CloudFront and wants to inspect whether requests were served from cache, revalidated, or failed. Which CloudFront log field and values show this?"
    a: "Inspect `x-edge-result-type`: examples include **Hit** (cached), **Miss** (origin fetch), **RefreshHit** (expired object checked with origin), and **Error** (usually 4xx/5xx or client disconnect).\nOther values include Redirect, LimitExceeded, CapacityExceeded and LambdaExecutionError."
    facts: [logs-edge-result-type, logs-cache-result-meanings, logs-error-result]
revised:
  - date: 2026-12-11
    note: "CloudFront result classifications include redirects, quota and capacity failures, and Lambda execution failures alongside cache and error results."
    cards: [cloudfront-078]
---
PLACEHOLDER
