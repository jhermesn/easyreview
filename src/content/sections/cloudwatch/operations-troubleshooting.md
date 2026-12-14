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
  - id: cpu-credit-balance
    text: "Burstable EC2 instances publish CPUCreditUsage and CPUCreditBalance; the balance drains when the instance bursts and spends credits faster than it earns them."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances-monitoring-cpu-credits.html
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
  - id: cloudwatch-170
    q: "A CloudWatch Logs metric filter extracts latency values for percentile analysis. What value constraint applies?"
    a: "Use nonnegative values. A metric with negative values cannot provide percentile statistics."
    facts: [filter-field-value, filter-percentile-nonnegative]
  - id: cloudwatch-166
    q: "A team needs a CloudWatch sum of individual EC2 metrics from instances using basic monitoring. What can it use?"
    a: "Use metric math on the selected individual metrics. EC2 automatic aggregate statistics exclude basic monitoring instances."
    facts: [ec2-detailed-aggregate, ec2-explicit-math, ec2-basic]
  - id: cloudwatch-174
    q: "A burstable Amazon EC2 instance slows down every afternoon after a busy morning. Which CloudWatch metric shows whether it ran out of CPU credits?"
    a: "CPUCreditBalance. It drains when the instance spends credits faster than it earns them."
    facts: [cpu-credit-balance]
---
CloudWatch operational troubleshooting connects collection settings and metric behavior to the evidence needed for diagnosis and recovery.

### How it works

1. Give combined CloudWatch agent configuration files different names. Appending a file with an active name replaces it even when the path differs.
2. Inspect individual EC2 status metrics when StatusCheckFailed indicates a failure. For an EBS-backed instance with a system check failure, stop and start usually moves it to another host; reboot keeps the same host.
3. Use metric math to combine selected individual EC2 metrics. Automatic EC2 aggregate statistics exclude instances using basic monitoring.
4. Extract numeric log fields with metric filters when needed. Percentile statistics require nonnegative metric values.

### Exam cues

- If the question says an appended agent configuration replaced another file, think distinct file names, because matching names collide even across different paths.
- If the question says StatusCheckFailed does not identify the failed check, think individual status metrics, because the overall metric reports whether all checks passed.
- If the question says an EBS-backed instance has a system check failure, think stop and start, because it usually moves the instance to another host.
- If the question says combine EC2 metrics from basic monitoring, think metric math on selected individual metrics, because automatic aggregate statistics exclude those instances.
- If the question says percentile statistics are unavailable for a metric extracted from logs, think negative values, because metrics with negative values cannot provide percentile statistics.
- If the question says a burstable instance slows after busy periods, think CPUCreditBalance, because it shows whether CPU credits ran out.

### Remember

- Basic EC2 monitoring is free by default: status checks use 1-minute periods and other metrics use 5-minute periods.
- Agent configuration file names must differ when combining files.
- Reboot stays on the same host. A terminated instance cannot be recovered.
- A metric filter can extract a numeric field as the metric value; negative values prevent percentile statistics.

> **Trap:** Different configuration file paths do not prevent replacement when the file names match.
