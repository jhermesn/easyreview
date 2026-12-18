---
title: Test events and structured logs
level: associate
order: 95
revised:
  - date: 2026-12-18
    note: Added where Node.js function output and runtime handler duration appear in CloudWatch Logs.
    cards: []
facts:
  - id: test-event
    text: A Lambda test event is a JSON document passed to the function; a function that needs no input can use an empty object.
    source: https://docs.aws.amazon.com/lambda/latest/dg/testing-functions.html
  - id: test-sync
    text: A console test invokes the function synchronously with the test event and shows the execution result.
    source: https://docs.aws.amazon.com/lambda/latest/dg/testing-functions.html
  - id: test-private
    text: Private test events are visible only to the user who created them, need no extra permissions, and are limited to 10 per function.
    source: https://docs.aws.amazon.com/lambda/latest/dg/testing-functions.html#creating-private-events
  - id: test-shareable
    text: Shareable test events can be used and edited by other users in the same account; Lambda keeps them as schemas in the EventBridge schema registry named lambda-testevent-schemas.
    source: https://docs.aws.amazon.com/lambda/latest/dg/testing-functions.html#creating-shareable-events
  - id: test-shareable-perms
    text: Working with shareable test events requires EventBridge schema registry permissions such as schemas:CreateSchema and schemas:DescribeSchema.
    source: https://docs.aws.amazon.com/lambda/latest/dg/testing-functions.html#creating-shareable-events
  - id: test-sam
    text: The AWS SAM CLI command sam remote test-event works with shareable test events.
    source: https://docs.aws.amazon.com/lambda/latest/dg/testing-functions.html#creating-shareable-events
  - id: log-json
    text: Lambda can send logs to CloudWatch Logs as plain text or as JSON key-value pairs; AWS recommends JSON unless existing tools need plain text, and plain text is the default.
    source: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-logformat.html
  - id: log-json-app
    text: With the JSON format, application logs written through supported built-in methods, such as Python's logging library or Node.js console methods, carry timestamp, level, message and request ID keys with no code change.
    source: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-logformat.html#monitoring-cloudwatchlogs-JSON-application
  - id: log-other-runtimes
    text: In runtimes without native JSON application logs, a library such as Powertools for AWS Lambda can still produce structured JSON logs.
    source: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-logformat.html#monitoring-cloudwatchlogs-logformat-supported
  - id: log-config
    text: The LoggingConfig setting, LogFormat set to JSON or Text, can be changed in the console, the CLI, the Lambda API, AWS SAM and CloudFormation; old log entries keep their format.
    source: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-logformat.html#monitoring-cloudwatchlogs-set-format
  - id: log-level-json
    text: Log-level filtering requires the JSON log format and is set separately for application logs (ApplicationLogLevel) and system logs (SystemLogLevel).
    source: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-log-level.html
  - id: log-level-threshold
    text: Lambda sends only logs at the chosen level or less detailed ones; with WARN, INFO and DEBUG messages are dropped. Both levels default to INFO.
    source: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-log-level.html
  - id: log-level-missing
    text: An application log entry without a valid level is treated as INFO.
    source: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-log-level.html
  - id: log-level-code
    text: A log level set in the function code, such as Python's setLevel(), overrides the level configured on the function.
    source: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-log-level.html#monitoring-cloudwatchlogs-log-level-setting
  - id: report-memory
    text: "In Lambda REPORT logs, Memory Size is allocated memory; Max Memory Used is the highest usage reported across invocations sharing an environment."
    source: https://docs.aws.amazon.com/lambda/latest/dg/nodejs-logging.html
  - id: report-error
    text: "Lambda REPORT logs can include an error status and error type after a runtime crash."
    source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html
  - id: python-context
    text: "The Python Lambda context exposes log_group_name, log_stream_name, and aws_request_id."
    source: https://docs.aws.amazon.com/lambda/latest/dg/python-context.html
  - id: node-log-contents
    text: "For a Node.js Lambda function, CloudWatch Logs receives application output from stdout and stderr together with runtime invocation records; the REPORT record includes the time the handler spent processing the event."
    source: https://docs.aws.amazon.com/lambda/latest/dg/nodejs-logging.html#node-logging-output
