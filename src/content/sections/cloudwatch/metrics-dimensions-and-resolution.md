---
title: Metrics, dimensions, and resolution
level: associate
order: 10
facts:
  - id: error-ratio-math
    text: CloudWatch metric math can divide an error count by an invocation count to calculate an error rate.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricData.html
  - id: math-expression-alarm
    text: A CloudWatch alarm can evaluate a metric math expression against a threshold over configured evaluation periods.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Create-alarm-on-metric-math-expression.html
  - id: metric-identity
    text: "A traditional CloudWatch metric is a time series identified by its namespace, name, and dimension combination; its data points record measured values over time and each has a timestamp."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Metric
  - id: namespace
    text: A namespace separates related metrics from metrics in other namespaces; AWS service namespaces
      commonly start with AWS/.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Namespace
  - id: dimension
    text: "A dimension is a name/value pair identifying a variation of a traditional CloudWatch metric; applications choose the dimension pairs when publishing custom measurements."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Dimension
  - id: dimension-limit
    text: A traditional CloudWatch metric supports up to 30 dimensions.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Dimension
  - id: custom-aggregation
    text: CloudWatch does not automatically aggregate traditional custom metrics across different
      dimension combinations.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#dimension-combinations
  - id: metric-region
    text: Traditional CloudWatch metrics belong to the Region where they are created.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Metric
  - id: resolution
    text: "Traditional custom metrics can be published at standard resolution (60 seconds) or high resolution (1 second); AWS service metrics use standard resolution by default."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Resolution_definition
  - id: high-resolution-publish
    text: "CloudWatch stores a high-resolution custom metric at 1-second resolution; every PutMetricData call for a custom metric is charged, so calling it more often raises the bill."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html#high-resolution-metrics
  - id: storage-resolution
    text: "The PutMetricData StorageResolution field takes 1 for a high-resolution metric or 60 for standard 1-minute resolution."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html#ACW-Type-MetricDatum-StorageResolution
  - id: high-resolution-alarms
    text: High-resolution alarms support periods of 10, 20, or 30 seconds and cost more than standard
      alarms.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarm-evaluation.html#high-resolution-alarms
  - id: retention-subminute
    text: Metric data with periods shorter than 60 seconds is available for 3 hours.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Metric
  - id: retention-minute
    text: Metric data at a 1-minute period is available for 15 days.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Metric
  - id: retention-five-minute
    text: Metric data at a 5-minute period is available for 63 days.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Metric
  - id: retention-hour
    text: Metric data at a 1-hour period is available for 455 days, or 15 months.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Metric
  - id: retention-rollup
    text: CloudWatch aggregates older metric data into coarser periods before its eventual expiration.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Metric
  - id: ec2-basic
    text: EC2 basic monitoring is the default and has no charge; status checks have 1-minute periods and
      other metrics have 5-minute periods.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/manage-detailed-monitoring.html
  - id: ec2-detailed
    text: EC2 detailed monitoring provides 1-minute metrics with additional per-metric charges.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/manage-detailed-monitoring.html
  - id: percentile
    text: The p95 statistic is the value below which 95 percent of samples fall; percentiles describe a
      distribution rather than its average.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html#Statistics-definitions
  - id: latency-percentile
    text: "A high latency percentile exposes slow requests that an average can hide; CloudWatch alarms can use percentile statistics for metrics that support them."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Percentiles
  - id: otel-distinction
    text: CloudWatch OpenTelemetry metrics use labels rather than traditional dimensions and follow
      different resolution and retention behavior.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Dimension
  - id: quota-percent-alarm
    text: "For services that publish usage metrics to Service Quotas, the metric math expression m1/SERVICE_QUOTA(m1)*100 shows usage as a percentage of the quota, and a CloudWatch alarm on it can notify before the quota is reached."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Quotas-Visualize-Alarms.html#CloudWatch-Quotas-Visualize-Alarms
  - id: ec2-network-bytes
    text: "EC2 NetworkIn and NetworkOut count received and sent bytes across all instance network interfaces."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/viewing_metrics_with_cloudwatch.html#ec2-cloudwatch-metrics
  - id: ec2-instance-store-bytes
    text: "EC2 DiskReadBytes and DiskWriteBytes count bytes read from and written to instance store volumes."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/viewing_metrics_with_cloudwatch.html#ec2-cloudwatch-metrics
  - id: cli-put-metric-data
    text: "The AWS CLI put-metric-data command publishes custom CloudWatch metric data."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html#publishingDataPoints
  - id: ec2-monitor-command
    text: "The AWS CLI ec2 monitor-instances command enables detailed monitoring for the instance IDs supplied with --instance-ids."
    source: https://docs.aws.amazon.com/cli/latest/reference/ec2/monitor-instances.html
  - id: ec2-launch-monitoring
    text: "The AWS CLI ec2 run-instances --monitoring parameter sets detailed monitoring when launching an instance."
    source: https://docs.aws.amazon.com/cli/latest/reference/ec2/run-instances.html
  - id: ec2-instance-selection
    text: "Amazon EC2 publishes CPUUtilization in the AWS/EC2 namespace; the InstanceId dimension selects measurements from one instance."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/viewing_metrics_with_cloudwatch.html#ec2-cloudwatch-metrics
  - id: aws-dimension-aggregation
    text: "CloudWatch can aggregate across dimensions for metrics from some AWS services, including Amazon EC2; traditional custom metrics do not receive this automatic aggregation."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Dimension
  - id: high-resolution-query-periods
    text: "GetMetricStatistics accepts periods of 1, 5, 10, 20, 30, or 60 seconds and multiples of 60 seconds for recent high-resolution data."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricStatistics.html#ACW-GetMetricStatistics-request-Period
  - id: ec2-dimension-groups
    text: "EC2 CloudWatch dimensions can select an instance with InstanceId, an AMI with ImageId, an instance type with InstanceType, or an Auto Scaling group with AutoScalingGroupName; ImageId requires detailed monitoring and group selection requires membership in that group."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/viewing_metrics_with_cloudwatch.html#ec2-cloudwatch-dimensions
