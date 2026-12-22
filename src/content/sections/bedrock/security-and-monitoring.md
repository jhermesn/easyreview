---
title: Securing and monitoring Bedrock
level: foundational
order: 80
facts:
  - id: shared
    text: Under the shared responsibility model for Amazon Bedrock, AWS protects the infrastructure, and the customer controls its content, access permissions and security settings.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html
  - id: recommendations
    text: AWS recommends least-privilege IAM users or IAM Identity Center, MFA, TLS 1.2 or later, CloudTrail activity logging, encryption, and Amazon Macie to find sensitive data in S3 when using Amazon Bedrock.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html
  - id: invocation-logging
    text: Model invocation logging is disabled by default. For supported calls through the bedrock-runtime endpoint, it can collect request and response data and metadata in CloudWatch Logs or Amazon S3; calls through bedrock-mantle are not captured, and large or binary data requires S3.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html#model-invocation-logging
  - id: privatelink
    text: An interface VPC endpoint with AWS PrivateLink gives a private connection from a VPC to Amazon Bedrock, so traffic doesn't cross the internet.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/usingVPC.html
  - id: compliance
    text: Amazon Bedrock is in scope for compliance standards such as SOC and ISO and is HIPAA eligible.
    source: https://aws.amazon.com/bedrock/faqs/
  - id: provider-access
    text: Model providers cannot access Bedrock model deployment accounts or their logs and prompts. When Bedrock Gateway routes to a third-party endpoint, prompts and responses leave AWS and the provider's terms apply.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html
cards:
  - id: bedrock-015
    q: An auditor needs prompts and responses from supported Amazon Bedrock model calls through the bedrock-runtime endpoint. What must the company enable?
    a: Enable model invocation logging and select the needed data types. Use Amazon S3 for large or binary data. Logging is off by default.
    facts: [invocation-logging]
  - id: bedrock-016
    q: Which service records who called Amazon Bedrock APIs, and when, as opposed to the prompt contents?
    a: AWS CloudTrail. For supported bedrock-runtime calls, prompt and response bodies can come from model invocation logging.
    facts: [recommendations, invocation-logging]
  - id: bedrock-017
    q: A bank's app in a private VPC must reach Amazon Bedrock without going over the internet. What should it use?
    a: An interface VPC endpoint (AWS PrivateLink) for Amazon Bedrock.
    facts: [privatelink]
  - id: bedrock-018
    q: Under the shared responsibility model, who controls access to a company's Amazon Bedrock models and data?
    a: The customer, through IAM permissions and settings. AWS secures the underlying infrastructure.
    facts: [shared]
  - id: bedrock-019
    q: Are Amazon Bedrock prompts and completions logged by default?
    a: "No. Model invocation logging is disabled by default; you turn it on and choose CloudWatch Logs or S3."
    trap: true
    facts: [invocation-logging]
revised:
  - date: 2026-12-22
    note: Bedrock Gateway requests routed to third-party endpoints send prompts and responses outside AWS.
    cards: []
  - date: 2026-12-17
    note: Model invocation logging only captures supported calls through bedrock-runtime, not bedrock-mantle, and large or binary data requires S3.
    cards: [bedrock-015, bedrock-016]
---
Bedrock follows the shared responsibility model: AWS runs the infrastructure, and you decide who can call which model, how traffic flows and what gets logged.

### How it works

1. **Access:** IAM policies grant least privilege to specific models and features.
2. **Network:** an interface VPC endpoint (AWS PrivateLink) keeps calls off the internet.
3. **Encryption:** TLS in transit; AWS KMS keys for data at rest such as custom models and logs.
4. **Audit:** AWS CloudTrail logs API calls; model invocation logging can capture prompts and responses for supported bedrock-runtime calls in CloudWatch Logs or S3.
5. **Sensitive data:** Amazon Macie finds sensitive data in S3 training or knowledge base buckets.

### Exam cues

- If the question says record prompts and responses for audit, think model invocation logging for supported bedrock-runtime calls.
- If the question says who called which API, think AWS CloudTrail.
- If the question says no internet path from a VPC, think AWS PrivateLink interface endpoint.
- If the question says find PII in training data stored in S3, think Amazon Macie.

### Remember

- Invocation logging is off by default; destinations are CloudWatch Logs and S3.
- Invocation logging does not capture calls through bedrock-mantle.
- Model providers can't access Bedrock's deployment accounts.
- Bedrock Gateway requests routed to third-party endpoints send prompts and responses outside AWS, under the provider's terms.

> **Trap:** CloudTrail doesn't store prompt and response text. Model invocation logging can capture them for supported bedrock-runtime calls.
