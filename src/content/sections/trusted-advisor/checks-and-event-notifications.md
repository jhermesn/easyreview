---
title: Checks and event notifications
level: associate
order: 10
facts:
  - id: basic
    text: Basic Support provides all Service Limits checks and selected Security and Fault tolerance checks in the console; automatic check updates are unavailable.
    source: https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html
  - id: full
    text: Business Support+, Enterprise Support and Unified Operations provide console and Trusted Advisor API access to all checks.
    source: https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html
  - id: legacy
    text: Developer Support, Business Support and Enterprise On-Ramp are discontinued on January 1, 2027, but remain available in AWS GovCloud (US).
    source: https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html
  - id: api-legacy
    text: Business, Enterprise On-Ramp or Enterprise Support can use the Support API in Regions without a current eligible plan or before transition.
    source: https://docs.aws.amazon.com/awssupport/latest/APIReference/API_RefreshTrustedAdvisorCheck.html
  - id: eventbridge
    text: EventBridge rules can match Trusted Advisor check status changes and invoke targets such as Lambda or SNS.
    source: https://docs.aws.amazon.com/awssupport/latest/user/cloudwatch-events-ta.html
  - id: event-region
    text: Trusted Advisor events are emitted to EventBridge in US East (N. Virginia), and delivery is best effort.
    source: https://docs.aws.amazon.com/awssupport/latest/user/cloudwatch-events-ta.html
  - id: event-status
    text: EventBridge check item statuses are ERROR, INFO, OK and WARN.
    source: https://docs.aws.amazon.com/awssupport/latest/user/cloudwatch-events-ta.html
  - id: metrics
    text: When checks refresh, Trusted Advisor publishes check-result metrics to CloudWatch; alarms in US East (N. Virginia) can notify an SNS topic.
    source: https://docs.aws.amazon.com/awssupport/latest/user/cloudwatch-metrics-ta.html
  - id: email
    text: Trusted Advisor sends a check summary by email once a week to configured recipients.
    source: https://docs.aws.amazon.com/awssupport/latest/user/get-started-with-aws-trusted-advisor.html#notification-preferences
  - id: result
    text: DescribeTrustedAdvisorCheckResult returns check results but does not generate updated results.
    source: https://docs.aws.amazon.com/awssupport/latest/user/trustedadvisor.html#requestcheck
  - id: api-endpoint
    text: Trusted Advisor operations in the Support API require the US East (N. Virginia) endpoint.
    source: https://docs.aws.amazon.com/awssupport/latest/APIReference/API_DescribeTrustedAdvisorCheckResult.html
  - id: low-utilization
    text: The Low Utilization Amazon EC2 Instances check identifies low-usage instances for cost review.
    source: https://docs.aws.amazon.com/awssupport/latest/user/get-started-with-aws-trusted-advisor.html#view-specific-checks
  - id: tags
    text: The console can filter check results by resource tag.
    source: https://docs.aws.amazon.com/awssupport/latest/user/get-started-with-aws-trusted-advisor.html#filter-check-results
  - id: ec2-tags-api
    text: The EC2 DescribeTags API can retrieve tags filtered by resource ID.
    source: https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeTags.html
  - id: scheduled-lambda
    text: EventBridge Scheduler can invoke a Lambda function on a recurring schedule.
    source: https://docs.aws.amazon.com/lambda/latest/dg/with-eventbridge-scheduler.html
  - id: sns-publish
    text: Messages published to an SNS topic are delivered on an attempted basis to its subscribed endpoints.
    source: https://docs.aws.amazon.com/sns/latest/dg/sns-publishing.html
  - id: limit-80
    text: "Trusted Advisor service limit checks turn yellow when usage reaches 80% of a quota."
    source: https://docs.aws.amazon.com/awssupport/latest/user/service-limits.html
  - id: check-severity
    text: "Trusted Advisor uses green for no problems detected, yellow for investigation recommended, and red for action recommended."
    source: https://docs.aws.amazon.com/awssupport/latest/user/get-started-with-aws-trusted-advisor.html#view-check-categories
  - id: check-categories
    text: "Trusted Advisor sorts its recommendations into six categories: security, fault tolerance, cost optimization, performance, operational excellence and service limits."
    source: https://docs.aws.amazon.com/awssupport/latest/user/get-started-with-aws-trusted-advisor.html#view-check-categories
  - id: security-restrict-ports
    text: Trusted Advisor recommends replacing overly broad inbound rules with access limited to required addresses.
    source: https://docs.aws.amazon.com/awssupport/latest/user/security-checks.html#security-groups-specific-ports-unrestricted
  - id: security-exposed-keys
    text: Delete exposed keys promptly and investigate unauthorized account activity.
    source: https://docs.aws.amazon.com/awssupport/latest/user/security-checks.html#exposed-access-keys
  - id: security-bucket-access
    text: Restrict unnecessary S3 public permissions and enable Block Public Access.
    source: https://docs.aws.amazon.com/awssupport/latest/user/security-checks.html#amazon-s3-bucket-permissions
  - id: kinesis-shards-quota
    text: "The Trusted Advisor Kinesis shards per Region check looks for usage above 80 percent of the quota."
    source: https://docs.aws.amazon.com/awssupport/latest/user/service-limits.html
  - id: quota-monitor
    text: "Quota Monitor for AWS tracks quota usage and can notify an existing Slack channel or email recipients."
    source: https://docs.aws.amazon.com/solutions/quota-monitor/
  - id: quota-monitor-retirement
    text: "AWS says Quota Monitor for AWS will retire in December 2026, after which customers maintain existing deployments."
    source: https://docs.aws.amazon.com/solutions/quota-monitor/
