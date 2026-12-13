---
title: Agent log troubleshooting and retention
level: professional
order: 200
facts:
  - id: agent-linux-file-access
    text: A non-root CloudWatch agent user on Linux needs read permission on collected log files and execute permission on every directory in their paths.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Agent-common-scenarios.html#CloudWatch-Agent-run-as-user
  - id: agent-log-flush
    text: The CloudWatch agent holds logs in memory before sending them; its default log flush interval is 5 seconds.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Agent-Configuration-File-Details.html#CloudWatch-Agent-Configuration-File-Logssection
  - id: agent-diagnostic-logs
    text: "The CloudWatch agent records configuration validation in configuration-validation.log and its operation in amazon-cloudwatch-agent.log."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/troubleshooting-CloudWatch-Agent.html#CloudWatch-Agent-files-and-locations
  - id: retention-2192
    text: CloudWatch Logs supports a log group retention setting of 2,192 days.
    source: https://docs.aws.amazon.com/cli/latest/reference/logs/put-retention-policy.html
  - id: agent-ami-config-startup
    text: EC2 user data can fetch an environment-specific CloudWatch agent configuration from Systems Manager Parameter Store when the instance starts.
    source: https://aws.amazon.com/blogs/mt/monitoring-ec2-server-fleet-advanced-cloudwatch-agent-capabilities/
  - id: agent-ami-restart
    text: CloudWatch agent configuration changes take effect only after the agent restarts.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/create-cloudwatch-agent-configuration-file.html#CloudWatch-Agent-config-restart-behavior
  - id: filter-count
    text: A metric value of 1 counts occurrences of matching events.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/MonitoringLogData.html#search-filter-concepts
  - id: insights-sort-events
    text: CloudWatch Logs Insights can sort log events by a chosen field in ascending or descending order.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax-Sort.html
cards:
  - id: cloudwatch-161
    q: "An EC2 instance running the CloudWatch agent terminates before buffered logs are sent. Why might the latest events be missing from CloudWatch Logs?"
    a: "The agent holds logs in memory before sending them, so termination can interrupt delivery of buffered events."
    facts: [agent-log-flush]
  - id: cloudwatch-136
    q: A CloudWatch agent on Linux runs as a non-root user but cannot collect a log file. Which filesystem permissions should be checked?
    a: Grant the agent user read permission on the file and execute permission on every directory in its path.
    facts: [agent-linux-file-access]
  - id: cloudwatch-138
    q: What is the default CloudWatch agent log flush interval?
    a: Five seconds. The agent holds logs in memory before sending them.
    facts: [agent-log-flush]
  - id: cloudwatch-145
    q: "A CloudWatch agent fails to start after a configuration change. Which diagnostic logs help distinguish configuration errors from runtime problems?"
    a: "Check configuration-validation.log for configuration errors and amazon-cloudwatch-agent.log for operational errors."
    facts: [agent-diagnostic-logs]
  - id: cloudwatch-139
    q: Can a CloudWatch Logs log group use a retention setting of 2,192 days?
    a: Yes. It is one of the supported retention settings.
    facts: [retention-2192]
  - id: cloudwatch-163
    q: "A team bakes the CloudWatch agent into an EC2 AMI and keeps environment-specific agent configurations in Parameter Store. When does a new instance get its configuration, and what makes a later configuration change take effect?"
    a: "User data fetches the configuration from Parameter Store at instance startup. A later change takes effect only after the agent restarts."
    facts: [agent-ami-config-startup, agent-ami-restart]
  - id: cloudwatch-162
    q: "A team needs to inspect the time order of error events in CloudWatch Logs. Is a metric filter count enough?"
    a: "No. A count summarizes matches; use a Logs Insights query sorted by timestamp to inspect event order."
    facts: [filter-count, insights-sort-events]
    trap: true
---
CloudWatch agent log collection depends on file access and buffering. Its diagnostic logs help identify configuration and operational errors, while CloudWatch Logs offers specific retention settings for log groups.

### How it works

1. For a non-root agent on Linux, grant its user read permission on each collected file and execute permission on every directory in the path.
2. The agent holds logs in memory before sending them. Its default log flush interval is 5 seconds.
3. Check `configuration-validation.log` for configuration validation and `amazon-cloudwatch-agent.log` for agent operation.
4. Choose a supported log group retention setting, such as 2,192 days.

### Exam cues

- If the question says an instance terminates before its latest logs arrive, think buffered agent logs, because events held in memory have not yet been sent.
- If the question says a non-root Linux agent cannot collect a file, think file and directory permissions, because the agent user needs to read the file and traverse every directory in its path.
- If the question says the agent fails after a configuration change, think `configuration-validation.log` and `amazon-cloudwatch-agent.log`, because they record configuration validation and agent operation respectively.
- If the question says a log group needs to retain logs for 2,192 days, think yes, because it is a supported retention setting.
- If the question says the CloudWatch agent is included in an AMI, think retrieve its configuration at instance startup, because each new instance needs the configuration.
- If the question says inspect the order of error events, think Logs Insights sorted by timestamp, because a metric filter count summarizes matches.

### Remember

- The default agent log flush interval is 5 seconds.
- CloudWatch Logs supports 2,192 days as a log group retention setting.

> **Trap:** Read permission on the log file alone is not enough for a non-root Linux agent. Its user also needs execute permission on every directory in the path.
