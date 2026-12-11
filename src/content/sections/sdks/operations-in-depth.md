---
title: "Pagination tokens and retry modes"
level: professional
order: 20
facts:
  - id: ssm-token
    text: Systems Manager DescribeInstanceInformation returns a NextToken for the next set; it is empty when there are no further items.
    source: https://docs.aws.amazon.com/systems-manager/latest/APIReference/API_DescribeInstanceInformation.html#systemsmanager-DescribeInstanceInformation-response-NextToken
  - id: ssm-stopped
    text: DescribeInstanceInformation does not return stopped or terminated nodes.
    source: https://docs.aws.amazon.com/systems-manager/latest/APIReference/API_DescribeInstanceInformation.html#API_DescribeInstanceInformation
  - id: ssm-paginator
    text: Boto3 provides a paginator for DescribeInstanceInformation responses.
    source: https://docs.aws.amazon.com/boto3/latest/reference/services/ssm/paginator/DescribeInstanceInformation.html#SSM.Paginator.DescribeInstanceInformation.paginate
  - id: retry-standard
    text: Under the documented 2026 behavior standard retry mode uses exponential backoff with jitter and a retry quota, and does not delay the initial request.
    source: https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html#standard-mode
  - id: retry-attempts
    text: Under the documented 2026 behavior the general default is three total attempts, including the initial request; DynamoDB and DynamoDB Streams default to four.
    source: https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html#retry-settings
  - id: retry-opt-in
    text: The documented 2026 retry behavior requires AWS_NEW_RETRIES_2026=true until it becomes the default; earlier behavior differs in backoff timing, retry quota costs and service defaults.
    source: https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html#feature-retry-behavior
  - id: retry-adaptive
    text: Adaptive retry mode adds a per-client rate limiter that can delay initial requests and can slow unaffected resources sharing that client.
    source: https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html#adaptive-mode
cards:
  - id: sdks-001
    q: A Systems Manager inventory script misses managed nodes and receives throttling errors. How should the AWS SDK script handle paginated results and retries?
    a: Follow NextToken until it is empty, or use a supported paginator, and use SDK retry handling with backoff for throttling. Stopped and terminated nodes are not returned.
    facts: [ssm-token, ssm-stopped, ssm-paginator, retry-standard]
  - id: sdks-005
    q: A Systems Manager DescribeInstanceInformation call returns a NextToken. How does an AWS SDK retrieve remaining nodes?
    a: Supply the token to the next call and continue until the returned token is empty, or use a supported paginator.
    facts: [ssm-token, ssm-paginator]
  - id: sdks-006
    q: With the documented 2026 AWS SDK retry behavior, how many requests are included in the general default maximum attempts?
    a: Three total attempts, including the first request. DynamoDB and DynamoDB Streams default to four.
    facts: [retry-attempts, retry-opt-in]
  - id: sdks-007
    q: An AWS SDK client serves several resources and throttling on one slows requests to all of them. Which retry mode can cause this?
    a: Adaptive mode. Its rate limiter is shared by requests using the client.
    facts: [retry-adaptive, retry-opt-in]
---
Application code calling AWS APIs at scale must collect every page of a multi-part response and recover from throttling without stalling unrelated traffic. Treat `NextToken` (or a supported paginator) as the mechanism that walks through all available items, and retry modes as the rules that control backoff, attempt limits, and client-level rate limiting.

### How it works

1. Paginated calls such as Systems Manager `DescribeInstanceInformation` return a `NextToken` for the next set of items. Supply that token in the next request and repeat until `NextToken` is empty, or use a supported paginator such as the Boto3 paginator for `DescribeInstanceInformation`.
2. `DescribeInstanceInformation` does not return stopped or terminated nodes, so missing instances in those states are excluded by the API rather than missed by pagination.
3. Under the documented 2026 retry behavior (enabled with `AWS_NEW_RETRIES_2026=true` until it becomes the default), standard retry mode sends the initial request without delay, then retries using exponential backoff with jitter within a retry quota.
4. Adaptive retry mode adds a per-client rate limiter on top of standard retries. Because that rate limiter is shared across the client, throttling on one resource can delay initial requests and slow unaffected resources sharing the same client.

### Exam cues

- If the question says a Systems Manager `DescribeInstanceInformation` script misses nodes, think `NextToken` pagination (or a supported paginator) and node state, because the call returns the next set only until `NextToken` is empty and never returns stopped or terminated nodes.
- If the question says an SDK script receives throttling errors while paging through results, think standard retry mode with exponential backoff and jitter, because the SDK manages retry delays and retry quotas.
- If the question says throttling on one resource slows requests to other unaffected resources on the same client, think adaptive retry mode, because its per-client rate limiter can delay initial requests for all requests using that client.
- If the question asks for default maximum attempts under the documented 2026 retry behavior, think 3 total attempts in general and 4 for DynamoDB and DynamoDB Streams, because those counts include the initial request and require `AWS_NEW_RETRIES_2026=true` until it becomes the default.

### Remember

- `DescribeInstanceInformation` returns `NextToken` until no further items remain, and omits stopped or terminated nodes.
- Boto3 provides a paginator for `DescribeInstanceInformation` responses.
- The documented 2026 retry behavior requires `AWS_NEW_RETRIES_2026=true` until it becomes the default; earlier behavior differs in backoff timing, retry quota costs, and service defaults.
- Under the documented 2026 behavior, the general default is 3 total attempts (including the initial request); DynamoDB and DynamoDB Streams default to 4.
- Standard mode does not delay the initial request; adaptive mode can delay initial requests through its per-client rate limiter.

> **Trap:** Adaptive retry mode can slow unaffected workloads on a shared SDK client because its rate limiter applies per client and can delay initial requests. Also, missing stopped or terminated nodes from `DescribeInstanceInformation` is normal API behavior, not an unfollowed `NextToken`.