cards:
  - id: trusted-advisor-002
    q: "Are automatic AWS Trusted Advisor check updates available with Basic Support?"
    a: "No. Basic Support does not include automatic check updates."
    facts: [basic]
  - id: trusted-advisor-003
    q: Which current support plans provide all Trusted Advisor checks and API access?
    a: "Business Support+, Enterprise Support and Unified Operations."
    facts: [full]
  - id: trusted-advisor-005
    q: Can a Trusted Advisor weekly summary email replace a timely check-status event notification?
    a: "No. The built-in summary is weekly. Use an EventBridge rule for check status events, noting that delivery is best effort."
    trap: true
    facts: [email, eventbridge, event-region]
  - id: trusted-advisor-006
    q: How can a CloudWatch alarm notify an SNS topic about Trusted Advisor check results?
    a: "Monitor the published Trusted Advisor metric with an alarm in US East (N. Virginia), and configure an SNS alarm action."
    facts: [metrics]
  - id: trusted-advisor-009
    q: A team wants to investigate low-usage EC2 instances with Trusted Advisor before reducing costs. Which check and filter help?
    a: "Use Low Utilization Amazon EC2 Instances and filter check results by resource tag."
    facts: [low-utilization, tags]
  - id: trusted-advisor-011
    q: How can a team run a scheduled custom Trusted Advisor check notification?
    a: "Schedule a Lambda function to query check results through the Support API and publish a message to an SNS topic."
    facts: [scheduled-lambda, result, sns-publish, api-endpoint]
  - id: trusted-advisor-012
    q: How can automation select tagged low-utilization EC2 instances from Trusted Advisor events?
    a: "Route check events to Lambda, retrieve EC2 tags for the resource and apply the team's selection policy before acting."
    facts: [low-utilization, eventbridge, ec2-tags-api]
  - id: trusted-advisor-020
    q: "A security team is triaging AWS Trusted Advisor results. What do green, yellow and red check statuses mean?"
    a: "Green means no problems detected; yellow recommends investigation; red recommends action."
    facts: [check-severity]
  - id: trusted-advisor-022
    q: "A team reviews AWS Trusted Advisor recommendations and assumes its categories end with cost, performance, security, fault tolerance and service limits. Which category is missing?"
    a: "Operational Excellence. Trusted Advisor also recommends improvements to operating the AWS environment."
    facts: [check-categories]
  - id: trusted-advisor-023
    q: Trusted Advisor flags exposed credentials. What response follows?
    a: Delete the keys and investigate unauthorized activity.
    facts: [security-exposed-keys]
  - id: trusted-advisor-025
    q: Trusted Advisor flags public S3 access and open inbound ports. What changes fit?
    a: Restrict bucket permissions, enable Block Public Access, and narrow inbound source addresses.
    facts: [security-bucket-access, security-restrict-ports]
  - id: trusted-advisor-026
    q: "An AWS Trusted Advisor service limit check turns yellow. What operational response does that status call for?"
    a: "Investigate the quota usage. Yellow means investigation is recommended."
    facts: [check-severity]
  - id: trusted-advisor-027
    q: "A team wants an automated notification when an AWS Trusted Advisor check changes status. Which notification path should it configure?"
    a: "Create an EventBridge rule in US East (N. Virginia) matching Trusted Advisor check status changes and target SNS. Event delivery is best effort."
    facts: [eventbridge, event-region]
