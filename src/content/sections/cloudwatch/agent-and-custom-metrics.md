---
title: Agent and custom metrics
level: associate
order: 20
facts:
  - id: agent-purpose
    text: On EC2 and on-premises servers, the CloudWatch agent gathers guest operating system metrics and logs.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Install-CloudWatch-Agent.html#Install-CloudWatch-Agent
  - id: guest-metrics
    text: Use the CloudWatch agent to collect guest memory and disk space metrics beyond EC2 basic
      monitoring.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Install-CloudWatch-Agent.html#Install-CloudWatch-Agent
  - id: agent-namespace
    text: Traditional CloudWatch metrics collected by the agent use CWAgent as the default namespace and
      are billed as custom metrics.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Install-CloudWatch-Agent.html#Install-CloudWatch-Agent
  - id: agent-setup
    text: The agent setup consists of granting permissions, installing the package, configuring
      collection, and starting the agent.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Install-CloudWatch-Agent.html#Install-CloudWatch-Agent
  - id: agent-ssm
    text: Systems Manager can install and manage the CloudWatch agent; its configuration can be stored
      in Parameter Store.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Agent-Configuration-File-Details.html#Upload-CloudWatch-Agent-Configuration-To-Parameter-Store
  - id: agent-server-policy
    text: CloudWatchAgentServerPolicy grants metric and log publishing permissions and GetParameter
      access to AmazonCloudWatch-* parameters.
    source: https://docs.aws.amazon.com/aws-managed-policy/latest/reference/CloudWatchAgentServerPolicy.html#CloudWatchAgentServerPolicy-json
  - id: emf
    text: Embedded metric format puts metric definitions and values inside structured logs so CloudWatch
      can extract custom metrics asynchronously.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Embedded_Metric_Format.html#CloudWatch_Embedded_Metric_Format
  - id: emf-permissions
    text: Publishing embedded metric format log events requires logs:PutLogEvents without requiring
      cloudwatch:PutMetricData.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Embedded_Metric_Format.html#CloudWatch_Embedded_Metric_Format
  - id: emf-cardinality
    text: Each unique dimension combination in embedded metric format creates a custom metric, so
      request IDs as dimensions can increase charges.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Embedded_Metric_Format.html#CloudWatch_Embedded_Metric_Format
  - id: otel-path
    text: AWS recommends OpenTelemetry metrics for most new workloads; embedded metric format suits
      workloads that need metrics kept with their originating log events.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Embedded_Metric_Format.html#CloudWatch_Embedded_Metric_Format
  - id: agent-swap
    text: "On Linux, the CloudWatch agent can collect swap metrics such as swap_used, swap_free and swap_used_percent, which EC2 does not publish by itself."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/metrics-collected-by-CloudWatch-agent.html#linux-metrics-enabled-by-CloudWatch-agent
  - id: lambda-insights
    text: "CloudWatch Lambda Insights adds a Lambda extension layer that reports system metrics such as CPU, memory, disk and network, plus diagnostics such as cold starts."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Lambda-Insights.html#Lambda-Insights
  - id: ec2-host-metrics
    text: "EC2 publishes CPUUtilization, NetworkPacketsOut and instance store disk read metrics to CloudWatch without a guest agent."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/viewing_metrics_with_cloudwatch.html
  - id: disk-no-instance-store
    text: "Without instance store volumes, EC2 instance store disk read metrics can be zero or unreported."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/viewing_metrics_with_cloudwatch.html
  - id: memory-asg
    text: "The CloudWatch agent can aggregate memory utilization by AutoScalingGroupName for an EC2 Auto Scaling policy."
    source: https://aws.amazon.com/blogs/mt/create-amazon-ec2-auto-scaling-policy-memory-utilization-metric-linux/
  - id: old-agent
    text: "The deprecated CloudWatch Logs agent can send log files to CloudWatch Logs but does not support IMDSv2; use the unified CloudWatch agent for IMDSv2."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/QuickStartEC2Instance.html
  - id: agent-log-flush
    text: The CloudWatch agent holds logs in memory before sending them; its default log flush interval is 5 seconds.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Agent-Configuration-File-Details.html#CloudWatch-Agent-Configuration-File-Logssection
  - id: agent-network-access
    text: The CloudWatch agent needs HTTPS access to the AWS endpoints for the data it publishes.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/prerequisites.html#CloudWatch-Agent-network-requirements
  - id: agent-network-routes
    text: The CloudWatch agent can reach service endpoints through an internet gateway, NAT gateway, interface VPC endpoint, or proxy.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/prerequisites.html#CloudWatch-Agent-network-requirements
  - id: agent-linux-file-access
    text: A non-root CloudWatch agent user on Linux needs read permission on collected log files and execute permission on every directory in their paths.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Agent-common-scenarios.html#CloudWatch-Agent-run-as-user
  - id: agent-cpu-and-io
    text: "On Linux, the CloudWatch agent can report CPU measurements for each core and disk I/O measurements for selected devices."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Agent-Configuration-File-Details.html#CloudWatch-Agent-Linux-section
  - id: agent-log-destination-check
    text: "When CloudWatch agent data is missing, compare the configured Region and log group with the destination being viewed in the console."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/troubleshooting-CloudWatch-Agent.html#troubleshooting-CloudWatch-Agent-data-not-appearing
  - id: agent-file-destinations
    text: "The CloudWatch agent accepts a list of log file collection entries, each with a destination log group and stream; an entry can also set retention for its entire log group."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Agent-Configuration-File-Details.html#CloudWatch-Agent-Configuration-File-Logssection
  - id: agent-procstat
    text: "The CloudWatch agent procstat plugin monitors individual processes on Linux and supported Windows Server versions, selecting them by PID file, process name, or command line."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Agent-procstat-process-metrics.html#CloudWatch-Agent-procstat-configuration
  - id: direct-custom-metrics
    text: "Applications can send custom measurements to CloudWatch through PutMetricData without using the CloudWatch agent."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html#publishingDataPoints
  - id: agent-diagnostic-logs
    text: "The CloudWatch agent records configuration validation in configuration-validation.log and its operation in amazon-cloudwatch-agent.log."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/troubleshooting-CloudWatch-Agent.html#CloudWatch-Agent-files-and-locations
