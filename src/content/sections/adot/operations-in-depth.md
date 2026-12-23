---
title: Direct export and collector pipelines
level: professional
order: 20
facts:
  - id: direct-export
    text: Supported ADOT SDKs can export telemetry directly to AWS OTLP endpoints without a collector.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-OTLP-UsingADOT.html#CloudWatch-OTLP-UsingADOT
  - id: direct-endpoint
    text: The X-Ray OTLP traces endpoint is https://xray.<region>.amazonaws.com/v1/traces.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-OTLPEndpoint.html#CloudWatch-TracesEndpoint
  - id: direct-transaction
    text: "Spans sent to the X-Ray OTLP endpoint can carry x-aws-log-group and x-aws-log-stream headers to be stored in that log group; to keep them with X-Ray segments, enable Transaction Search and omit the headers."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-OTLPEndpoint.html
  - id: direct-role
    text: The documented ADOT SDK trace export setup grants AWSXrayWriteOnlyPolicy to the application
      role.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-OTLP-UsingADOT.html#setup-iam-permissions-role
  - id: direct-credentials
    text: ADOT SDKs discover export credentials through AWS SDK credential providers.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-OTLP-UsingADOT.html#configure-credentials-providers
  - id: direct-protocol
    text: AWS OTLP endpoints support HTTP, not gRPC.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-OTLPEndpoint.html#CloudWatch-LimitsandRestrictions
  - id: collector-role
    text: An OpenTelemetry Collector receives, processes, and exports telemetry from applications and
      other sources.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-OTLPSimplesetup.html#CloudWatch-OTLPSimplesetup
  - id: otlp-receiver
    text: An OTLP receiver accepts telemetry from applications using OpenTelemetry SDKs.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-OTLPSimplesetup.html#CloudWatch-OTLPSupportedReceivers
  - id: prometheus-receiver
    text: A Prometheus receiver scrapes metrics from Prometheus-compatible endpoints.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-OTLPSimplesetup.html#CloudWatch-OTLPSupportedReceivers
  - id: collector-processing
    text: A collector can batch, filter, add or remove attributes, and sample telemetry before export.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-OTLPSimplesetup.html#CloudWatch-OTLPSimplesetup
  - id: prometheus-export
    text: ADOT can send scraped metrics to an Amazon Managed Service for Prometheus workspace through
      prometheusremotewrite.
    source: https://docs.aws.amazon.com/prometheus/latest/userguide/AMP-onboard-ingest-metrics-OpenTelemetry.html#AMP-otel-advanced
  - id: collector-service-pipelines
    text: Collector configuration wires receivers, processors, and exporters under service.pipelines and
      activates extensions under service.extensions.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-OTLPSimplesetup.html#CloudWatch-OTLPSimplesetupConfigureCollector
  - id: lambda-wrapper
    text: "To turn on automatic instrumentation in a Lambda function, add the AWS Lambda layer for OpenTelemetry and set the environment variable `AWS_LAMBDA_EXEC_WRAPPER` to `/opt/otel-instrument`."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Application-Signals-Enable-LambdaMain.html#Enable-Lambda-Manually
  - id: lambda-no-code
    text: "The ADOT Lambda layer instruments a function without a change to its code."
    source: https://docs.aws.amazon.com/lambda/latest/dg/python-tracing.html#python-adot
  - id: active-only
    text: "Lambda active tracing records sampled invocations; to see the outgoing calls of the function, its code must be instrumented too."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-services-lambda.html
