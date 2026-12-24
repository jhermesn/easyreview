---
title: "Collecting OpenTelemetry and SNS traces"
level: associate
order: 55
facts:
  - id: daemon-format
    text: "The X-Ray daemon listens on UDP port 2000, collects raw segment data and sends it to the X-Ray API."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-daemon.html
  - id: agent-otlp
    text: "The traces_collected part of the CloudWatch agent configuration can hold an xray and an otlp entry, so one agent receives traces from X-Ray SDKs and from OpenTelemetry SDKs."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Agent-Configuration-File-Details.html
  - id: agent-replaces-daemon
    text: "The CloudWatch agent can replace the X-Ray daemon from agent version 1.300025.0; stop the daemon first to avoid a port conflict."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-migration.html
  - id: agent-permission
    text: "Sending trace data to X-Ray requires the xray:PutTraceSegments permission."
    source: https://docs.aws.amazon.com/xray/latest/devguide/security_iam_id-based-policy-examples.html
  - id: sns-active
    text: "Active tracing on an Amazon SNS standard or FIFO topic sends segment data about the topic and its subscriptions to X-Ray, which shows latency; without it, SNS only passes the trace context to subscribers."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-services-sns.html
  - id: sns-xray-policy
    text: "Amazon SNS needs an X-Ray resource-based policy that allows it to send traces; with the CLI you create it yourself."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-services-sns.html
cards:
  - id: xray-060
    q: "An application on Amazon EC2 exports OpenTelemetry spans, and an X-Ray daemon is already running. Can the daemon forward the spans to AWS X-Ray?"
    a: "No. The daemon takes X-Ray segment data on UDP port 2000.\nUse the CloudWatch agent with `otlp` under `traces_collected`."
    trap: true
    facts: [daemon-format, agent-otlp]
  - id: xray-061
    q: "The CloudWatch agent takes over trace collection from the X-Ray daemon on a server. What must be stopped, and which permission does the agent need?"
    a: "Stop the X-Ray daemon, to avoid a port conflict.\nThe agent credentials need `xray:PutTraceSegments`."
    facts: [agent-replaces-daemon, agent-permission]
  - id: xray-062
    q: "A trace map in AWS X-Ray should show how long an Amazon SNS topic takes to deliver to its subscriptions. What must be turned on?"
    a: "Active tracing on the topic. It works for standard and FIFO topics.\nWithout it, SNS only passes the trace context along."
    facts: [sns-active]
  - id: xray-063
    q: "Active tracing was turned on for an Amazon SNS topic with the AWS CLI, but no topic segments appear in AWS X-Ray. What should be checked?"
    a: "The X-Ray resource-based policy that allows Amazon SNS to send traces. With the CLI, you add it yourself."
    facts: [sns-xray-policy]
---
AWS X-Ray receives traces from several collectors, and each accepts its own format. This section covers the CloudWatch agent as a collector of OpenTelemetry traces, and active tracing on Amazon SNS topics.

### How it works

1. Instrument the application with OpenTelemetry and export the spans with OTLP.
2. Add `otlp` under `traces_collected` in the CloudWatch agent configuration, and start the agent again so that it loads the file.
3. Give the agent credentials `xray:PutTraceSegments`.
4. For Amazon SNS, turn on active tracing for the topic and allow Amazon SNS in an X-Ray resource-based policy.

### Exam cues

- If the question says OpenTelemetry spans and an X-Ray daemon, think a different collector, because the daemon takes X-Ray segment data.
- If the question says one agent for metrics, logs and traces, think the CloudWatch agent, because it collects all three.
- If the question says see the latency of an SNS topic, think active tracing, because passing the context creates no topic segment.

### Remember

- X-Ray daemon: segment data on UDP port 2000.
- CloudWatch agent traces: `traces_collected` with `xray` and `otlp`.
- SNS active tracing: standard and FIFO topics.

> **Trap:** Passing a trace header through Amazon SNS keeps one trace ID. It does not record the time the topic itself spends.
