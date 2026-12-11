---
title: "PLACEHOLDER lambda/operations-in-depth-2"
level: professional
order: 110
facts:
  - id: function-url-required-actions
    text: "Since October 2025, newly created Lambda function URLs need authorization for both lambda:InvokeFunctionUrl and lambda:InvokeFunction."
    source: https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html
  - id: execution-environment-log-stream
    text: "A Lambda execution environment writes to one CloudWatch Logs stream throughout its lifetime, so invocations that reuse that environment share a stream."
    source: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html#monitoring-cloudwatchlogs-console
  - id: function-url-qualifiers
    text: "A Lambda function URL can target an alias or the unpublished $LATEST version, but cannot be attached directly to a numbered published version."
    source: https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html
cards:
  - id: lambda-087
    q: "A caller has lambda:InvokeFunctionUrl for an AWS Lambda function URL created after October 2025, but requests are denied. Which additional action must be authorized?"
    a: "lambda:InvokeFunction. New function URLs require both invocation actions from October 2025 onward."
    facts: [function-url-required-actions]
  - id: lambda-090
    q: "An AWS Lambda function writes several invocation request IDs into one CloudWatch Logs stream. Does each invocation need a separate stream?"
    a: "No. One execution environment keeps the same stream for its lifetime; invocations reusing that environment share it."
    facts: [execution-environment-log-stream]
  - id: lambda-092
    q: "A team wants an AWS Lambda function URL to serve a published release. Should it attach the URL directly to the numbered function version?"
    a: "Attach the URL to an alias pointing to the published version. URLs can target an alias or `$LATEST`, but not a numbered version directly."
    trap: true
    facts: [function-url-qualifiers]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
