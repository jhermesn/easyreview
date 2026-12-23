---
title: Bedrock metrics and alarms
level: associate
order: 20
facts:
  - id: namespace
    text: The bedrock-runtime endpoint publishes metrics such as Invocations, InvocationLatency, error, throttle and token counts in the AWS/Bedrock namespace, with the ModelId dimension and also without it.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html
  - id: throttles
    text: Throttled requests count in InvocationThrottles and not in Invocations or in the client and server error metrics, and the number seen depends on SDK retry settings.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html
  - id: nodim
    text: A request that fails before the model is determined is published without ModelId, so filtering by ModelId can undercount errors.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html
  - id: latency
    text: InvocationLatency runs to the last token, and TimeToFirstToken is published only for ConverseStream and InvokeModelWithResponseStream.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html
  - id: otps
    text: Output tokens per second is OutputTokenCount / (InvocationLatency - TimeToFirstToken) * 1000, a metric math expression that separates slower generation from longer answers and can drive an alarm.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-otps.html
  - id: tpm
    text: EstimatedTPMQuotaUsage approximates tokens-per-minute use but not the upfront reservation that drives throttling, so it should not be the only quota signal.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html
  - id: cache
    text: CacheReadInputTokenCount and CacheWriteInputTokenCount show prompt cache use; cache reads do not count toward the tokens-per-minute quota and cache writes do.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html
  - id: guardrails
    text: Guardrail metrics are in the AWS/Bedrock/Guardrails namespace, where InvocationsIntervened can be broken down by policy type.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-guardrails-cw-metrics.html
  - id: profile
    text: Application inference profiles are created to track model usage and costs, and invocation requests made with one collect usage metrics for that profile.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html
  - id: anomaly
    text: CloudWatch anomaly detection builds a band of expected values from a metric's history, with hourly, daily and weekly patterns, and can alarm above or below the band.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Anomaly_Detection.html
cards:
  - id: genai-observability-011
    q: An Amazon Bedrock error rate alarm divides InvocationClientErrors plus InvocationServerErrors by Invocations. Users are being throttled, yet the alarm stays quiet. Why?
    a: |-
      Throttles are not in any of those three metrics.
      Watch **InvocationThrottles** and add it to the failure rate.
    trap: true
    facts: [throttles]
  - id: genai-observability-012
    q: InvocationLatency of an Amazon Bedrock model rose after a prompt change made answers longer. How can a team tell whether the model also became slower?
    a: |-
      Compute **output tokens per second** with metric math.
      Stable throughput means the extra time comes from more tokens.
    facts: [otps]
  - id: genai-observability-013
    q: A team looks for the TimeToFirstToken metric for calls it makes with the Amazon Bedrock Converse API and finds no data. Why?
    a: |-
      It is published only for the **streaming** operations.
      Use ConverseStream or InvokeModelWithResponseStream.
    trap: true
    facts: [latency]
  - id: genai-observability-014
    q: CloudWatch graphs filtered by ModelId show fewer Amazon Bedrock errors than the application logged. What should the team query too?
    a: |-
      The metrics **without a dimension**.
      A request that fails before the model is known has no ModelId.
    facts: [nodim]
  - id: genai-observability-015
    q: Three applications call one foundation model on Amazon Bedrock, and each needs its own token metrics. What separates them?
    a: |-
      One **application inference profile** per application.
      Each calls through its own profile, so usage is collected per profile.
    facts: [profile]
  - id: genai-observability-016
    q: A team wants to know how often Amazon Bedrock Guardrails block content, split by kind of policy. Where is this metric?
    a: |-
      **InvocationsIntervened** in `AWS/Bedrock/Guardrails`.
      It has a policy type dimension. It is not in `AWS/Bedrock`.
    facts: [guardrails]
  - id: genai-observability-017
    q: Token use of an Amazon Bedrock application follows a daily pattern, and a fixed limit misses bursts at night. Which alarm type fits?
    a: |-
      A CloudWatch **anomaly detection** alarm on the token metric.
      The expected band follows daily and weekly patterns.
    facts: [anomaly]
  - id: genai-observability-018
    q: EstimatedTPMQuotaUsage for an Amazon Bedrock model is well below the quota, but requests are throttled. Is that contradictory?
    a: |-
      No. The metric is an estimate.
      Throttling uses the upfront reservation of input tokens plus `max_tokens`.
    trap: true
    facts: [tpm]
---
Amazon Bedrock publishes runtime metrics without any setup in your code. They answer how many calls, how slow, how many failed and how many tokens.

### How it works

1. Each call adds data to metrics in `AWS/Bedrock`.
2. Metric math derives rates and throughput.
3. Alarms watch a threshold or an anomaly band.
4. The invocation log explains the calls behind a spike.

| Signal | Alarm idea |
|---|---|
| `InvocationThrottles` | Above zero for several minutes |
| `InvocationServerErrors` | Sustained errors |
| `InvocationLatency` p95 or `TimeToFirstToken` | Slow answers |
| Output tokens per second | Below the usual rate |
| Token counts | Outside the anomaly band |

More input tokens at the same number of requests points to a longer history or more retrieved passages. More output tokens points to a prompt or model change.

### Exam cues

- If the question says throttling is invisible in the error rate, think `InvocationThrottles`, because throttled calls are counted apart.
- If the question says latency alarms fire for long answers, think time to first token or output tokens per second.
- If the question says metrics for each application on one model, think application inference profiles.
- If the question says how often content was blocked, think guardrail metrics.

### Remember

- `TimeToFirstToken` is for streaming calls only.
- Cache reads do not count toward the token quota; cache writes do.
- Query without `ModelId` to include every failed request.

> **Trap:** `Invocations` is not all requests. Throttled and early rejected requests are not in it.
