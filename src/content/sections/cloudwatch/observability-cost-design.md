---
title: Designing observability for cost
level: professional
order: 280
facts:
  - id: find-usage
    text: In Cost Explorer or the Cost and Usage Report, CloudWatch usage types separate costs, for example DataProcessing-Bytes for Standard log ingestion and MetricMonitorUsage for custom, detailed and EMF metrics.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_billing.html
  - id: verbose
    text: AWS advises logging only events with business value in an efficient syntax, filtering with the CloudWatch agent and setting retention, to lower Logs costs.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_billing.html
  - id: essentials
    text: The Essentials log class (formerly Infrequent Access) has a lower ingestion price than Standard, with the same storage and Logs Insights charges, and lacks metric filters and embedded metric format.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatch_Logs_Log_Classes.html
  - id: transform
    text: Log transformation is included in Standard class ingestion, keeps both original and transformed logs, and bills storage on the size after transformation, which can exceed the original.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatch-Logs-Transformation.html
  - id: vended-direct
    text: Some services can send vended logs directly to S3 or Firehose, which suits long-term storage; delivery charges still apply.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AWS-logs-and-resource-policy.html
  - id: parquet
    text: VPC Flow Logs can be delivered to S3 in Apache Parquet format.
    source: https://aws.amazon.com/cloudwatch/pricing/
  - id: athena
    text: Athena analyzes data directly in Amazon S3 with standard SQL.
    source: https://docs.aws.amazon.com/athena/latest/ug/what-is.html
  - id: emf-cardinality
    text: EMF is charged for log ingestion and storage and for the custom metrics it creates; a high-cardinality dimension such as a request ID creates a metric for each combination.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Embedded_Metric_Format.html
  - id: polling
    text: Frequent GetMetricData polling by third-party tools can raise costs significantly; AWS suggests pulling less or using metric streams.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_billing.html
  - id: stream-cost
    text: Metric streams are charged by metric update, so streaming only the metrics that have business value reduces cost.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_billing.html
  - id: trace-sampling
    text: X-Ray sampling rules control how much trace data is recorded and can be changed without redeploying code when managed in X-Ray.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html
  - id: dashboard-refresh
    text: Each refresh of a dashboard Logs Insights widget starts a new query.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html
cards:
  - id: cloudwatch-238
    q: The CloudWatch bill rose and the team does not know whether logs or metrics caused it. What should it inspect first?
    a: |-
      Cost by usage type in Cost Explorer or the Cost and Usage Report.
      For example `DataProcessing-Bytes` is log ingestion and `MetricMonitorUsage` is custom and EMF metrics.
    facts: [find-usage]
  - id: cloudwatch-239
    q: A team adds a CloudWatch Logs transformer that reshapes JSON, expecting a smaller ingestion bill. Will it shrink?
    a: |-
      No. Transformation does not remove what was ingested.
      Both versions are kept, and storage is billed on the transformed size, which can be larger. Filter at the source.
    trap: true
    facts: [transform, verbose]
  - id: cloudwatch-240
    q: An application emits custom metrics through embedded metric format into CloudWatch. Can its log group move to the Essentials class to cut ingestion cost?
    a: |-
      No. Essentials does not support embedded metric format or metric filters.
      Keep the group in Standard and reduce volume instead.
    trap: true
    facts: [essentials]
  - id: cloudwatch-241
    q: An application publishes a CloudWatch EMF metric with the request ID as a dimension and costs explode. What should change?
    a: |-
      Remove the request ID from the dimensions and keep it as a log field.
      Each dimension combination becomes its own billed custom metric.
    facts: [emf-cardinality]
  - id: cloudwatch-242
    q: VPC Flow Logs are kept for years and queried occasionally with SQL. Must they go through CloudWatch Logs first?
    a: |-
      No. Deliver them directly to S3, in Parquet, and query them there with Athena.
      Vended delivery charges still apply.
    facts: [vended-direct, parquet, athena]
  - id: cloudwatch-243
    q: A third-party monitoring tool polls CloudWatch constantly and GetMetricData charges are high. What can reduce the cost?
    a: |-
      Pull less often, or push the needed metrics with a metric stream.
      Stream only useful metrics, because streams are billed per metric update.
    facts: [polling, stream-cost]
  - id: cloudwatch-244
    q: A team wants to reduce AWS X-Ray trace volume during a traffic peak without redeploying services. What should it change?
    a: |-
      The sampling rules managed in X-Ray.
      They control how much is recorded and apply without a code change.
    facts: [trace-sampling]
  - id: cloudwatch-245
    q: A CloudWatch dashboard with Logs Insights widgets is left open with a short refresh interval. Why can this cost more than expected?
    a: |-
      Every refresh runs the query again and scans data.
      Lengthen the refresh interval or narrow the time range.
    facts: [dashboard-refresh]
---
Observability costs grow with the volume of logs, the number of metric series and how often data is read. Designing for cost means cutting at the source what nobody will use, and storing the rest where it is cheap for its access pattern.

### How it works

1. Find the biggest lines by usage type, then the log groups or metrics behind them.
2. Reduce what is produced: log levels per environment, agent and log router filters, sampled success events.
3. Choose where it lands: Standard or Essentials class, or S3 directly for vended logs.
4. Bound what is kept with retention on every log group, and move long history to S3 with lifecycle rules.
5. Control how data is read: query ranges, dashboard refresh and metric polling.

| Cost driver | Lever |
|---|---|
| Log ingestion | filter at source, Essentials where its features suffice |
| Custom metrics | fewer dimension combinations, no IDs as dimensions |
| Insights queries | narrower time range and log groups |
| API polling | pull less, or metric streams |
| Traces | sampling rules |

### Exam cues

- If the question says debug logs inflate the bill, think log level and filters at the source, because they cut what is ingested.
- If the question says metric count exploded, think high-cardinality dimensions, because each combination of values is billed as a metric.
- If the question says vended logs for archive analysis, think direct delivery to S3, because some services can skip CloudWatch Logs.

### Remember

- Essentials: cheaper ingestion only; storage and query charges match Standard.
- EMF bills the log and the custom metric.
- Transformation does not cut ingestion.

> **Trap:** A transformer makes logs easier to query. It is not a volume filter.
