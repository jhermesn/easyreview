---
title: "PLACEHOLDER adot/operations-in-depth"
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
    text: Sending spans to the X-Ray OTLP endpoint requires Transaction Search to be enabled.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-OTLP-UsingADOT.html#CloudWatch-OTLP-UsingADOT-Prerequisite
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
cards:
  - id: adot-002
    q: Can an application use ADOT to send traces to X-Ray without a collector?
    a: Yes. Use a supported ADOT SDK and the X-Ray OTLP traces endpoint. Enable Transaction Search and
      configure the documented export permissions, credentials, and HTTP protocol.
    facts:
      - direct-export
      - direct-endpoint
      - direct-transaction
      - direct-role
      - direct-credentials
      - direct-protocol
  - id: adot-006
    q: A supported ADOT SDK sends traces directly to the X-Ray OTLP endpoint, but Transaction Search is
      disabled. What prerequisite is missing?
    a: Enable Transaction Search before sending spans to the X-Ray OTLP endpoint. Collectorless export
      still requires this setting.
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
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
