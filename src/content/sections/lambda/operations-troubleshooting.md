---
title: Lambda operations and troubleshooting
level: associate
order: 900
facts:
  - id: java-go-runtimes
    text: "Lambda provides managed runtimes for Java, Python, Node.js, .NET and Ruby, and OS-only runtimes for native executables such as Go. Available language versions and their support dates change over time."
    source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtimes-supported
  - id: go-container
    text: "Lambda supports Go functions packaged as container images."
    source: https://docs.aws.amazon.com/lambda/latest/dg/go-image.html
  - id: dynamodb-stream-mapping
    text: "Enable DynamoDB Streams and configure a Lambda event source mapping. Lambda polls stream records and invokes the function with batches."
    source: https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html
  - id: active-tracing
    text: Lambda Active tracing automatically sends segments for sampled requests.
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html
  - id: error-rate
    text: "Lambda function error rate is the Errors metric divided by Invocations."
    source: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html
  - id: create-role-error
    text: "A newly created IAM role can take a few seconds to become available, so creating a Lambda function with it right away can fail until the role propagates."
    source: https://docs.aws.amazon.com/lambda/latest/dg/runtimes-walkthrough.html
  - id: create-errors
    text: "CreateFunction reports distinct errors for invalid parameters, exhausted code storage, resource conflicts, and service failures."
    source: https://docs.aws.amazon.com/lambda/latest/api/API_CreateFunction.html
  - id: duration-metric
    text: "The Lambda Duration metric is the time the function code spends on an event, without cold start time, while IteratorAge is the wait between a stream receiving a record and Lambda getting it."
    source: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html
  - id: kinesis-discard
    text: "When a function fails on a Kinesis batch, Lambda retries until the records expire or reach the maximum age or retry count of the mapping, then discards them and continues."
    source: https://docs.aws.amazon.com/lambda/latest/dg/kinesis-on-failure-destination.html
  - id: bisect-timeouts
    text: "BisectBatchOnFunctionError splits a failed Kinesis batch in two, which isolates bad records and helps to avoid timeouts, and the split does not use up the retry quota."
    source: https://docs.aws.amazon.com/lambda/latest/dg/kinesis-on-failure-destination.html
  - id: memory-cpu
    text: "Lambda allocates CPU in proportion to the configured memory, so more memory can shorten the run time of CPU-bound work."
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html
  - id: post-runtime-extensions-duration
    text: "The Lambda PostRuntimeExtensionsDuration metric is the time that the runtime spends running code for extensions after the function code has completed."
    source: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html
  - id: report-line-fields
    text: "A Lambda REPORT log line gives the duration, billed duration, memory size and maximum memory used of an invocation."
    source: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html
  - id: insights-system-metrics
    text: "CloudWatch Lambda Insights collects system-level metrics for a function, including CPU time, memory, disk and network, through an extension supplied as a Lambda layer."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Lambda-Insights.html
  - id: insights-role-policy
    text: "Enabling Lambda Insights in an AWS SAM template includes adding the CloudWatchLambdaInsightsExecutionRolePolicy managed policy to the function."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Lambda-Insights-Getting-Started-SAM-CLI.html
