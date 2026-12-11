---
title: "PLACEHOLDER sdks/operations-in-depth"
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
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
