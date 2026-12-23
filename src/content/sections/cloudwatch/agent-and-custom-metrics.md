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
  - id: agent-network-access
    text: The CloudWatch agent needs HTTPS access to the AWS endpoints for the data it publishes.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/prerequisites.html#CloudWatch-Agent-network-requirements
  - id: agent-cpu-and-io
    text: "On Linux, the CloudWatch agent can report CPU measurements for each core and disk I/O measurements for selected devices."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Agent-Configuration-File-Details.html#CloudWatch-Agent-Linux-section
  - id: agent-log-destination-check
    text: "When CloudWatch agent data is missing, compare the configured Region and log group with the destination being viewed in the console."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/troubleshooting-CloudWatch-Agent.html#troubleshooting-CloudWatch-Agent-data-not-appearing
  - id: agent-file-destinations
    text: "The CloudWatch agent accepts log file collection entries with destination groups and streams, and optional group-wide retention; if both entry-level and global log stream names are omitted, the stream name defaults to {instance_id}."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Agent-Configuration-File-Details.html#CloudWatch-Agent-Configuration-File-Logssection
  - id: agent-procstat
    text: "The CloudWatch agent procstat plugin monitors individual processes on Linux and supported Windows Server versions, selecting them by PID file, process name, or command line."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Agent-procstat-process-metrics.html#CloudWatch-Agent-procstat-configuration
  - id: direct-custom-metrics
    text: "Applications can send custom measurements to CloudWatch through PutMetricData without using the CloudWatch agent."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html#publishingDataPoints
  - id: agent-ami
    text: "An AMI can include the CloudWatch agent so instances launched from it already have the agent installed."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/omni-send-application-telemetry.html#omni-send-application-telemetry-amazon-ec2-install-the-agent-and-enable-otlp
  - id: agent-process-states
    text: "The CloudWatch agent can collect processes_running and processes_sleeping counts; processes_idle is available only on FreeBSD."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/metrics-collected-by-CloudWatch-agent.html#linux-metrics-enabled-by-CloudWatch-agent
  - id: agent-admin-policy
    text: CloudWatchAgentAdminPolicy also grants PutParameter access to AmazonCloudWatch-* parameters
      for configuration management.
    source: https://docs.aws.amazon.com/aws-managed-policy/latest/reference/CloudWatchAgentAdminPolicy.html#CloudWatchAgentAdminPolicy-json
  - id: agent-credentials
    text: The agent supports EC2 instance profile credentials and shared AWS credential profiles,
      including for on-premises installations.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Agent-Credentials-Preference.html#CloudWatch-Agent-Credentials-Preference
  - id: agent-server-policy-2
    text: CloudWatchAgentServerPolicy grants metric and log publishing permissions and GetParameter
      access to AmazonCloudWatch-* parameters.
    source: https://docs.aws.amazon.com/aws-managed-policy/latest/reference/CloudWatchAgentServerPolicy.html#CloudWatchAgentServerPolicy-json
  - id: service-log-delivery
    text: "AWS services can publish logs to CloudWatch Logs through service integrations; missing required delivery permissions cause log delivery to fail."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AWS-logs-and-resource-policy.html#AWS-logs-and-resource-policy
  - id: agent-metric-protocols
    text: "On Linux, the CloudWatch agent can receive custom metrics through collectd or StatsD; an application can send measurements using a standard StatsD client."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Agent-Configuration-File-Details.html#CloudWatch-Agent-Linux-section
  - id: direct-log-events
    text: "PutLogEvents uploads a batch of application log events to a specified CloudWatch Logs stream."
    source: https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutLogEvents.html#API_PutLogEvents
  - id: agent-metric-dimensions
    text: "The CloudWatch agent uses append_dimensions to attach supported EC2 dimensions to collected metrics and aggregation_dimensions to publish aggregates grouped by selected dimensions."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Agent-Configuration-File-Details.html#CloudWatch-Agent-Common
  - id: agent-collection-interval
    text: "The CloudWatch agent collects metrics every 60 seconds by default; setting metrics_collection_interval below 60 seconds collects high-resolution metrics."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Agent-Configuration-File-Details.html#CloudWatch-Agent-Configuration-File-Agentsection
  - id: agent-memory-names
    text: "On Linux the CloudWatch agent reports memory use as mem_used_percent. On Windows Server the metrics follow Performance Monitor counters, so their names differ."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/metrics-collected-by-CloudWatch-agent.html