cards:
  - id: lambda-102
    q: "How can AWS Lambda run Java and Go functions deployed as .zip file archives?"
    a: "Use a Java managed runtime or an OS-only runtime for Go."
    facts: [java-go-runtimes]
  - id: lambda-104
    q: "Can an AWS Lambda Go function be deployed as a container image?"
    a: "Yes. Build a compatible container image for the Go function."
    facts: [go-container]
  - id: lambda-080
    q: How can AWS Lambda run code in response to events from Amazon DynamoDB?
    a: "Enable DynamoDB Streams and configure a Lambda event source mapping. Lambda polls stream records and invokes the function with batches."
    facts: [dynamodb-stream-mapping]
  - id: lambda-105
    q: "An operator needs request segments from a Lambda function to diagnose a serverless application with AWS X-Ray. Which function setting should be enabled?"
    a: "Enable Lambda Active tracing. It automatically sends segments for sampled requests."
    facts: [active-tracing]
  - id: lambda-136
    q: "How is an AWS Lambda function error rate calculated from CloudWatch metrics?"
    a: "Divide Errors by Invocations."
    facts: [error-rate]
  - id: lambda-137
    q: "What can cause a Lambda CreateFunction role-assumption error immediately after creating the role?"
    a: "The new role may not yet be available to Lambda. Wait briefly and retry."
    facts: [create-role-error]
  - id: lambda-138
    q: "How can a developer distinguish a Lambda CreateFunction parameter error from a code storage quota error?"
    a: "Inspect the exception type. InvalidParameterValueException and CodeStorageExceededException identify different failures."
    facts: [create-errors]
  - id: lambda-154
    q: "Which language families have AWS Lambda managed runtimes, and why should a developer check the runtime support table before choosing a version?"
    a: "Java, Python, Node.js, .NET and Ruby. Supported versions and deprecation dates change over time."
    facts: [java-go-runtimes]
  - id: lambda-204
    q: "An alarm must fire when the code of an AWS Lambda function gets slower, not when its stream falls behind. Duration or IteratorAge?"
    a: "**Duration**. It measures the time the code spends on an event.\nIteratorAge shows how long records waited in the stream."
    facts: [duration-metric]
  - id: lambda-205
    q: "An AWS Lambda consumer times out on every Kinesis batch, and later some records are missing from the output. Why?"
    a: "Lambda retried until the records expired or reached a retry or age limit, then **discarded** them.\nAdd an on-failure destination and make the batches finish in time."
    trap: true
    facts: [kinesis-discard]
  - id: lambda-206
    q: "An AWS Lambda function runs out of time on large Kinesis batches of CPU-heavy records. Which settings help?"
    a: "More **memory**, which adds CPU, a smaller batch size, or `BisectBatchOnFunctionError`, which splits a failed batch."
    facts: [memory-cpu, bisect-timeouts]
  - id: lambda-230
    q: "After an extension was added to an AWS Lambda function, `Duration` is stable. Which metric shows the time the extension runs after the function code?"
    a: "`PostRuntimeExtensionsDuration`.\n`Duration` covers the time the function code spends on the event."
    facts: [post-runtime-extensions-duration, duration-metric]
  - id: lambda-231
    q: "An AWS Lambda function must be checked for CPU and network limits. Are its REPORT log lines enough?"
    a: "No. REPORT lines show duration and memory. Turn on Lambda Insights for CPU time, disk and network.\nIt needs the extension layer and the `CloudWatchLambdaInsightsExecutionRolePolicy` managed policy."
    trap: true
    facts: [report-line-fields, insights-system-metrics, insights-role-policy]
revised:
  - date: 2026-12-17
    note: "Expanded the managed runtime families and clarified that version support changes over time."
    cards: []
---
Lambda operations include choosing runtime and packaging options and configuring stream-driven invocation.

### How it works

1. Choose a Java managed runtime for Java functions or an OS-only runtime for Go functions.
2. Package a Go function as a compatible container image when using image deployment.
3. Enable DynamoDB Streams and configure a Lambda event source mapping. Lambda polls records and invokes the function with batches.

A runtime supplies the language environment. Check the supported-runtime table when choosing a version, since language releases and deprecation dates change.

### Exam cues

- If the question says calculate a Lambda function error rate, think Errors divided by Invocations, because these count function errors and function invocations.
- If the question says Lambda cannot assume a newly created execution role, think role availability, because a short delay can occur after creation.
- If the question says a Lambda function cannot be created, think the returned exception type, because parameter, storage, conflict, and service errors are distinct.
- If the question says obtain Lambda request segments for troubleshooting, think Active tracing, because it automatically sends segments for sampled requests.
- If the question says choose a Lambda runtime for Go, think OS-only runtime, because Lambda supports Go through that runtime option.
- If the question says deploy a Go Lambda function as an image, think a compatible container image, because Lambda supports that packaging.
- If the question says invoke Lambda for DynamoDB stream records, think enable Streams and configure an event source mapping, because Lambda polls the stream and invokes the function with batches.
- If the question says detect slow function code, think the Duration metric, because IteratorAge measures the delay of the stream.
- If the question says stream records vanish after repeated timeouts, think the retry and age limits of the mapping, because Lambda discards records that reach them.

### Remember

- Managed runtime families include Java, Python, Node.js, .NET and Ruby; version support changes over time.
- Java has managed runtimes; Go has an OS-only runtime option.
- DynamoDB event source mappings invoke functions with record batches.
- Duration leaves out cold start time.
- `PostRuntimeExtensionsDuration`: extension time after the function code. `Duration`: function code time.
- CPU, disk and network metrics come from Lambda Insights, not from REPORT lines.

> **Trap:** A DynamoDB stream integration requires an event source mapping for Lambda to poll and batch the records.
