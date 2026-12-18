---
title: Publishing and querying custom metrics
level: associate
order: 230
facts:
  - id: publish-statistic-sets
    text: "Combining application samples into a statistic set before publishing reduces the number of PutMetricData calls."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html#publishingDataPoints1
  - id: high-resolution-publish
    text: "CloudWatch stores a high-resolution custom metric at 1-second resolution; every PutMetricData call for a custom metric is charged, so calling it more often raises the bill."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html#high-resolution-metrics
  - id: storage-resolution
    text: "The PutMetricData StorageResolution field takes 1 for a high-resolution metric or 60 for standard 1-minute resolution."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html#ACW-Type-MetricDatum-StorageResolution
  - id: metric-period-aggregation
    text: "CloudWatch calculates statistics over the selected period: Minimum and Maximum are the lowest and highest samples, Sum adds the sample values, SampleCount counts the samples, and Average is Sum divided by SampleCount."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html#Statistics-definitions
  - id: custom-metric-search
    text: "The CloudWatch metric math SEARCH function can retrieve statistics for multiple custom metrics even when their dimension combinations differ."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#dimension-combinations
  - id: custom-aggregation
    text: CloudWatch does not automatically aggregate traditional custom metrics across different
      dimension combinations.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#dimension-combinations
cards:
  - id: cloudwatch-197
    q: "An application publishes high-resolution Amazon CloudWatch custom metrics frequently. How can it reduce publishing calls when per-sample delivery is unnecessary?"
    a: "Combine samples into statistic sets before calling PutMetricData. Each publishing call is charged; check whether the resulting data still supports the statistics the application needs."
    facts: [publish-statistic-sets, high-resolution-publish]
  - id: cloudwatch-181
    q: "How does Amazon CloudWatch GetMetricStatistics combine samples when an application requests a longer Period?"
    a: "It calculates statistics for the samples in each period. Minimum and Maximum are the extremes, Sum totals the values, SampleCount counts samples, and Average is Sum divided by SampleCount."
    facts: [metric-period-aggregation]
  - id: cloudwatch-188
    q: "An application publishes traditional Amazon CloudWatch custom metrics with different dimension combinations. Which metric math function can find statistics for several of them?"
    a: "SEARCH. It can retrieve statistics for multiple metrics without implying automatic aggregation of custom metric dimensions."
    facts: [custom-metric-search, custom-aggregation]
revised:
  - date: 2026-12-18
    note: "Expanded period aggregation to explain the five basic metric statistics."
    cards: [cloudwatch-181]
---
How an application publishes custom metrics changes both cost and what CloudWatch can return later. Batching, resolution, period, and dimensions each shape the result.

### How it works

1. Combining samples into a statistic set before calling `PutMetricData` reduces the number of calls.
2. `StorageResolution=1` publishes high-resolution custom metrics. Each publishing call is charged, so frequent calls raise the bill.
3. Select the period over which to calculate statistics. `Minimum` and `Maximum` show the lowest and highest samples. `Sum` adds sample values, `SampleCount` counts samples, and `Average` divides `Sum` by `SampleCount`.
4. CloudWatch does not aggregate traditional custom metrics across different dimension combinations by itself. The metric math `SEARCH` function can retrieve statistics for several of them at once.

### Exam cues

- If the question wants fewer `PutMetricData` calls and per-sample delivery is not needed, think statistic sets.
- If the question needs sub-minute custom metrics, think `StorageResolution=1`, and expect higher publishing cost.
- If the question asks what a longer `Period` does, think more samples grouped into each returned statistic.
- If the question needs statistics across metrics that use different dimensions, think metric math `SEARCH`.

### Remember

- Every `PutMetricData` call has a cost.
- Statistics apply to the selected period; `Average = Sum / SampleCount`.
- Different dimension combinations are separate metrics to CloudWatch.

> **Trap:** CloudWatch does not roll up custom metrics across dimension combinations unless the application publishes the aggregate or a query such as `SEARCH` gathers them.