cards:
  - id: lambda-106
    q: Several developers in one account want to reuse the same saved Lambda test event in the console. What should they create, and where does Lambda store it?
    a: A shareable test event. Lambda stores it as a schema in the lambda-testevent-schemas EventBridge schema registry.
    facts: [test-shareable]
  - id: lambda-107
    q: A developer can't see the team's shareable Lambda test events, but private ones work. What is the likely cause?
    a: Missing EventBridge schema registry permissions, such as schemas:DescribeSchema. Private events need no extra permissions.
    facts: [test-shareable-perms, test-private]
  - id: lambda-108
    q: How does the Lambda console run a test event?
    a: It invokes the function synchronously with the JSON event and shows the execution result.
    facts: [test-event, test-sync]
  - id: lambda-109
    q: A Python function logs with the standard logging library. The team wants each log line to be JSON with level and request ID so it can be filtered. What is the least effort change?
    a: Set the function's log format to JSON. Supported logging methods then emit structured entries without code changes.
    facts: [log-json, log-json-app]
  - id: lambda-110
    q: A team wants Lambda to drop DEBUG and INFO application logs in production. What must be configured?
    a: JSON log format, then ApplicationLogLevel set to WARN or a less detailed level.
    facts: [log-level-json, log-level-threshold]
  - id: lambda-111
    q: Can ApplicationLogLevel filtering be used while the function keeps the plain text log format?
    a: No. Log-level filtering needs the JSON log format.
    trap: true
    facts: [log-level-json]
  - id: lambda-112
    q: The function's application log level is WARN, yet INFO messages still appear. The code calls logger.setLevel(logging.INFO). Why?
    a: A level set in code overrides the level configured on the function.
    facts: [log-level-code]
  - id: lambda-113
    q: A function on a runtime without native JSON application logs must still write structured logs. What can it use?
    a: A logging library that writes JSON, such as Powertools for AWS Lambda.
    facts: [log-other-runtimes]
  - id: lambda-139
    q: "What do Memory Size and Max Memory Used mean in a Lambda REPORT line?"
    a: "Memory Size is allocated memory. Max Memory Used is the peak across invocations in the same execution environment."
    facts: [report-memory]
  - id: lambda-140
    q: "How should a developer investigate a suspected AWS Lambda memory failure?"
    a: "Inspect the invocation status and runtime error logs alongside memory usage. Memory fields alone do not establish a failure."
    facts: [report-error]
  - id: lambda-141
    q: "Where can a Python Lambda handler find its log stream and invocation request ID?"
    a: "Use context.log_stream_name and context.aws_request_id. The context also provides log_group_name."
    facts: [python-context]
  - id: lambda-160
    q: "Where can a developer inspect a Node.js AWS Lambda function's logged errors and handler execution time for an invocation?"
    a: "Amazon CloudWatch Logs. Application stdout and stderr carry logged errors, and the runtime REPORT record's Duration field gives handler processing time."
    facts: [node-log-contents]
---
Lambda's console tests and logging settings cover two daily developer tasks: running a function with sample input, and writing logs that tools can filter by field.

### How it works

1. Create a test event, a JSON document, as private (only you, no extra permissions, up to 10 per function) or shareable (everyone in the account).
2. Lambda stores shareable events in the `lambda-testevent-schemas` EventBridge schema registry, so users need schema registry permissions; `sam remote test-event` can use them.
3. Choose Test: Lambda invokes the function synchronously and shows the execution result.
4. Set `LoggingConfig` `LogFormat` to `JSON`. Supported built-in loggers then write `timestamp`, `level`, `message` and the request ID as keys; other runtimes can use Powertools for AWS Lambda.
5. Set `ApplicationLogLevel` and `SystemLogLevel`. Lambda sends only entries at that level or less detailed ones to CloudWatch Logs.
6. For Node.js functions, inspect application output from `stdout` and `stderr` alongside runtime invocation records in CloudWatch Logs. The runtime's `REPORT` record includes `Duration`, the time the handler spent processing the event.

### Exam cues
- If the question says investigate a Node.js Lambda function's logged errors and handler processing time, think CloudWatch Logs, because it contains application output and runtime `REPORT` records.
- If the question says a Lambda REPORT line lists memory values, think allocation and environment peak, because those fields measure different things.
- If the question says a Lambda REPORT line contains memory fields, think to inspect status and runtime logs, because the fields also appear for successful invocations.
- If the question says Python Lambda code needs its current request ID and log stream, think the context object, because it exposes both values.
- If the question says share Lambda console test events with teammates, think shareable test events, because Lambda keeps them in a schema registry everyone in the account can use.
- If the question says filter logs by field without parsing text, think JSON log format, because each entry becomes key-value pairs.
- If the question says stop sending debug logs without a code change, think application log-level filtering, because Lambda drops entries below the chosen level.

### Remember

- Plain text is the default log format; level filtering needs JSON.
- Both log levels default to INFO; entries with no valid level count as INFO.
- A level set in code wins over the function setting.
- The Node.js runtime's `REPORT` Duration field measures handler processing time.

> **Trap:** Log-level filtering does nothing for a function that still uses the plain text format.