cards:
  - id: cloudwatch-136
    q: A CloudWatch agent on Linux runs as a non-root user but cannot collect a log file. Which filesystem permissions should be checked?
    a: Grant the agent user read permission on the file and execute permission on every directory in its path.
    facts: [agent-linux-file-access]
  - id: cloudwatch-137
    q: A CloudWatch agent has publishing permissions but cannot reach its service endpoints. What else does it need?
    a: HTTPS connectivity to the endpoints used for its data, through a suitable gateway, VPC endpoint, or proxy.
    facts: [agent-network-access, agent-network-routes]
  - id: cloudwatch-138
    q: What is the default CloudWatch agent log flush interval?
    a: Five seconds. The agent holds logs in memory before sending them.
    facts: [agent-log-flush]
  - id: cloudwatch-005
    q: An EC2 application needs memory use, disk space use, and application log files in CloudWatch.
      What should operators install?
    a: The CloudWatch agent, with publishing permissions such as CloudWatchAgentServerPolicy on the
      instance role. Configure the guest metrics and file paths; traditional agent metrics use
      CWAgent by default.
    trap: true
    facts:
      - agent-purpose
      - guest-metrics
      - agent-server-policy
      - agent-namespace
  - id: cloudwatch-006
    q: A Lambda function must publish CloudWatch custom metrics from its logs without making
      PutMetricData calls. What fits?
    a: Embedded metric format. CloudWatch extracts custom metrics asynchronously from the structured log
      events. Avoid request IDs as dimensions because each dimension combination creates a custom
      metric.
    facts:
      - emf
      - emf-permissions
      - emf-cardinality
  - id: cloudwatch-048
    q: A team wants centrally managed CloudWatch agent configuration across many servers. Where can it
      store the configuration?
    a: Systems Manager Parameter Store. Use Systems Manager to install and manage the agent, with
      permissions to read its configuration.
    facts:
      - agent-ssm
      - agent-server-policy
  - id: cloudwatch-049
    q: A Lambda team needs request IDs for investigations but wants to avoid a separate CloudWatch
      metric for each request. How should it use embedded metric format?
    a: Keep request IDs as log details and use stable dimensions for metrics. Embedded metric format
      creates a metric for every distinct dimension combination.
    facts:
      - emf
      - emf-cardinality
  - id: cloudwatch-121
    q: "EC2 instances fail for lack of swap space. How do you monitor available swap on each instance?"
    a: "Install the CloudWatch agent and collect its swap metrics (for example swap_used_percent); EC2 does not report swap by default."
    facts: [agent-swap]
  - id: cloudwatch-123
    q: "A team needs memory and CPU usage plus cold-start data for its Lambda functions in CloudWatch. What should it enable?"
    a: "Lambda Insights, the CloudWatch extension delivered as a Lambda layer."
    facts: [lambda-insights]
  - id: cloudwatch-133
    q: "Which EC2 metrics reach CloudWatch without a guest agent, and what happens to instance store disk reads without instance store volumes?"
    a: "CPU utilization, outgoing network packets and instance store disk read metrics are published by EC2. Disk reads can be zero or absent without instance store volumes."
    facts: [ec2-host-metrics, disk-no-instance-store]
  - id: cloudwatch-134
    q: "How can an EC2 Auto Scaling group scale on aggregate memory utilization using CloudWatch?"
    a: "Configure the CloudWatch agent to collect memory and aggregate by AutoScalingGroupName, then use that metric in a scaling policy."
    facts: [memory-asg]
  - id: cloudwatch-135
    q: "An EC2 instance requires IMDSv2 and forwards log files to CloudWatch Logs. Which CloudWatch agent should it use?"
    a: "Use the unified CloudWatch agent. The older CloudWatch Logs agent is deprecated and does not support IMDSv2."
    facts: [old-agent]
  - id: cloudwatch-140
    q: "A Linux server needs per-core CPU measurements and device disk I/O in Amazon CloudWatch. Which collector can provide them?"
    a: "The CloudWatch agent. Configure CPU collection per core and disk I/O collection for the required devices."
    facts: [agent-cpu-and-io]
  - id: cloudwatch-141
    q: "A running CloudWatch agent appears to publish no logs. Which destination settings should be checked alongside permissions and network access?"
    a: "Compare the agent's configured Region and log group with the console view. Also check publishing permissions and HTTPS connectivity to the required endpoints."
    facts: [agent-log-destination-check, agent-server-policy, agent-network-access]
  - id: cloudwatch-142
    q: "An EC2 server must send application and security log files to different CloudWatch Logs destinations. How should the CloudWatch agent be configured?"
    a: "Create separate file collection entries with the required log groups and streams. Retention configured on an entry applies to the whole destination log group."
    facts: [agent-file-destinations]
  - id: cloudwatch-143
    q: "An application process needs separate CPU and memory monitoring in Amazon CloudWatch on a Linux or Windows server. Which CloudWatch agent plugin fits?"
    a: "The procstat plugin. Select the process by its PID file, process name, or command line."
    facts: [agent-procstat]
  - id: cloudwatch-144
    q: "An application already measures memory use on its server. Must it install the CloudWatch agent to publish those measurements to Amazon CloudWatch?"
    a: "No. It can publish custom metrics through PutMetricData. The CloudWatch agent is another way to collect guest measurements."
    trap: true
    facts: [direct-custom-metrics, guest-metrics]
  - id: cloudwatch-145
    q: "A CloudWatch agent fails to start after a configuration change. Which diagnostic logs help distinguish configuration errors from runtime problems?"
    a: "Check configuration-validation.log for configuration errors and amazon-cloudwatch-agent.log for operational errors."
    facts: [agent-diagnostic-logs]
