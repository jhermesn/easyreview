---
title: Credential providers, pagination, and retries
level: associate
order: 10
facts:
  - id: ses-rate-backoff
    text: An application can retry an SES maximum sending rate throttle with exponentially increasing delays after consecutive failures.
    source: https://aws.amazon.com/blogs/messaging-and-targeting/how-to-handle-a-throttling-maximum-sending-rate-exceeded-error/
  - id: sdk-purpose
    text: AWS SDKs provide libraries and APIs that help application code access cloud services.
    source: https://aws.amazon.com/what-is/sdk/#amsc3--1chu1sx
  - id: chain
    text: SDK credential provider chains search sources in order and stop at the first valid credentials; supported providers and chain order vary by SDK.
    source: https://docs.aws.amazon.com/sdkref/latest/guide/standardized-credentials.html#credentialProviderChain
  - id: refresh
    text: Standardized credential providers attempt to renew expired credentials automatically.
    source: https://docs.aws.amazon.com/sdkref/latest/guide/standardized-credentials.html#credentialProviderChain
  - id: ec2-role
    text: The IMDS provider can obtain temporary credentials for an EC2 instance role from instance metadata.
    source: https://docs.aws.amazon.com/sdkref/latest/guide/standardized-credentials.html#credentialProviderChain
  - id: role-definition
    text: An IAM role is an identity with permissions that provides temporary credentials when assumed.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html#id_roles
  - id: container-provider
    text: The container credential provider obtains credentials for containerized applications and can be used with ECS or EKS.
    source: https://docs.aws.amazon.com/sdkref/latest/guide/feature-container-credentials.html#feature-container-credentials
  - id: early-provider
    text: The IMDS provider is checked after several other providers, so earlier valid credentials can prevent it from being used.
    source: https://docs.aws.amazon.com/sdkref/latest/guide/feature-imds-credentials.html#feature-imds-credentials
  - id: cli-precedence
    text: In the AWS CLI credential precedence order, the shared credentials file is checked before the EC2 instance metadata service.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-configure.html#configure-precedence
  - id: pagination
    text: Many operations split results into pages; the Java 2.x SDK can automatically request subsequent pages or use a response token for manual pagination.
    source: https://docs.aws.amazon.com/sdk-for-java/latest/developer-guide/pagination.html#pagination
  - id: ssm-page
    text: DescribeInstanceInformation defaults to 10 items per call and accepts MaxResults from 5 to 50.
    source: https://docs.aws.amazon.com/systems-manager/latest/APIReference/API_DescribeInstanceInformation.html#systemsmanager-DescribeInstanceInformation-request-MaxResults
  - id: cli-pages
    text: For supported paginated commands, the AWS CLI normally retrieves all available items; --no-paginate makes only the first call.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-pagination.html#cli-usage-pagination-nopaginate
  - id: retry-opt-in
    text: The documented 2026 retry behavior requires AWS_NEW_RETRIES_2026=true until it becomes the default; earlier behavior differs in backoff timing, retry quota costs and service defaults.
    source: https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html#feature-retry-behavior
  - id: retry-errors
    text: Under the documented 2026 behavior transient and throttling errors can be retried, while non-retryable errors such as access denied are returned immediately.
    source: https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html#error-classification
  - id: throttle-definition
    text: Throttling errors indicate that a service rejected a request because of rate limits.
    source: https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html#error-classification
  - id: direct-api
    text: "Direct HTTPS requests to AWS APIs can be signed with temporary credentials and their session token."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html
cards:
  - id: sdks-002
    q: An EC2 application needs AWS credentials without embedded access keys. Which SDK provider can supply role credentials?
    a: The IMDS credential provider can obtain temporary credentials for the instance role.
    facts: [ec2-role]
  - id: sdks-003
    q: An EC2 application unexpectedly uses credentials other than its instance role. What should the team check in its SDK credential chain?
    a: Check for an earlier source with valid credentials; the chain stops there before reaching IMDS.
    facts: [chain, early-provider]
    trap: true
  - id: sdks-004
    q: What does the AWS SDK credential provider chain do when it finds valid credentials?
    a: It stops searching. Provider availability and order vary by SDK.
    facts: [chain]
  - id: sdks-008
    q: Will standard AWS SDK retries fix an access-denied error under the documented 2026 retry behavior?
    a: No. Access denied is non-retryable and is returned immediately.
    facts: [retry-errors, retry-opt-in]
    trap: true
  - id: sdks-009
    q: An Amazon ECS application needs AWS SDK credentials without embedding keys. Which SDK provider can retrieve container credentials?
    a: The container credential provider can obtain credentials for containerized applications.
    facts: [container-provider]
  - id: sdks-012
    q: The AWS CLI on an EC2 instance uses unexpected credentials instead of the attached instance role. Which local file takes precedence over EC2 instance metadata?
    a: "The shared credentials file.\n- In the AWS CLI credential precedence order, the shared credentials file is checked before EC2 instance metadata."
    trap: true
    facts: [cli-precedence]
  - id: sdks-011
    q: "How can an application authenticate a direct HTTPS request to an AWS API using temporary credentials?"
    a: "Sign the request with the temporary credentials and include their session token."
    facts: [direct-api]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [sdks-011]
---
AWS software development kits (SDKs) provide libraries for application code to call AWS services. Credential providers supply credentials for requests, pagination retrieves results in portions, and retries handle eligible temporary failures.

### How it works

1. The SDK searches its credential provider chain, an ordered list of credential sources, until it finds valid credentials. Supported providers and order vary by SDK. Standardized providers attempt to renew expired credentials.
2. On Amazon EC2, the instance metadata service (IMDS) can provide temporary credentials for the instance role, an IAM identity with permissions. An earlier valid source can take precedence. Containerized applications on Amazon ECS or EKS can use the container credential provider.
3. Many operations split results into pages. For example, the Java 2.x SDK can request subsequent pages automatically or use a response token for manual pagination, while the AWS CLI normally retrieves all available items for supported paginated commands unless `--no-paginate` is passed.
4. With the documented 2026 retry behavior enabled (`AWS_NEW_RETRIES_2026=true` until it becomes the default), eligible transient and throttling errors (rate-limit rejections) can be retried. Non-retryable errors such as access denied are returned immediately.

### Exam cues

- If the question says Amazon SES rejects sends for exceeding the sending rate, think exponential backoff, because increasing retry delays reduces the request rate.
- If the question says an EC2 application must avoid embedded keys, think instance role and IMDS provider, because the SDK can obtain temporary role credentials.
- If the question says an EC2 application uses unexpected credentials instead of its instance role, think an earlier source in the SDK credential provider chain, because the chain stops at the first valid credentials before reaching IMDS.
- If the question says the AWS CLI on an EC2 instance uses unexpected credentials instead of the instance role, think the shared credentials file, because the AWS CLI checks it before EC2 instance metadata.
- If the question says an Amazon ECS or EKS application must avoid embedded keys, think the container credential provider, because it obtains credentials for containerized applications.
- If the question says access is denied, think fix permissions, not retries, because access denied is non-retryable.

### Remember

- `DescribeInstanceInformation` defaults to 10 items per call; `MaxResults` accepts 5 through 50.
- The AWS CLI normally retrieves all pages for supported commands; `--no-paginate` makes only the first call.
- The documented 2026 retry behavior requires `AWS_NEW_RETRIES_2026=true` until it becomes the default. Older behavior differs.

> **Trap:** Attaching an IAM role to an EC2 instance does not guarantee the SDK or AWS CLI will use it. An earlier valid credential source, such as the shared credentials file, stops the chain before IMDS is checked.
