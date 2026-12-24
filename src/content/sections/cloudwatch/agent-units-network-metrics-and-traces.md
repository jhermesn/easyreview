---
title: CloudWatch agent units, network metrics and traces
level: associate
order: 32
facts:
  - id: mem-units
    text: On Linux the CloudWatch agent metric mem_used_percent is a percentage, while mem_active reports bytes.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/metrics-collected-by-CloudWatch-agent.html
  - id: disk-units
    text: On Linux the CloudWatch agent metric disk_used_percent is the share of total disk space in use, while disk_used reports bytes.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/metrics-collected-by-CloudWatch-agent.html
  - id: ethtool-plugin
    text: On Linux the CloudWatch agent ethtool plugin collects network performance metrics from the Elastic Network Adapter (ENA) driver, such as conntrack_allowance_exceeded and bw_in_allowance_exceeded.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Agent-network-performance.html
  - id: conntrack-available
    text: conntrack_allowance_available shows how many more tracked connections an EC2 instance can open before it reaches the allowance of its instance type; on Linux it needs ENA driver 2.8.1 or later.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Agent-network-performance.html
  - id: ethtool-windows
    text: On Windows Server the network performance metrics come through Performance Counters, so the CloudWatch agent needs no ethtool plugin there.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Agent-network-performance.html
  - id: shared-config
    text: The Run Command document AmazonCloudWatch-ManageAgent configures the CloudWatch agent on chosen managed nodes from a shared configuration in Parameter Store.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/installing-cloudwatch-agent-ssm.html
  - id: agent-publish
    text: CloudWatchAgentServerPolicy holds the permissions to run the CloudWatch agent on a server, such as writing metrics and logs. Its current version also allows X-Ray trace segments.
    source: https://docs.aws.amazon.com/aws-managed-policy/latest/reference/CloudWatchAgentServerPolicy.html
  - id: emf-libraries
    text: AWS provides open source client libraries for Node.js, Python, Java and C# that create logs in embedded metric format.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Embedded_Metric_Format_Libraries.html
cards:
  - id: cloudwatch-288
    q: An alarm must fire when a Linux server uses more than 80 percent of its memory. Which CloudWatch agent metric fits, `mem_active` or `mem_used_percent`?
    a: "`mem_used_percent`.\n`mem_active` is measured in bytes, so the same threshold would mean something different on each instance size."
    trap: true
    facts: [mem-units]
  - id: cloudwatch-253
    q: An alarm must fire when a Linux file system is 90 percent full, whatever its size. Which CloudWatch agent metric fits?
    a: "`disk_used_percent`.\n`disk_used` reports bytes."
    facts: [disk-units]
  - id: cloudwatch-254
    q: New connections to a busy Linux EC2 instance fail although CPU is low, and the team suspects the connection tracking limit. How can CloudWatch show it?
    a: "Configure the CloudWatch agent `ethtool` plugin to collect `conntrack_allowance_exceeded` and `conntrack_allowance_available`.\nThey come from the ENA driver."
    facts: [ethtool-plugin, conntrack-available]
  - id: cloudwatch-257
    q: A CloudWatch agent configuration is stored in Parameter Store. How can an administrator apply it to hundreds of managed EC2 instances without signing in to each one?
    a: "Run the `AmazonCloudWatch-ManageAgent` document with Systems Manager Run Command on those instances.\nIt takes the name of the parameter that holds the configuration."
    facts: [shared-config]
  - id: cloudwatch-258
    q: "What does an EC2 instance role need so that the CloudWatch agent can publish metrics and logs?"
    a: "The managed policy `CloudWatchAgentServerPolicy`."
    trap: true
    facts: [agent-publish]
---
The CloudWatch agent publishes many metrics whose names look alike but whose units differ. It can also read network limits from the network driver and forward traces, so a server needs one agent for metrics, logs and traces.

### How it works

1. Pick metrics by unit. A name that ends in `_percent` is a percentage and fits one threshold for all servers. `mem_active` and `disk_used` are bytes.
2. For network limits on Linux, add the `ethtool` plugin. It reads the counters of the ENA driver, such as traffic above the bandwidth or connection tracking allowance. Windows exposes the same data as Performance Counters.
4. Keep one configuration in Parameter Store and apply it to many managed nodes with Systems Manager Run Command.
5. For Lambda, no agent is involved. Add the Lambda Insights layer and its execution role policy for system metrics, or write embedded metric format logs with an AWS client library for application metrics.

### Exam cues

- If the question says alarm on the share of memory or disk in use, think `mem_used_percent` or `disk_used_percent`, because the other names report bytes.
- If the question says an instance drops connections at the connection tracking limit, think the `ethtool` plugin, because it reads the ENA driver counters on the instance.

### Remember

- `mem_used_percent` and `disk_used_percent` are percentages; `mem_active` and `disk_used` are bytes.

> **Trap:** A policy with CloudWatch in its name may only read. `CloudWatchApplicationInsightsReadOnlyAccess` does not let an agent publish.