cards:
  - id: adot-002
    q: Can an application use ADOT to send traces to X-Ray without a collector?
    a: "Yes. Use a supported ADOT SDK and the X-Ray OTLP traces endpoint over HTTP, with credentials and permissions. Name a log group in headers, or use Transaction Search."
    facts:
      - direct-export
      - direct-endpoint
      - direct-transaction
      - direct-role
      - direct-credentials
      - direct-protocol
  - id: adot-006
    q: "A supported ADOT SDK must send traces directly to the X-Ray OTLP endpoint in an account without Transaction Search. Is this possible?"
    a: "Yes. Add the `x-aws-log-group` and `x-aws-log-stream` headers to each request, and X-Ray stores the spans in that log group."
    facts:
      - direct-export
      - direct-transaction
  - id: adot-007
    q: What is the ADOT collector processing sequence?
    a: Receiver, processors, exporter. Receivers accept or scrape telemetry; processors can batch,
      filter, or sample it; exporters send it to monitoring destinations.
    facts:
      - collector-role
      - otlp-receiver
      - prometheus-receiver
      - collector-processing
      - prometheus-export
  - id: adot-008
    q: "An ADOT collector receives application traces, but its X-Ray exporter is not referenced in the trace pipeline. What should the team change?"
    a: "Connect the receiver, processors, and exporter in the collector service.pipelines configuration."
    facts:
      - collector-service-pipelines
      - collector-role
  - id: adot-011
    q: "The OpenTelemetry layer is attached to an AWS Lambda function, but no automatic instrumentation happens. Which setting is missing?"
    a: "**The environment variable `AWS_LAMBDA_EXEC_WRAPPER=/opt/otel-instrument`.**\nThe wrapper starts the function with instrumentation, so the code does not change."
    facts: [lambda-wrapper, lambda-no-code]
  - id: adot-012
    q: "An AWS Lambda function has active tracing on, and AWS X-Ray shows its invocations but not its calls to other services. What is missing?"
    a: "**Instrumentation of the function**, for example with the ADOT Lambda layer.\nActive tracing alone records the invocation."
    trap: true
    facts: [active-only, lambda-no-code]
revised:
  - date: 2026-12-22
    note: "Transaction Search is no longer required to send spans to the X-Ray OTLP endpoint."
    cards: [adot-002, adot-006]
---
ADOT can export telemetry directly from a supported SDK or through a collector. A collector receives telemetry, processes it, and exports it to a destination.

### How it works

1. For direct trace export, configure a supported ADOT SDK to send to the X-Ray OpenTelemetry Protocol (OTLP) traces endpoint. Set the log group and log stream headers, or enable Transaction Search and omit them. Use HTTP, and configure credentials. The documented setup grants `AWSXrayWriteOnlyPolicy` to the application role; ADOT discovers credentials through AWS SDK credential providers.
2. For collector export, configure a receiver. An OTLP receiver accepts telemetry from OpenTelemetry SDKs, while a Prometheus receiver scrapes metrics from compatible endpoints.
3. Configure processors as needed to batch, filter, sample, or add and remove attributes before export. Connect the receiver, processors, and exporter under `service.pipelines`; activate extensions under `service.extensions`.
4. Export the telemetry. For example, `prometheusremotewrite` sends scraped metrics to an Amazon Managed Service for Prometheus workspace.

### Exam cues

- If the question says a supported SDK must send traces to X-Ray without a collector, think direct OTLP export, because the SDK can send to the X-Ray endpoint.
- If the question says send spans directly without Transaction Search, think log group and log stream headers, because X-Ray then stores the spans in that log group.
- If the question says a collector receives traces but its exporter is absent from the pipeline, think `service.pipelines`, because the receiver, processors, and exporter must be connected there.
- If the question says Prometheus metrics need to reach a workspace, think Prometheus receiver and `prometheusremotewrite`, because one scrapes the metrics and the other exports them.
- If the question says trace the downstream calls of a Lambda function with no code change, think the ADOT Lambda layer and its wrapper variable, because active tracing alone records only invocations.

### Remember

- Collector sequence: receiver, processors, exporter.
- X-Ray OTLP traces endpoint: `https://xray.<region>.amazonaws.com/v1/traces`.
- AWS OTLP endpoints support HTTP, not gRPC.
- Lambda wrapper: `AWS_LAMBDA_EXEC_WRAPPER=/opt/otel-instrument`.

> **Trap:** Direct export removes the collector, but it still needs a destination for spans (log group headers or Transaction Search), credentials, and the documented permissions.