cards:
  - id: cloudwatch-178
    q: How can an application alert on the fraction of unsuccessful operations using Amazon CloudWatch?
    a: Publish failure and total operation counts, divide failures by total using metric math, and alarm on the expression with the required threshold and evaluation period.
    facts: [error-ratio-math, math-expression-alarm, cli-put-metric-data]
  - id: cloudwatch-001
    q: What identifies a traditional CloudWatch metric, and what does a new dimension value do?
    a: Namespace, metric name, and dimensions identify it. A new dimension combination creates a
      separate metric. The limit is 30 dimensions, and custom metrics are not automatically
      aggregated across combinations.
    facts:
      - metric-identity
      - dimension
      - dimension-limit
      - custom-aggregation
  - id: cloudwatch-002
    q: Which resolutions can traditional CloudWatch custom metrics use, and which sub-minute alarm
      periods are supported?
    a: Standard resolution is 60 seconds; high resolution is 1 second with StorageResolution=1.
      High-resolution alarms support 10, 20, or 30 seconds at a higher charge.
    facts:
      - resolution
      - high-resolution-publish
      - storage-resolution
      - high-resolution-alarms
  - id: cloudwatch-003
    q: Which AWS Region owns a traditional custom Amazon CloudWatch metric published in us-east-1?
    a: us-east-1. Traditional CloudWatch metrics belong to the Region where they are created.
    facts:
      - metric-region
  - id: cloudwatch-004
    q: An EC2 fleet uses basic monitoring, but its CloudWatch CPU alarm needs fresh data each minute.
      What should change?
    a: Enable detailed monitoring. Basic CPU metrics use 5-minute periods; detailed monitoring provides
      1-minute metrics for an additional charge. Status checks already use 1-minute periods with
      basic monitoring.
    facts:
      - ec2-basic
      - ec2-detailed
  - id: cloudwatch-046
    q: An application has an acceptable average latency in CloudWatch, but some users report slow
      requests. Which statistic should operators examine?
    a: A high percentile such as p95. It shows the slower end of the latency distribution that an
      average can hide.
    facts:
      - percentile
      - latency-percentile
  - id: cloudwatch-110
    q: "A team wants an SNS alert when an AWS service usage metric passes 80 percent of its service quota. How can CloudWatch do this?"
    a: "Graph the usage metric, add the metric math expression m1/SERVICE_QUOTA(m1)*100, and create an alarm on it with a threshold of 80 that notifies the SNS topic."
    facts:
      - quota-percent-alarm
  - id: cloudwatch-165
    q: "Which EC2 CloudWatch metrics measure network bytes and instance store disk bytes?"
    a: "NetworkIn and NetworkOut measure network bytes across interfaces. DiskReadBytes and DiskWriteBytes measure instance store I/O."
    facts: [ec2-network-bytes, ec2-instance-store-bytes]
  - id: cloudwatch-175
    q: "How can the AWS CLI enable detailed monitoring for an existing EC2 instance?"
    a: "Run aws ec2 monitor-instances with --instance-ids and the target instance ID."
    facts: [ec2-monitor-command]
  - id: cloudwatch-176
    q: "How can the AWS CLI configure detailed monitoring at EC2 instance launch?"
    a: "Set the --monitoring parameter on ec2 run-instances."
    facts: [ec2-launch-monitoring]
  - id: cloudwatch-180
    q: "An application publishes a custom Amazon CloudWatch metric for each deployment environment. Where should it put the environment name?"
    a: "In a dimension name/value pair supplied with each measurement. Different dimension combinations identify separate metrics."
    facts: [dimension, metric-identity]
  - id: cloudwatch-182
    q: "An application investigation needs CPU utilization for one Amazon EC2 instance in CloudWatch. Which namespace, metric, and dimension identify it?"
    a: "AWS/EC2, CPUUtilization, and InstanceId set to the instance ID."
    facts: [ec2-instance-selection]
  - id: cloudwatch-183
    q: "Can Amazon CloudWatch automatically aggregate every service metric and custom metric across omitted dimensions?"
    a: "No. Some AWS service metrics support aggregation across dimensions, including EC2 metrics. Traditional custom metrics require an explicit aggregation approach."
    facts: [aws-dimension-aggregation, custom-aggregation]
  - id: cloudwatch-185
    q: "What does a data point in a traditional Amazon CloudWatch metric represent?"
    a: "A measured value at a timestamp. The metric identity specifies the namespace, name, and dimension combination."
    facts: [metric-identity]
  - id: cloudwatch-186
    q: "Does an AWS service metric in Amazon CloudWatch always have high resolution because AWS publishes it?"
    a: "No. Standard resolution is the default for AWS service metrics. Applications choose standard or high resolution for traditional custom metrics."
    facts: [resolution]
  - id: cloudwatch-189
    q: "An application has an average latency alarm in Amazon CloudWatch but needs an alert for slow requests. Which additional statistic should it consider?"
    a: "A high latency percentile supported by the metric. A percentile alarm can detect slow requests that an average hides."
    facts: [latency-percentile]
