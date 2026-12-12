---
title: "CloudWatch basics"
level: foundational
order: 5
facts:
  - id: monitors
    text: "Amazon CloudWatch monitors AWS resources and the applications running on AWS in real time."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html#WhatIsCloudWatch
  - id: metrics-alarms-logs
    text: "CloudWatch provides metrics, alarms and dashboards for operational visibility, and collects, stores and queries logs."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html#WhatIsCloudWatch
  - id: agent
    text: "The CloudWatch agent gathers metrics, logs and traces from Amazon EC2 instances."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html#WhatIsCloudWatch
  - id: billing-alarm
    text: A billing alarm watches the EstimatedCharges metric and notifies through Amazon SNS; billing alerts must be turned on first, and billing metric data is stored in US East (N. Virginia).
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/monitor_estimated_charges_with_cloudwatch.html
  - id: purpose
    text: Amazon CloudWatch monitors AWS resources and applications in real time, covering resource utilization, application performance and operational health.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html
  - id: sensitive-logs
    text: CloudWatch Logs data protection policies detect selected sensitive data in newly ingested log events and mask it when viewed.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data.html
  - id: metric-period-statistics
    text: "Amazon CloudWatch summarizes metric samples over a chosen time period; Minimum and Maximum give the lowest and highest values, while Average is the sum divided by the sample count."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html#Statistics-definitions
  - id: cpu-alarm-sns
    text: "A CloudWatch metric alarm can watch EC2 CPU usage and notify an Amazon SNS topic once the threshold is crossed."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Alarms.html
  - id: sns-email-delivery
    text: "An Amazon SNS standard topic can deliver notifications to an email address after the recipient confirms the subscription."
    source: https://docs.aws.amazon.com/sns/latest/dg/sns-email-notifications.html
  - id: agent-hybrid-servers
    text: "The CloudWatch agent collects metrics from EC2 and on-premises servers and sends their log files to CloudWatch Logs."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Install-CloudWatch-Agent.html
cards:
  - id: cloudwatch-132
    q: How can a team mask selected sensitive data in newly ingested Amazon CloudWatch Logs events?
    a: Configure a CloudWatch Logs data protection policy to detect and mask those data types.
    facts: [sensitive-logs]
  - id: cloudwatch-124
    q: "How can Amazon CloudWatch support data governance through logging?"
    a: "It collects, stores and queries logs."
    facts: [metrics-alarms-logs]
  - id: cloudwatch-125
    q: "Which AWS service collects and searches application log files from EC2 instances?"
    a: "Amazon CloudWatch Logs, with the CloudWatch agent installed on the instances."
    facts: [metrics-alarms-logs, agent]
  - id: cloudwatch-126
    q: "Does Amazon CloudWatch tell you which user changed a security group?"
    a: "No. That is AWS CloudTrail. CloudWatch watches metrics, logs and alarms about performance and health."
    trap: true
    facts: [monitors]
  - id: cloudwatch-113
    q: Which Amazon CloudWatch feature notifies a team via Amazon SNS when estimated AWS charges exceed a chosen threshold?
    a: A CloudWatch billing alarm.
    facts: [billing-alarm]
  - id: cloudwatch-114
    q: Which AWS service monitors resource utilization, application performance and operational health of AWS resources?
    a: Amazon CloudWatch.
    facts: [purpose]
  - id: cloudwatch-148
    q: "An Amazon CloudWatch dashboard must show the highest observed Amazon EC2 CPU utilization during each selected time period. Which statistic fits?"
    a: "Maximum. Minimum shows the lowest sample and Average summarizes the samples over the period."
    facts: [metric-period-statistics]
  - id: cloudwatch-158
    q: "How can an Amazon EC2 CPU utilization threshold trigger an email alert?"
    a: "Configure a CloudWatch CPU metric alarm to notify an SNS topic, with a confirmed email subscription on that topic."
    facts: [cpu-alarm-sns, sns-email-delivery]
  - id: cloudwatch-159
    q: "How can a team collect metrics and application logs from both Amazon EC2 instances and on-premises servers in CloudWatch?"
    a: "Install and configure the CloudWatch agent on both. It collects metrics and sends logs to CloudWatch Logs."
    facts: [agent-hybrid-servers]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [cloudwatch-113]
---
Amazon CloudWatch is the monitoring service of AWS: it collects metrics and logs from resources and applications and acts on them with alarms and dashboards.

### How it works

1. AWS services publish metrics such as CPU use to CloudWatch; the CloudWatch agent adds metrics and logs from inside instances.
2. Dashboards show the data. Metric statistics summarize samples over a selected time period: Minimum and Maximum show the lowest and highest values; Average divides their sum by the sample count. CloudWatch Logs stores and searches log lines.
3. An alarm watches a metric against a threshold and triggers an action, such as an SNS notification or scaling.

### Exam cues

- If the question says collect metrics and logs from EC2 and on-premises servers, think the CloudWatch agent, because it supports both server locations.
- If the question says email when EC2 CPU utilization crosses a threshold, think a CloudWatch alarm and an SNS topic, because the alarm publishes a notification to the topic.
- If the question says monitor performance, set a threshold alert or view a dashboard, think CloudWatch.
- If the question says collect logs from servers, think CloudWatch Logs with the CloudWatch agent.
- If the question says mask sensitive data in new log events, think a CloudWatch Logs data protection policy, because it detects selected data types and masks them in output.

### Remember

- SNS email recipients must confirm their subscriptions before receiving topic notifications.
- Metrics, alarms, dashboards and logs.
- The agent collects data from inside EC2 instances.

> **Trap:** CloudWatch shows how resources behave. It does not record who called an API; CloudTrail does.
