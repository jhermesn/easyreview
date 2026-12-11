---
title: "PLACEHOLDER cloudwatch/operations-in-depth-2"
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
cards:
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
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
