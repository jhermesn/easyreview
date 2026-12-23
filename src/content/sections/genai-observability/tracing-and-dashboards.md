---
title: Tracing and dashboards for model calls
level: associate
order: 30
facts:
  - id: genai-views
    text: CloudWatch generative AI observability has pre-built views for model invocations and for Amazon Bedrock AgentCore, with end-to-end prompt tracing.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/GenAI-observability.html
  - id: invocation-view
    text: The model invocations view shows token use and errors, and needs model invocation logging sent to CloudWatch Logs to show invocation inputs and outputs.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/model-invocations.html
  - id: agentcore
    text: AgentCore metrics, spans and traces need CloudWatch Transaction Search turned on once, and ADOT instrumentation in the agent code for spans and custom metrics.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-configure.html
  - id: semconv
    text: Agent frameworks with supported instrumentation libraries emit telemetry that follows OpenTelemetry and generative AI semantic conventions.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-configure.html
  - id: spans
    text: A span records one operation with its start time, end time and metadata, and spans form a parent and child hierarchy that makes up a trace.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Transaction-Search.html
  - id: xray
    text: API Gateway and Lambda integrate with X-Ray for tracing; AWS recommends moving from the X-Ray SDKs, in maintenance mode since February 25, 2026, to OpenTelemetry.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-services.html
  - id: insights
    text: Lambda Insights collects function CPU time, memory, disk and network metrics, plus diagnostics such as cold starts.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Lambda-Insights.html
  - id: queue
    text: A Lambda consumer of an SQS queue continues the X-Ray trace automatically; other consumers must be instrumented to recover the trace context from the message.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-services-sqs.html
  - id: annotations
    text: X-Ray annotations are key-value pairs indexed for filter expressions, so traces can be searched and grouped by them.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
  - id: span-pii
    text: With Transaction Search, spans are stored in CloudWatch Logs, where data masking can protect personal data in them.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Transaction-Search.html
  - id: sagemaker
    text: SageMaker AI endpoints publish invocation and instance metrics to CloudWatch.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html
  - id: sagemaker-logs
    text: What a SageMaker AI model container writes to stdout or stderr is sent to CloudWatch Logs.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/logging-cloudwatch.html
cards:
  - id: genai-observability-019
    q: A chat request passes through API Gateway, a Lambda function, a retrieval step and a model call, and it is sometimes slow. What shows the time spent in each step?
    a: |-
      A **distributed trace** with a span for each step.
      Metrics give totals for one service, not the path of one request.
    facts: [spans, genai-views]
  - id: genai-observability-020
    q: A team opens the CloudWatch model invocations view for Amazon Bedrock and wants to read the prompt and answer of each request. What must be enabled?
    a: |-
      **Model invocation logging** to CloudWatch Logs.
      The view's invocation content comes from those logs.
    facts: [invocation-view]
  - id: genai-observability-021
    q: An agent runs on Amazon Bedrock AgentCore, and no spans appear in CloudWatch. Which two setup steps should be checked?
    a: |-
      **Transaction Search** is on, and the agent code uses **ADOT**.
      Invocation logging does not produce the agent's spans.
    facts: [agentcore]
  - id: genai-observability-022
    q: An AWS Lambda function that calls Amazon Bedrock is slow only on some invocations, and the team suspects memory and cold starts. What should it enable?
    a: |-
      **Lambda Insights**.
      It reports memory, CPU, network and cold starts of the function.
    facts: [insights]
  - id: genai-observability-023
    q: A request is put on an Amazon SQS queue and processed by a container that calls a model. The X-Ray trace ends at the queue. What fixes it?
    a: |-
      Instrument the consumer to **recover the trace context** from the message.
      Only a Lambda consumer continues it automatically.
    trap: true
    facts: [queue]
  - id: genai-observability-024
    q: Engineers want to filter AWS X-Ray traces of a model application by prompt version and tenant. Where should the code put these values?
    a: |-
      In **annotations**.
      Annotations are indexed for filter expressions; other added data is not searched that way.
    facts: [annotations]
  - id: genai-observability-025
    q: A model runs on a SageMaker AI endpoint, and a team wants the time each step of one user request took, from the API to the model. Are endpoint metrics enough?
    a: |-
      No. Endpoint metrics describe the endpoint, not one request's path.
      Trace the calling application, with a span around the endpoint call.
    trap: true
    facts: [sagemaker, spans]
  - id: genai-observability-026
    q: Spans stored through CloudWatch Transaction Search may contain personal data from prompts. What can protect it?
    a: |-
      **Data masking** in CloudWatch Logs, where the spans are stored.
      Better still, do not put prompt text in span attributes.
    facts: [span-pii]
---
Metrics say that something is slow or failing. A trace says where, and a dashboard puts the signals next to each other so people see a problem early.

### How it works

1. Instrument the application, for example with ADOT, and enable tracing on API Gateway and Lambda.
2. Pass the trace context to every later step, including asynchronous ones.
3. Add searchable values such as prompt version, model and tenant.
4. Show traffic, errors, latency, tokens, cost, quality and blocked answers together, with a link to the traces.

| Need | Use |
|---|---|
| Model usage with no code | Model invocations view |
| Agent steps and sessions | AgentCore view with Transaction Search |
| Path across API and function | X-Ray tracing |
| Function memory and cold starts | Lambda Insights |

A SageMaker AI endpoint gives metrics and container logs. The trace of the whole request comes from the application that calls it.

### Exam cues

- If the question says which step is slow, think tracing, because a metric cannot follow one request.
- If the question says the trace stops at a queue, think context propagation in the consumer.
- If the question says search traces by a business value, think annotations.
- If the question says cold starts or memory, think Lambda Insights.

### Remember

- Model invocations content needs invocation logging.
- AgentCore spans need Transaction Search.
- X-Ray SDKs are in maintenance mode; use OpenTelemetry for new work.

> **Trap:** A dashboard of model metrics looks healthy while a slow retrieval step hurts users. Trace the whole request.
