---
title: OpenTelemetry straight into CloudWatch
level: professional
order: 250
facts:
  - id: otlp-auth
    text: CloudWatch has OTLP endpoints for metrics, logs and traces that authenticate with SigV4, recommended on AWS, or with a bearer token for workloads outside AWS or without the AWS SDK.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-OTLPEndpoint.html
  - id: metric-labels
    text: CloudWatch keeps resource, scope and data point attributes of OTLP metrics as labels that can be queried with PromQL and used in alarms.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-PromQL.html
  - id: metric-choice
    text: AWS recommends OTLP metrics for most new workloads, with up to 150 labels per data point; EMF fits existing instrumentation or Lambda code that writes metrics as logs. Per-request IDs do not suit OTLP labels.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Embedded_Metric_Format.html
  - id: metric-price
    text: "December 2026 pricing: OTel metrics are billed per GB ingested with no charge per unique series; each unique dimension combination of a classic custom metric is billed as a separate metric."
    source: https://aws.amazon.com/cloudwatch/pricing/
  - id: ts-index
    text: Transaction Search stores ingested spans as structured logs in the aws/spans log group and indexes a percentage of them as X-Ray trace summaries, 1% at no charge by default.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Enable-TransactionSearch.html
  - id: ts-own-group
    text: Spans can be sent to the X-Ray OTLP endpoint without Transaction Search by naming a log group and stream in the x-aws-log-group and x-aws-log-stream headers.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Enable-TransactionSearch.html
  - id: ts-policy
    text: Enabling Transaction Search through the API needs a CloudWatch Logs resource policy that lets xray.amazonaws.com write events to the span log groups.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Enable-TransactionSearch.html
  - id: endpoints
    text: Each OTLP signal uses its own interface VPC endpoint, monitoring for metrics, logs for logs and xray for traces.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-and-interface-VPC.html
  - id: resource-attrs
    text: The CloudWatch OpenTelemetry quickstart puts service name, version and environment on the resource shared by metrics, traces and logs, not on each data point.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/GettingSetup.html
  - id: collector-modes
    text: A collector can run as a node agent (DaemonSet), as a sidecar beside each application, or as a central gateway that batches, holds the export credentials and is one place for filtering and sampling.
    source: https://aws.amazon.com/blogs/mt/deploy-opentelemetry-gateway-on-aws-monitoring-your-observability-pipeline/
  - id: tail-sampling
    text: Tail sampling in the ADOT collector decides after the spans of a trace are complete, so a policy can keep all errors and a fraction of successes.
    source: https://aws.amazon.com/about-aws/whats-new/2023/05/aws-distro-opentelemetry-advanced-sampling/
  - id: xray-maintenance
    text: Since February 25, 2026 the X-Ray SDKs and daemon are in maintenance mode with security releases only, and AWS recommends migrating to OpenTelemetry.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-daemon-timeline.html
cards:
  - id: cloudwatch-212
    q: An on-premises application already uses an OpenTelemetry SDK and cannot use the AWS SDK. Can it send telemetry to the CloudWatch OTLP endpoints?
    a: |-
      Yes. Authenticate with a bearer token.
      SigV4 is recommended on AWS; bearer tokens cover workloads outside AWS or without the SDK.
    facts: [otlp-auth]
  - id: cloudwatch-213
    q: A team publishes new application metrics with many labels, such as pod name and version, and wants PromQL. Should it use embedded metric format or OTLP metrics in CloudWatch?
    a: |-
      OTLP metrics.
      They keep attributes as PromQL labels and allow up to 150 per data point. EMF fits existing instrumentation or Lambda log output.
    facts: [metric-labels, metric-choice]
  - id: cloudwatch-214
    q: Does adding one more label value to a metric sent to CloudWatch over OTLP create a separately billed metric, as a new dimension value does for a classic custom metric?
    a: |-
      No. OTel metrics are billed by GB ingested, with no per-series charge.
      A classic custom metric is billed for each unique dimension combination.
    trap: true
    facts: [metric-price]
  - id: cloudwatch-215
    q: A service must keep every span searchable in CloudWatch while paying to index only a small share of traces. Which feature fits?
    a: |-
      CloudWatch Transaction Search.
      Spans are stored as logs in `aws/spans`, and only the chosen percentage is indexed as X-Ray trace summaries.
    facts: [ts-index]
  - id: cloudwatch-216
    q: Is Transaction Search mandatory for every span sent to the X-Ray OTLP endpoint?
    a: |-
      No. Without it, send the log group and log stream headers so spans are stored in your own log group.
      Without those headers, spans go to `aws/spans` through Transaction Search.
    trap: true
    facts: [ts-own-group, ts-index]
  - id: cloudwatch-217
    q: An application in a private subnet sends OTLP metrics, logs and traces to CloudWatch. Is one CloudWatch interface endpoint enough?
    a: |-
      No. Create `monitoring`, `logs` and `xray` interface endpoints.
      Each signal has its own service endpoint.
    trap: true
    facts: [endpoints]
  - id: cloudwatch-218
    q: A trace pipeline must keep every failed request and only a few successful ones before export to AWS. Where is that decision made?
    a: |-
      With tail sampling in the ADOT collector.
      The decision waits for the spans of the trace, so errors are known. A decision at request start cannot know the result.
    facts: [tail-sampling]
  - id: cloudwatch-219
    q: Many EKS workloads export OpenTelemetry data to CloudWatch, each with its own credentials and no common filtering. Which collector layout fixes this?
    a: |-
      A central collector gateway.
      Applications or node agents send to it; it batches, signs the export and applies filtering and sampling in one place.
    facts: [collector-modes]
---
CloudWatch accepts OpenTelemetry Protocol (OTLP) data directly, so an application instrumented with OpenTelemetry can send metrics, logs and traces without a CloudWatch-specific SDK. OpenTelemetry is vendor neutral: the instrumentation stays and the exporter decides where data goes.

### How it works

1. An OpenTelemetry SDK records signals with a shared resource such as service name and environment.
2. It sends them directly, or through a collector or the CloudWatch agent.
3. Each request is authenticated with SigV4 or a bearer token.
4. Metrics are queried with PromQL, logs with Logs Insights, spans with Transaction Search.

| Collector layout | When it fits |
|---|---|
| Sidecar | simple, per-application isolation; more containers to size |
| Node agent (DaemonSet) | local collection and Kubernetes metadata |
| Gateway | central credentials, batching, filtering and sampling |

| Custom metric path | Fits | Billing shape |
|---|---|---|
| OTLP metrics | new workloads, many labels, PromQL | GB ingested |
| Embedded metric format | Lambda or existing EMF code | logs plus each custom metric |

### Exam cues

- If the question says replace the X-Ray SDK in new code, think OpenTelemetry with ADOT, because the SDK and daemon are in maintenance.
- If the question says keep all errors and sample successes, think tail sampling in the collector, because it decides after the trace is complete.
- If the question says private subnets and OTLP, think three interface endpoints, one per signal, because each signal has its own endpoint service.

### Remember

- Index 1% of spans free by default with Transaction Search.
- X-Ray SDKs and daemon: maintenance mode since February 25, 2026.
- OTLP metrics: up to 150 labels per data point.
- Metrics, logs and traces each need their own interface endpoint.

> **Trap:** Transaction Search is not the only way to take spans over OTLP; a log group named in the request headers also works.
