---
title: Retry modes, attempts and profiles
level: associate
order: 15
facts:
  - id: standard-mode
    text: "The standard retry mode repeats failed requests with exponential backoff and jitter, which is a random part in the delay. It does not hold back the first request."
    source: https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html#standard-mode
  - id: adaptive-mode
    text: "The adaptive retry mode adds a rate limiter in the client. When it sees throttling, it can delay even the first request. AWS does not recommend it as a general default."
    source: https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html#adaptive-mode
  - id: max-attempts
    text: "The setting max_attempts, or AWS_MAX_ATTEMPTS, counts all attempts with the first one included. A value of 1 turns retries off."
    source: https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html#retry-settings
  - id: boto3-config
    text: "In a Boto3 Config object, max_attempts counts only the retries, so 3 allows four requests. total_max_attempts counts all of them."
    source: https://docs.aws.amazon.com/boto3/latest/guide/retries.html
  - id: java-chain
    text: "In the default credential chain of the AWS SDK for Java 2.x, the default profile in the shared files comes before the role of the EC2 instance, and the first source with valid credentials wins."
    source: https://docs.aws.amazon.com/sdk-for-java/latest/developer-guide/credentials-chain.html#credentials-default
  - id: aws-profile
    text: "AWS_PROFILE names the profile of the shared config and credentials files that the SDK or tool uses. Without it, the default profile applies."
    source: https://docs.aws.amazon.com/sdkref/latest/guide/file-format.html#set-named-profile
  - id: dotnet-packages
    text: "The AWS SDK for .NET comes as one NuGet package per service, such as AWSSDK.S3. NuGet adds the packages it depends on, such as AWSSDK.Core."
    source: https://docs.aws.amazon.com/sdk-for-net/v4/developer-guide/net-dg-install-assemblies.html#package-install-nuget
  - id: new-behavior-opt-in
    text: "The retry behavior that AWS documents for 2026 applies only with AWS_NEW_RETRIES_2026=true, until it becomes the default. Older behavior differs in backoff timing and in some service defaults."
    source: https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html
cards:
  - id: sdks-013
    q: "An application must send its first AWS SDK request at once, but repeat throttled requests with growing random delays. Which retry mode fits?"
    a: "Standard mode, with exponential backoff and jitter.\nAdaptive mode can delay the first request too, because it limits the rate in the client."
    trap: true
    facts: [standard-mode, adaptive-mode]
  - id: sdks-014
    q: "Which value of `AWS_MAX_ATTEMPTS` turns off retries in an AWS SDK?"
    a: "`1`. The value counts the first request as well.\nWith 3, the SDK sends the request and up to two retries."
    trap: true
    facts: [max-attempts]
  - id: sdks-015
    q: "A Boto3 client has `Config(retries={\"max_attempts\": 3})`. How many requests can one call send?"
    a: "Four: the first request and three retries.\nIn the config file or in `AWS_MAX_ATTEMPTS`, the same number means three requests in total."
    trap: true
    facts: [boto3-config, max-attempts]
  - id: sdks-016
    q: "A Java application on EC2 uses old keys from a shared credentials file instead of the instance role. Why?"
    a: "The default chain of the SDK for Java 2.x reads the shared profile before the instance role.\nRemove the default profile from the file, or name a credential provider in the code."
    trap: true
    facts: [java-chain]
  - id: sdks-017
    q: "Does setting `AWS_PROFILE` make an SDK prefer the role of the EC2 instance?"
    a: "No. It selects a named profile from the shared files.\nThe profile decides where the credentials come from."
    trap: true
    facts: [aws-profile]
  - id: sdks-018
    q: "A .NET function uses only Amazon S3 and must stay small. Which AWS SDK packages does the project need?"
    a: "Only `AWSSDK.S3`. NuGet adds `AWSSDK.Core` by itself.\nThe other service packages are not needed."
    facts: [dotnet-packages]
---

Two SDK settings explain many surprises: how often a failed request is repeated, and which credentials the client picks up. Both can come from the environment, from the shared files or from code.

### How it works

1. The SDK sends the request. If the error can be retried, it waits and tries again.
2. It stops at the maximum number of attempts.
3. For credentials, it searches its chain and takes the first valid ones.

| Setting | Counts |
| --- | --- |
| `max_attempts` in the config file, `AWS_MAX_ATTEMPTS` | All requests |
| `max_attempts` in a Boto3 `Config` | Retries only |
| `total_max_attempts` in a Boto3 `Config` | All requests |

### Exam cues

- If the question says avoid many clients retrying at the same moment, think jitter, because it makes the delays random.
- If the question says the client must slow itself down under throttling, think adaptive mode, because it has a rate limiter.
- If the question says an EC2 application ignores its role, think credentials found earlier in the chain, because the first valid source wins.

### Remember

- `AWS_MAX_ATTEMPTS=1` means no retries.
- `AWS_PROFILE` selects a profile, not a type of credentials.
- The 2026 retry behavior needs `AWS_NEW_RETRIES_2026=true` for now.

> **Trap:** The same number of attempts means one request more in a Boto3 `Config` than in the config file.
