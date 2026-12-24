---
title: Quality and business metrics
level: professional
order: 50
facts:
  - id: emf
    text: Embedded metric format extracts custom metrics from structured logs, while the detailed log events stay queryable in Logs Insights.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Embedded_Metric_Format.html
  - id: cardinality
    text: Each unique dimension combination is a separate custom metric with its own charge, so a dimension such as a request ID multiplies cost.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Embedded_Metric_Format.html
  - id: judge
    text: An Amazon Bedrock model evaluation job with a judge model scores responses and explains each score, and can score responses you supply.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html
  - id: faithfulness
    text: In knowledge base evaluation, the faithfulness metric measures how well responses avoid hallucination with respect to the retrieved text.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-metrics.html
  - id: grounding
    text: A guardrail contextual grounding check gives each response a grounding score and a relevance score and filters those below the thresholds you set.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html
  - id: anomaly
    text: CloudWatch anomaly detection works on custom metrics too, and chosen periods such as deployments can be excluded from model training.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Anomaly_Detection.html
  - id: marks
    text: Dashboard metric widgets can carry vertical annotations that mark a point or a band in time.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/CloudWatch-Dashboard-Body-Structure.html
  - id: composite
    text: A composite alarm sets its state from the states of other alarms, which lets actions fire only at an aggregated level and reduces noise.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarm-combining.html
  - id: average-rate
    text: "The CloudWatch Average statistic is Sum divided by SampleCount. If every attempt publishes 1 for a failure and 0 for a success, the average is the failure rate."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
cards:
  - id: genai-observability-035
    q: A support assistant built on a foundation model has low latency and no errors, yet managers doubt its value. What should CloudWatch also receive?
    a: |-
      **Outcome metrics**, such as solved cases, accepted drafts and transfers to people.
      Technical metrics show that calls work, not that they help.
    facts: [emf]
  - id: genai-observability-036
    q: A team wants quality metrics per prompt version in CloudWatch and also the detail of every request. How can one log line do both?
    a: |-
      Use **embedded metric format**, with few dimensions.
      The metric is extracted, and the request detail stays in the log.
    facts: [emf]
  - id: genai-observability-037
    q: A team sets the user ID as a CloudWatch metric dimension to see quality per user of a model application. What is the problem?
    a: |-
      Each user becomes a separate paid metric.
      Keep the ID in the log and query it there.
    trap: true
    facts: [cardinality, emf]
  - id: genai-observability-038
    q: A company wants a hallucination rate for a retrieval-based assistant without reading every answer. What can it run on a sample?
    a: |-
      An evaluation with a **judge model**, using faithfulness.
      Track the score for each prompt version.
    facts: [judge, faithfulness]
  - id: genai-observability-039
    q: A team wants a per-answer confidence signal at run time that an Amazon Bedrock response is supported by its source text. What gives one?
    a: |-
      A guardrail **contextual grounding check**.
      It scores grounding and relevance. Publish the scores as a distribution.
    facts: [grounding]
  - id: genai-observability-040
    q: Answer quality of a model application fell, and the team wants to see on the dashboard whether a release caused it. What should be added?
    a: |-
      **Vertical annotations** that mark each deployment on the graphs.
    facts: [marks]
  - id: genai-observability-041
    q: A quality alarm on a model application fires at night when only two requests arrive. How can it notify only when traffic is meaningful?
    a: |-
      A **composite alarm** of the quality alarm and a minimum traffic alarm.
      It acts only when both are in ALARM.
    facts: [composite]
  - id: genai-observability-042
    q: Request counts of a model application vary by hour, and a fixed threshold misses bursts. How can CloudWatch detect them without being distorted by releases?
    a: |-
      **Anomaly detection** on the metric, excluding deployment periods from training.
    facts: [anomaly]
  - id: genai-observability-065
    q: "An application checks each model answer and must raise a CloudWatch alarm when more than 5 percent fail. What can it publish so that one metric is enough?"
    a: "Publish **1 for a failure and 0 for a success** on every attempt, and set the alarm on the **Average**.\nPublishing failures only gives a count, not a rate."
    trap: true
    facts: [average-rate]
---
A model application is successful when people get what they needed. Put outcome and quality numbers next to latency and errors.

### How it works

1. Define outcomes: solved cases, accepted drafts, corrections, time saved, transfers to people.
2. Emit them with each request, as metrics with few dimensions and detail in the log.
3. Add signals that need no judge: format failures, no answer, regenerate clicks, low retrieval score, blocked answers.
4. Score a sample with a judge, by prompt version.
5. Mark releases and alarm on falls that have enough traffic.

| Question | Signal |
|---|---|
| Did it help? | Outcome and feedback metrics |
| Is the answer supported? | Grounding score, faithfulness |
| Is the answer sure? | Agreement of repeated runs, retrieval score |
| Is something unusual? | Anomaly band |

### Exam cues

- If the question says healthy system but unhappy users, think business and quality metrics.
- If the question says high detail at low metric cost, think embedded metric format with few dimensions.
- If the question says reduce alarm noise, think a composite alarm.
- If the question says connect a fall to a release, think deployment annotations.

### Remember

- One dimension combination is one custom metric.
- Average of 1 and 0 values is a rate. Publish the zeros too.

> **Trap:** A request ID or user ID as a dimension creates a metric for every value.