cards:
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
  - id: cloudwatch-049
    q: A Lambda team needs request IDs for investigations but wants to avoid a separate CloudWatch
      metric for each request. How should it use embedded metric format?
    a: Keep request IDs as log details and use stable dimensions for metrics. Embedded metric format
      creates a metric for every distinct dimension combination.
    facts:
      - emf
      - emf-cardinality
  - id: cloudwatch-121
    q: "Which CloudWatch feature collects swap metrics from Linux EC2 instances?"
    a: "Install the CloudWatch agent and collect its swap metrics (for example swap_used_percent); EC2 does not report swap by default."
    facts: [agent-swap]
  - id: cloudwatch-123
    q: "A team needs memory and CPU usage plus cold-start data for its Lambda functions in CloudWatch. What should it enable?"
    a: "Lambda Insights, the CloudWatch extension delivered as a Lambda layer."
    facts: [lambda-insights]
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
  - id: cloudwatch-173
    q: "How can a team make the CloudWatch agent available on EC2 instances as soon as they launch?"
    a: "Include the agent in the AMI used to launch the instances."
    facts: [agent-ami]
  - id: cloudwatch-177
    q: "Which CloudWatch agent process count is documented only for FreeBSD?"
    a: "processes_idle. Running and sleeping process counts are also available."
    facts: [agent-process-states]
  - id: cloudwatch-035
    q: How do CloudWatchAgentServerPolicy and CloudWatchAgentAdminPolicy differ for agent configuration
      in Parameter Store?
    a: ServerPolicy can read AmazonCloudWatch-* parameters and publish telemetry. AdminPolicy also
      writes those parameters. EC2 can use instance profile credentials; on-premises agents can use
      a shared credential profile.
    facts: [agent-server-policy-2, agent-admin-policy, agent-credentials]
  - id: cloudwatch-191
    q: "A Linux application already emits measurements through StatsD or collectd. How can it send those custom metrics to Amazon CloudWatch?"
    a: "Configure the CloudWatch agent to receive the matching protocol. Applications can use a standard StatsD client to send measurements to the agent."
    facts: [agent-metric-protocols]
  - id: cloudwatch-195
    q: "What is the default CloudWatch agent metric collection interval, and how can an application collect high-resolution measurements?"
    a: "60 seconds. Set metrics_collection_interval below 60 seconds to collect high-resolution metrics."
    facts: [agent-collection-interval]
  - id: cloudwatch-248
    q: "A CloudWatch alarm on `mem_used_percent` works for Linux instances but has no data for Windows Server instances with the CloudWatch agent. Why?"
    a: "The name is for Linux. On Windows the agent publishes **Performance Monitor counters**, with other metric names, so Windows needs its own alarm."
    trap: true
    facts: [agent-memory-names]
revised:
  - date: 2026-12-17
    note: "Added direct log publishing, service delivery permissions, agent protocols, and collection and stream defaults."
    cards: []
---
The CloudWatch agent collects measurements and log files from inside a server. It fills the gap between EC2 host monitoring and what the operating system or application knows, such as memory use and free disk space.

### How it works

1. Grant the server permission to publish telemetry, meaning operational measurements and events.
2. Install the agent and configure which guest metrics and file paths to collect. On Linux, it can collect per-core CPU and device disk I/O measurements. Use procstat for measurements from selected processes on Linux or supported Windows servers.
3. Give each log file collection entry its destination group and stream. An entry's retention setting applies to the entire destination log group. Without an entry-level or global stream name, the agent uses `{instance_id}`. Start the agent to send the data.
4. For application metrics carried in logs, emit embedded metric format (EMF), structured log data containing metric definitions. CloudWatch extracts those metrics asynchronously without a separate PutMetricData call. Applications can also publish custom measurements directly through PutMetricData.
5. On Linux, configure the agent to receive application measurements through StatsD or collectd. The default metric collection interval is 60 seconds; set `metrics_collection_interval` below 60 seconds for high-resolution collection. Use `append_dimensions` for supported EC2 dimensions and `aggregation_dimensions` for selected aggregates.
6. Applications can send log event batches directly with PutLogEvents. AWS service integrations can also deliver logs to CloudWatch Logs; grant the delivery permissions each integration requires.
7. If data is missing, compare the configured Region and log group with the console view, then check publishing permissions and endpoint access.

### Exam cues

- If the question says inspect process states with the CloudWatch agent, think running and sleeping counts, because `processes_idle` is available only on FreeBSD.
- If the question says launch instances with the CloudWatch agent already installed, think a custom AMI containing the agent, because each new instance starts with that software.
- If the question says monitor one application process, think procstat, because it collects process measurements using a PID file, process name, or command line to select the workload.
- If the question says the agent runs but logs are missing, think destination settings as well as permissions and connectivity, because the configured Region or log group may differ from the console view.
- If the question says the CloudWatch agent cannot send data, think HTTPS access to AWS service endpoints, because the agent needs that access to publish data.
- If the question says EC2 memory and disk space are missing, think CloudWatch agent, because it collects guest measurements.
- If the question says Lambda should emit metrics without PutMetricData, think EMF, because extraction happens from log events.

### Remember

- The agent collects metrics every 60 seconds by default; shorter intervals collect high-resolution metrics.
- Log stream names default to `{instance_id}` when neither configuration level supplies a name.
- File collection entries can use different log groups and streams; retention applies to the whole group.
- PutMetricData lets an application publish its own measurements without installing the agent.
- Traditional agent metrics use `CWAgent` by default and incur custom metric charges.
- EMF publishing needs `logs:PutLogEvents`, without `cloudwatch:PutMetricData`.
- Cardinality means the number of distinct dimension combinations. Each EMF combination creates a custom metric.
- AWS recommends OpenTelemetry metrics for most new workloads; EMF keeps measurements with their originating log details.
- CloudWatchAgentServerPolicy reads agent configuration and publishes telemetry; CloudWatchAgentAdminPolicy can also write the configuration to Parameter Store.
- Agent memory metric on Linux: `mem_used_percent`. Windows uses Performance Monitor names.

> **Trap:** A request ID is useful in a log but costly as an EMF dimension when every request creates another metric.
