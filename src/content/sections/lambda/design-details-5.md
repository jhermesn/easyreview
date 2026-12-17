---
title: "Lambda packaging and reuse"
level: associate
order: 940
facts:
  - id: dlq-target-arn
    text: "DeadLetterConfig TargetArn specifies the ARN of an SQS queue or SNS topic for failed asynchronous invocations."
    source: https://docs.aws.amazon.com/lambda/latest/api/API_DeadLetterConfig.html
  - id: python-zip-root
    text: "A Python Lambda ZIP package places the handler file and packaged dependencies at the archive root."
    source: https://docs.aws.amazon.com/lambda/latest/dg/python-package.html
  - id: idle-connections
    text: "Lambda purges idle connections, so AWS recommends the runtime keep-alive directive for persistent connections."
    source: https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html
  - id: init-outside-handler
    text: "AWS recommends creating SDK clients and database connections outside the function handler so later invocations in the same execution environment reuse them."
    source: https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html#function-code
cards:
  - id: lambda-150
    q: "Which Lambda setting names the target for a function dead-letter queue?"
    a: "DeadLetterConfig TargetArn contains the ARN of the standard SQS queue or SNS topic."
    facts: [dlq-target-arn]
  - id: lambda-148
    q: "Where should a Python Lambda ZIP contain its handler and packaged dependencies?"
    a: "At the root of the ZIP archive. Dependencies can alternatively be supplied through a layer."
    facts: [python-zip-root]
  - id: lambda-132
    q: "How should a Lambda function maintain reusable database connections?"
    a: "Initialize them outside the handler and use the runtime keep-alive mechanism. Handle connection errors when an idle connection is purged."
    facts: [idle-connections, init-outside-handler]
---
Lambda functions need their deployment files in the right place, and reusable clients and connections should be initialized outside the handler.

### How it works

1. For a failed asynchronous invocation, set `DeadLetterConfig.TargetArn` to the ARN of an SQS queue or SNS topic.
2. Put a Python handler file and packaged dependencies at the root of the ZIP archive.
3. Create SDK clients and database connections outside the handler so later invocations in the same execution environment can reuse them.
4. Use the runtime keep-alive directive for persistent connections, because Lambda purges idle connections.

### Exam cues

- If the question asks where a Python Lambda ZIP should put its handler and dependencies, think the archive root, because that is where Lambda expects them.
- If the question asks how to specify the target for a failed asynchronous invocation's dead-letter queue, think `DeadLetterConfig.TargetArn`, because it takes the queue or topic ARN.
- If the question asks how later invocations can reuse SDK clients or database connections, think initialize them outside the handler.
- If a persistent connection goes idle, think the runtime keep-alive directive, because Lambda purges idle connections.

### Remember

- Python handler and packaged dependencies: ZIP root.
- Dead-letter queue target: SQS queue or SNS topic ARN.
- Initialize reusable clients and connections outside the handler.
- Lambda purges idle connections.

> **Trap:** `DeadLetterConfig.TargetArn` takes an ARN, not a queue or topic name.
