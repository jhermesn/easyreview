---
title: "PLACEHOLDER cloudwatch/design-details"
level: associate
order: 220
facts:
  - id: agent-network-access
    text: The CloudWatch agent needs HTTPS access to the AWS endpoints for the data it publishes.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/prerequisites.html#CloudWatch-Agent-network-requirements
  - id: agent-network-routes
    text: The CloudWatch agent can reach service endpoints through an internet gateway, NAT gateway, interface VPC endpoint, or proxy.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/prerequisites.html#CloudWatch-Agent-network-requirements
  - id: agent-ssm
    text: Systems Manager can install and manage the CloudWatch agent; its configuration can be stored
      in Parameter Store.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Agent-Configuration-File-Details.html#Upload-CloudWatch-Agent-Configuration-To-Parameter-Store
  - id: agent-server-policy
    text: CloudWatchAgentServerPolicy grants metric and log publishing permissions and GetParameter
      access to AmazonCloudWatch-* parameters.
    source: https://docs.aws.amazon.com/aws-managed-policy/latest/reference/CloudWatchAgentServerPolicy.html#CloudWatchAgentServerPolicy-json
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
  - id: ec2-reboot
    text: A reboot action suits instance status check failures and restarts the operating system on the
      same host.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/UsingAlarmActions.html#AddingRebootActions
  - id: ec2-recover
    text: For EC2 system status failures, use a recovery alarm on StatusCheckFailed_System;
      StatusCheckFailed_Instance is not a recovery trigger.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/UsingAlarmActions.html#AddingRecoverActions
  - id: recovery-identity
    text: "Successful automatic EC2 instance recovery retains the instance ID and its public, private, and Elastic IP addresses."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-recover.html#ec2-automatic-instance-recovery-key-concepts
cards:
  - id: cloudwatch-137
    q: A CloudWatch agent has publishing permissions but cannot reach its service endpoints. What else does it need?
    a: HTTPS connectivity to the endpoints used for its data, through a suitable gateway, VPC endpoint, or proxy.
    facts: [agent-network-access, agent-network-routes]
  - id: cloudwatch-048
    q: A team wants centrally managed CloudWatch agent configuration across many servers. Where can it
      store the configuration?
    a: Systems Manager Parameter Store. Use Systems Manager to install and manage the agent, with
      permissions to read its configuration.
    facts:
      - agent-ssm
      - agent-server-policy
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
  - id: cloudwatch-053
    q: An EC2 guest operating system fails its instance status check. Should a CloudWatch alarm use
      reboot or system recovery?
    a: Reboot is the appropriate instance-check action. System recovery addresses underlying host
      failures monitored by StatusCheckFailed_System.
    facts:
      - ec2-reboot
      - ec2-recover
  - id: cloudwatch-147
    q: "An EC2 instance is recovered after a host failure using a CloudWatch recovery alarm. What happens to its instance ID and IP addresses?"
    a: "They are retained. Recovery preserves the instance ID and the public, private, and Elastic IP addresses."
    facts: [recovery-identity]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
