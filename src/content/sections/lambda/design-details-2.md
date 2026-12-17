---
title: "PLACEHOLDER lambda/design-details-2"
level: associate
order: 910
facts:
  - id: durable-execution
    text: Lambda durable executions can run for up to one year, using checkpoints and replay to recover progress.
    source: https://docs.aws.amazon.com/lambda/latest/dg/durable-functions.html#durable-functions
  - id: durable-replay
    text: On replay, completed checkpointed operations use stored results instead of running again; waits suspend execution without compute charges.
    source: https://docs.aws.amazon.com/lambda/latest/dg/durable-functions.html#durable-functions-how-it-works
  - id: managed-instances
    text: "Lambda Managed Instances run Lambda functions on EC2 instances defined by a capacity provider with VPC configuration, use EC2 pricing options such as Savings Plans and Reserved Instances, and let one execution environment handle several invocations at once."
    source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-managed-instances.html
  - id: function-url-public-network
    text: "Lambda function URLs require a public internet access path and do not support AWS PrivateLink."
    source: https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html
cards:
  - id: lambda-054
    q: A Lambda workflow must wait for human approval for days and recover progress after interruptions. Which Lambda feature fits?
    a: Use a durable function with checkpointed steps and waits. A durable execution can last up to one year; replay uses stored results for completed checkpoints.
    facts:
      - durable-execution
      - durable-replay
  - id: lambda-074
    q: "A steady, high-volume AWS Lambda workload should use EC2 Savings Plans and specialized instance types without managing servers. Which Lambda option fits, and how does its concurrency differ?"
    a: "Lambda Managed Instances. Functions run on EC2 instances from a capacity provider, and one execution environment can handle several invocations at once."
    facts: [managed-instances]
  - id: lambda-093
    q: "An application must call AWS Lambda through a private network endpoint with no public internet path. Can it use a Lambda function URL?"
    a: "No. Function URLs are public internet endpoints and do not support AWS PrivateLink."
    trap: true
    facts: [function-url-public-network]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