revised:
  - date: 2026-12-17
    note: "Added metric publishing cost tradeoffs, timestamp and dimension selection, query periods, and aggregation guidance."
    cards: []
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [cloudwatch-003]
---
CloudWatch metrics store measurements over time, such as CPU use or request latency, the delay a request experiences. For traditional metrics, the namespace is the container, the metric name is the measurement, and dimensions are name and value pairs identifying what was measured.

### How it works

1. Publish each measured value with its timestamp under a namespace, metric name, and dimension combination. Choose dimensions that describe the application, such as its deployment environment. Changing a dimension creates a separate metric in that Region.
2. Choose standard or high resolution for a custom metric. With PutMetricData, set `StorageResolution=1` for high resolution. AWS service metrics use standard resolution by default. More frequent publishing calls can increase charges; combining samples into statistic sets reduces calls.
3. Select a period, the time interval over which CloudWatch calculates a statistic. Use an average for the mean or a percentile to examine the distribution. The p95 value has 95 percent of samples below it.
4. Graph or alarm on the statistic. GetMetricStatistics groups measurements by timestamp within the requested period. CloudWatch combines older measurements into coarser periods before they expire.
5. Select an individual EC2 CPU metric with `AWS/EC2`, `CPUUtilization`, and `InstanceId`. Other dimensions select an AMI (`ImageId`), instance type (`InstanceType`), or Auto Scaling group (`AutoScalingGroupName`). ImageId requires detailed monitoring; group selection requires membership in that group.
6. Distinguish time-period statistics from aggregation across dimensions. Some AWS service metrics support automatic aggregation across dimensions. Custom metrics need an explicit approach; metric math `SEARCH` can retrieve statistics for several dimension combinations.

### Exam cues

- If the question says alert on a failure fraction, think a metric math alarm on failures divided by total operations, because the expression combines both counts over the chosen period.
- If the question says enable detailed EC2 monitoring after launch, think `aws ec2 monitor-instances --instance-ids`, because it selects existing instances.
- If the question says enable detailed EC2 monitoring at launch, think the `run-instances --monitoring` parameter, because it sets monitoring for the new instance.
- If the question says compare EC2 network and instance store traffic, think NetworkIn and NetworkOut for network bytes and DiskReadBytes and DiskWriteBytes for instance store bytes.
- If the question says publish custom metric data from the AWS CLI, think `put-metric-data`, because it sends measurements to CloudWatch.
- If the question says EC2 CPU data must arrive each minute, think detailed monitoring, because basic CPU monitoring uses 5-minute periods.
- If the question says a healthy average hides slow requests, think a high latency percentile, because it exposes the slower part of the distribution.
- If the question says alert before a service quota is reached, think a CloudWatch alarm on usage divided by SERVICE_QUOTA, because metric math turns usage into a percentage of the quota.

### Remember

- Recent high-resolution data supports GetMetricStatistics periods of 1, 5, 10, 20, 30, or 60 seconds and multiples of 60 seconds.
- A high latency percentile can be used for an alarm when the metric supports percentile statistics.

| Traditional metric data period | Retention |
| --- | --- |
| Below 60 seconds | 3 hours |
| 1 minute | 15 days |
| 5 minutes | 63 days |
| 1 hour | 455 days, or 15 months |

- Standard resolution: 60 seconds. High resolution: 1 second. Maximum dimensions: 30.
- High-resolution alarm periods include 10, 20, and 30 seconds.
- Basic EC2 status checks already use 1-minute periods. Detailed monitoring adds charges for other 1-minute metrics.

> **Trap:** A shorter alarm period cannot make basic EC2 CPU metrics arrive more often. Change the monitoring configuration.

> **Trap:** These namespace, dimension, and retention rules describe traditional CloudWatch metrics. OpenTelemetry metrics use labels and have different storage behavior.