---
The CloudWatch agent collects measurements and log files from inside a server. It fills the gap between EC2 host monitoring and what the operating system or application knows, such as memory use and free disk space.

### How it works

1. Grant the server permission to publish telemetry, meaning operational measurements and events.
2. Install the agent and configure which guest metrics and file paths to collect. On Linux, it can collect per-core CPU and device disk I/O measurements. Use procstat for measurements from selected processes on Linux or supported Windows servers.
3. Give each log file collection entry its destination group and stream. An entry's retention setting applies to the entire destination log group. Start the agent to send the data.
4. Use Systems Manager for fleet management and Parameter Store to hold the configuration.
5. For application metrics carried in logs, emit embedded metric format (EMF), structured log data containing metric definitions. CloudWatch extracts those metrics asynchronously without a separate PutMetricData call. Applications can also publish custom measurements directly through PutMetricData.
6. If data is missing, compare the configured Region and log group with the console view. Inspect `configuration-validation.log` for configuration errors and `amazon-cloudwatch-agent.log` for runtime problems, then check publishing permissions and endpoint access.

### Exam cues

- If the question says monitor one application process, think procstat, because it collects process measurements using a PID file, process name, or command line to select the workload.
- If the question says the agent runs but logs are missing, think destination settings as well as permissions and connectivity, because the configured Region or log group may differ from the console view.
- If the question says a non-root Linux agent cannot read logs, think file and directory permissions, because the user must read the files and traverse their paths.
- If the question says the CloudWatch agent cannot send data, think endpoint connectivity as well as IAM permissions, because publishing needs HTTPS access through a route such as an internet gateway, NAT gateway, interface VPC endpoint, or proxy.
- If the question says scale an Auto Scaling group on memory, think CloudWatch agent aggregation by AutoScalingGroupName, because the group needs a shared memory metric.
- If the question says IMDSv2 and log collection, think the unified CloudWatch agent, because the deprecated Logs agent does not support IMDSv2.
- If the question says instance store disk reads are missing, think the instance storage configuration, because the metric can be absent or zero without instance store volumes.
- If the question says EC2 memory and disk space are missing, think CloudWatch agent, because it collects guest measurements.
- If the question says Lambda should emit metrics without PutMetricData, think EMF, because extraction happens from log events.
- If the question says configure many agents consistently, think Systems Manager and Parameter Store, because they manage installation and shared configuration.

### Remember

- File collection entries can use different log groups and streams; retention applies to the whole group.
- PutMetricData lets an application publish its own measurements without installing the agent.
- The agent's default log flush interval is 5 seconds.
- Traditional agent metrics use `CWAgent` by default and incur custom metric charges.
- EMF publishing needs `logs:PutLogEvents`, without `cloudwatch:PutMetricData`.
- Cardinality means the number of distinct dimension combinations. Each EMF combination creates a custom metric.
- AWS recommends OpenTelemetry metrics for most new workloads; EMF keeps measurements with their originating log details.

> **Trap:** A request ID is useful in a log but costly as an EMF dimension when every request creates another metric.