diagrams:
  - id: trusted-advisor-events
    title: Check status notification
    width: 800
    height: 180
    nodes:
      - { id: advisor, label: Trusted Advisor, x: 20, y: 54, w: 160, h: 72, tone: mgmt, icon: trusted-advisor }
      - { id: events, label: EventBridge, x: 320, y: 54, w: 160, h: 72, tone: integration, icon: eventbridge }
      - { id: topic, label: SNS topic, x: 620, y: 54, w: 160, h: 72, tone: integration, icon: simple-notification-service }
    edges:
      - { from: advisor, to: events, step: 1 }
      - { from: events, to: topic, step: 2 }
    steps:
      - Trusted Advisor emits a check event to EventBridge in US East (N. Virginia).
      - A matching rule sends the event to an SNS topic.

revised:
  - date: 2026-11-23
    note: The card now covers automatic check updates under Basic Support.
    cards: [trusted-advisor-002]
  - date: 2026-11-23
    note: The card now covers the RDS public snapshots check.
    cards: []
---
Trusted Advisor check results identify recommendations across six categories. Review their status and configure weekly email, check-status events, or CloudWatch alarms to notify the people or automation that will act on them.

### How it works

1. Review recommendations in all six categories: security, fault tolerance, cost optimization, performance, operational excellence and service limits. Check results use green for no problems detected, yellow for investigation recommended, and red for action recommended. The low-utilization EC2 check identifies instances for cost review; the console can filter results by resource tag.
2. Configure notifications: a weekly summary email, an EventBridge rule for check status events, or a CloudWatch metric alarm that sends to an SNS topic.
3. For scheduled custom notifications, EventBridge Scheduler can invoke Lambda to query check results through the Support API and publish to SNS.

| Security finding | Response |
|---|---|
| Open ports | Narrow sources |
| Exposed keys | Delete; investigate usage |
| Public bucket | Restrict permissions; block public access |

### Exam cues

- If the question says send quota usage notifications to Slack, think Quota Monitor for AWS, because it supports an existing Slack channel. AWS says the solution will retire in December 2026.

- If the question says monitor Kinesis shard quota usage, think the Trusted Advisor Kinesis shards per Region check, because it checks for usage above 80 percent.

- If the question says a team needs custom check status notifications, think EventBridge in US East (N. Virginia), because Trusted Advisor emits events there. Delivery is best effort.
- If the question says automate security responses, think EventBridge invoking Lambda, because check events can trigger remediation code.
- If the question says alert on a check-result metric, think a CloudWatch alarm and SNS, because Trusted Advisor publishes metrics when checks refresh.
- If the question says notify on a schedule, think EventBridge Scheduler invoking Lambda to query results and publish to SNS, because the Support API exposes check results.
- If the question says automate selection of low-usage EC2 instances by tag, think check events routed to Lambda, because the function can retrieve resource tags and apply the team's policy before acting.

### Remember

- Green: no problems detected. Yellow: investigation recommended. Red: action recommended.
| Access | Checks and tools |
| --- | --- |
| Basic Support | No automatic check updates |
| Business Support+, Enterprise Support, Unified Operations | All checks in the console and Trusted Advisor API |

- Business Support and Enterprise On-Ramp are discontinued in January 2027, but remain available in AWS GovCloud (US). Legacy Support API eligibility also applies before transition or in Regions without a current eligible plan.
- Weekly email is a summary, not an immediate event. EventBridge events are best effort.
- Service limit checks turn yellow at 80% of a quota.

> **Trap:** The weekly summary email is not a timely check status notification. Use EventBridge for status events, but remember that delivery is best effort.
