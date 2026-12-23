---
title: "Invocation and integration details"
level: associate
order: 930
facts:
  - id: invokeasync-deprecated
    text: "The Lambda InvokeAsync API is deprecated; AWS directs asynchronous callers to Invoke."
    source: https://docs.aws.amazon.com/lambda/latest/api/API_InvokeAsync.html
  - id: alb-last-query
    text: "When ALB multi-value headers are disabled, only the last value of a repeated header or query parameter is forwarded."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/lambda-functions.html#multi-value-headers
  - id: handler-core-logic
    text: "AWS recommends separating the Lambda handler from core application logic for easier unit testing."
    source: https://docs.aws.amazon.com/lambda/latest/dg/nodejs-handler.html
  - id: tmp-cleanup
    text: "Lambda can retain /tmp files after an invocation failure and environment reset, so code must manage temporary files."
    source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html
  - id: dynamodb-managed-role
    text: "AWSLambdaDynamoDBExecutionRole grants DynamoDB Streams read actions and CloudWatch Logs write actions."
    source: https://docs.aws.amazon.com/aws-managed-policy/latest/reference/AWSLambdaDynamoDBExecutionRole.html
  - id: function-url-qualifiers
    text: "A Lambda function URL can target an alias or the unpublished $LATEST version, but cannot be attached directly to a numbered published version."
    source: https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html
cards:
  - id: lambda-145
    q: "Which Lambda API should replace the deprecated InvokeAsync operation?"
    a: "Use Invoke with InvocationType Event."
    facts: [invokeasync-deprecated]
  - id: lambda-147
    q: "What happens to repeated query parameters sent to a Lambda target when ALB multi-value headers are disabled?"
    a: "The load balancer forwards the last value for each repeated parameter."
    facts: [alb-last-query]
  - id: lambda-149
    q: "How can a Lambda handler be organized to make its application logic easier to test?"
    a: "Keep the handler as the entry point and separate the core logic."
    facts: [handler-core-logic]
  - id: lambda-133
    q: "Does a Lambda environment reset guarantee that /tmp files are deleted?"
    a: "No. Files can remain after a reset. Delete files when they are no longer needed."
    facts: [tmp-cleanup]
  - id: lambda-142
    q: "Which AWS managed policy provides Lambda DynamoDB Streams read and logging permissions?"
    a: "AWSLambdaDynamoDBExecutionRole."
    facts: [dynamodb-managed-role]
  - id: lambda-092
    q: "A team wants an AWS Lambda function URL to serve a published release. Should it attach the URL directly to the numbered function version?"
    a: "Attach the URL to an alias pointing to the published version. URLs can target an alias or `$LATEST`, but not a numbered version directly."
    trap: true
    facts: [function-url-qualifiers]
---
Lambda integrations have details that affect how requests reach a function, how code is tested, and which permissions are needed. Match each behavior to the relevant API, endpoint, or execution role.

### How it works

1. Use the Lambda `Invoke` API for asynchronous callers instead of the deprecated `InvokeAsync` API.
2. With ALB multi-value headers disabled, repeated headers and query parameters are forwarded using their last value.
3. Keep the Lambda handler as the entry point and separate core application logic so it is easier to unit test.
4. Manage temporary files in `/tmp`: files can remain after an invocation failure and an execution environment reset.
5. `AWSLambdaDynamoDBExecutionRole` grants read actions for DynamoDB Streams and write actions for CloudWatch Logs.
6. A Lambda function URL can target an alias or the unpublished `$LATEST` version.

### Exam cues

- If the question says an asynchronous caller uses deprecated `InvokeAsync`, think the `Invoke` API, because AWS directs asynchronous callers to it.
- If the question says repeated query parameters reach an ALB Lambda target with multi-value headers disabled, think the last value, because that is what the load balancer forwards.
- If the question says Lambda application logic is hard to unit test, think separating it from the handler, because AWS recommends that structure.
- If the question says `/tmp` files might remain after a failed invocation and reset, think explicit file management, because the reset does not guarantee their removal.
- If the question says a Lambda function needs DynamoDB Streams read and CloudWatch Logs write permissions, think `AWSLambdaDynamoDBExecutionRole`, because it grants those actions.
- If the question says a function URL must serve a published Lambda release, think an alias, because a URL cannot target a numbered version directly.

### Remember

- Function URLs can target an alias or `$LATEST`, not a numbered published version.
- `AWSLambdaDynamoDBExecutionRole` includes DynamoDB Streams read and CloudWatch Logs write actions.

> **Trap:** A function URL cannot attach directly to a numbered published version. Point it to an alias to serve that release.
