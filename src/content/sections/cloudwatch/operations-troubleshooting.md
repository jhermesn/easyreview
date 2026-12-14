---
title: Amazon CloudWatch operations and troubleshooting
level: associate
order: 210
facts:
  - id: agent-multiple-configs
    text: "A CloudWatch agent can use multiple configuration files together when each has a different file name."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/create-cloudwatch-agent-configuration-file.html#CloudWatch-Agent-multiple-config-files
  - id: agent-config-name-collision
    text: "Appending an agent configuration file with an active file name replaces that file, even when the paths differ."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/create-cloudwatch-agent-configuration-file.html#CloudWatch-Agent-multiple-config-files
  - id: ec2-overall-status
    text: "EC2 StatusCheckFailed indicates whether all instance status checks passed; individual status metrics identify the check."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/viewing_metrics_with_cloudwatch.html#status-check-metrics
  - id: ec2-stop-start-host
    text: "After a system status check failure, stopping and starting an EBS-backed EC2 instance usually moves it to another host."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html#system-status-checks
  - id: ec2-reboot-host
    text: "An EC2 reboot keeps the instance on the same host."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html#instance-reboot
  - id: ec2-terminate-final
    text: "A terminated EC2 instance cannot be recovered."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html#instance-termination
  - id: insights-percentile
    text: "Logs Insights QL can calculate percentiles with pct."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax-Stats.html#CWL_QuerySyntax-stats-functions
  - id: insights-time-bins
    text: "Logs Insights QL can group results into time intervals with bin for visualization."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax-Stats.html#CWL_Insights-Visualizing-TimeSeries
  - id: insights-log-alarm
    text: "A CloudWatch log alarm evaluates scheduled Logs Insights query results and invokes configured actions when its threshold is breached."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarm-log.html
  - id: filter-field-value
    text: "A CloudWatch Logs metric filter can use a numeric field from a matching event as the metric value."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/MonitoringLogData.html#search-filter-concepts
  - id: filter-percentile-nonnegative
    text: "CloudWatch percentile statistics are unavailable for a metric when it has negative values."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/MonitoringLogData.html#MonitoringLogData
  - id: ec2-basic
    text: EC2 basic monitoring is the default and has no charge; status checks have 1-minute periods and
      other metrics have 5-minute periods.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/manage-detailed-monitoring.html
  - id: ec2-detailed-aggregate
    text: "EC2 aggregate statistics across instances include detailed monitoring instances and exclude basic monitoring instances."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/GetSingleMetricAllDimensions.html
  - id: ec2-explicit-math
    text: "CloudWatch metric math can calculate an expression using selected individual EC2 metrics."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html#adding-metrics-expression-console
cards:
  - id: cloudwatch-164
    q: "A CloudWatch agent must collect settings from two configuration files. What naming rule prevents replacement?"
    a: "Give each file a different name. Appending a file with the same name replaces the active file even if its path differs."
    facts: [agent-multiple-configs, agent-config-name-collision]
  - id: cloudwatch-168
    q: "A CloudWatch EC2 alarm reports StatusCheckFailed. How can an operator identify the failed check?"
    a: "Inspect the individual status check metrics. StatusCheckFailed indicates whether all checks passed."
    facts: [ec2-overall-status]
  - id: cloudwatch-169
    q: "An EBS-backed EC2 instance fails a system status check. How does stopping and starting compare with rebooting?"
    a: "Stop and start usually moves it to another host. Reboot keeps it on the same host; termination cannot be reversed."
    facts: [ec2-stop-start-host, ec2-reboot-host, ec2-terminate-final]
  - id: cloudwatch-171
    q: "How can CloudWatch Logs Insights show request latency percentiles over time?"
    a: "Use stats with pct and bin to calculate percentiles in time intervals, then visualize the results."
    facts: [insights-percentile, insights-time-bins]
  - id: cloudwatch-172
    q: "How can a CloudWatch alarm act on a Logs Insights query without a metric filter?"
    a: "Create a log alarm. It evaluates a scheduled query and runs configured actions when its threshold is breached."
    facts: [insights-log-alarm]
  - id: cloudwatch-170
    q: "A CloudWatch Logs metric filter extracts latency values for percentile analysis. What value constraint applies?"
    a: "Use nonnegative values. A metric with negative values cannot provide percentile statistics."
    facts: [filter-field-value, filter-percentile-nonnegative]
  - id: cloudwatch-166
    q: "A team needs a CloudWatch sum of individual EC2 metrics from instances using basic monitoring. What can it use?"
    a: "Use metric math on the selected individual metrics. EC2 automatic aggregate statistics exclude basic monitoring instances."
    facts: [ec2-detailed-aggregate, ec2-explicit-math, ec2-basic]
---
CloudWatch operational troubleshooting connects collection settings and metric behavior to the evidence needed for diagnosis and recovery.

### How it works

1. Give combined CloudWatch agent configuration files different names. Appending a file with an active name replaces it even when the path differs.
2. Inspect individual EC2 status metrics when StatusCheckFailed indicates a failure. For an EBS-backed instance with a system check failure, stop and start usually moves it to another host; reboot keeps the same host.
3. Use metric math to combine selected individual EC2 metrics. Automatic EC2 aggregate statistics exclude instances using basic monitoring.
4. Extract numeric log fields with metric filters when needed. Percentile statistics require nonnegative metric values. In Logs Insights QL, use pct for percentiles and bin for time intervals to visualize results.
5. Use a CloudWatch log alarm to evaluate scheduled Logs Insights query results and invoke configured actions when its threshold is breached.

### Exam cues

- If the question says an appended agent configuration replaced another file, think distinct file names, because matching names collide even across different paths.
- If the question says StatusCheckFailed does not identify the failed check, think individual status metrics, because the overall metric reports whether all checks passed.
- If the question says an EBS-backed instance has a system check failure, think stop and start, because it usually moves the instance to another host.
- If the question says combine EC2 metrics from basic monitoring, think metric math on selected individual metrics, because automatic aggregate statistics exclude those instances.
- If the question says percentile statistics are unavailable for a metric extracted from logs, think negative values, because metrics with negative values cannot provide percentile statistics.
- If the question says plot log latency percentiles over time, think pct with bin, because they calculate percentiles and group results into time intervals.
- If the question says run actions on scheduled log-query thresholds, think a log alarm, because it evaluates the query results and invokes configured actions.

### Remember

- Basic EC2 monitoring is free by default: status checks use 1-minute periods and other metrics use 5-minute periods.
- Agent configuration file names must differ when combining files.
- Reboot stays on the same host. A terminated instance cannot be recovered.
- A metric filter can extract a numeric field as the metric value; negative values prevent percentile statistics.

> **Trap:** Different configuration file paths do not prevent replacement when the file names match.
