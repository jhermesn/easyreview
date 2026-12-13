---
title: Fleet monitoring with alarms, dashboards and automated remediation
level: associate
order: 150
facts:
  - id: agent-ec2
    text: On EC2 and on-premises servers, the CloudWatch agent gathers guest operating system metrics and logs.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Install-CloudWatch-Agent.html#Install-CloudWatch-Agent
  - id: agent-memory
    text: Use the CloudWatch agent to collect guest memory and disk space metrics beyond EC2 basic monitoring.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Install-CloudWatch-Agent.html#Install-CloudWatch-Agent
  - id: container-telemetry
    text: Container Insights collects and summarizes metrics and logs for container workloads, including ECS and EKS.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContainerInsights.html#ContainerInsights
  - id: ecs-host-agent
    text: For ECS hosted on EC2, deploy the CloudWatch agent as a daemon service to collect host metrics.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/deploy-container-insights-ECS-instancelevel.html#deploy-container-insights-ECS-instancelevel-taskdefinition
  - id: alarm-states
    text: A metric alarm has OK, ALARM, and INSUFFICIENT_DATA states.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarm-evaluation.html#alarm-states
  - id: missing-range
    text: The default missing-data option is missing; an entirely missing evaluation range yields INSUFFICIENT_DATA.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html#alarms-and-missing-data
  - id: agent-log-check
    text: When CloudWatch agent data is missing, compare the configured Region and log group with the destination being viewed in the console.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/troubleshooting-CloudWatch-Agent.html#troubleshooting-CloudWatch-Agent-data-not-appearing
  - id: metric-actions
    text: Metric alarms can trigger SNS notifications, Lambda functions, EC2 actions, Auto Scaling actions, and supported Systems Manager actions.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Alarms.html#CloudWatch_Alarms
  - id: composite-rule
    text: A composite alarm evaluates states of other alarms rather than metric values.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Create_Composite_Alarm.html#Create_Composite_Alarm
  - id: composite-operators
    text: Composite rules use ALARM, OK, and INSUFFICIENT_DATA tests with AND, OR, NOT, and parentheses.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Create_Composite_Alarm.html#Create_Composite_Alarm
  - id: composite-actions
    text: Composite alarms support SNS, Lambda, Systems Manager actions, and CloudWatch investigations.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Create_Composite_Alarm.html#Create_Composite_Alarm
  - id: alarm-eventbridge
    text: CloudWatch sends alarm state-change events to EventBridge, where rules can route them to targets.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-and-eventbridge.html#cloudwatch-and-eventbridge
  - id: dashboard-purpose
    text: CloudWatch dashboards combine selected metric and alarm views across Regions.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Dashboards.html#CloudWatch_Dashboards
  - id: dashboard-cross-account
    text: The cross-account cross-Region console supports dashboards combining metrics from multiple accounts and Regions.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Cross-Account-Cross-Region.html#Cross-Account-Cross-Region
  - id: dashboard-sharing-role
    text: Configure CloudWatch-CrossAccountSharingRole in sharing accounts for cross-account cross-Region console access.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Cross-Account-Cross-Region.html#setup_sharing_account
  - id: automation-runbook
    text: Automation runbooks orchestrate maintenance and deployment actions, including calls to AWS APIs and actions on managed nodes.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/documents.html#what-are-document-types
  - id: aws-runbook
    text: AWS-ResizeInstance changes the instance type of an EC2 instance.
    source: https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-aws-resizeinstance.html#automation-aws-resizeinstance
  - id: custom-runbook
    text: Custom Automation runbooks can be authored as JSON or YAML.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-documents.html
  - id: approval-step
    text: aws:approve pauses a runbook until designated principals approve or reject the step.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-action-approve.html#automation-action-approve
  - id: config-pack
    text: A conformance pack bundles AWS Config rules with their remediation actions, and you deploy and manage the bundle as one unit.
    source: https://docs.aws.amazon.com/config/latest/developerguide/conformance-packs.html#conformance-packs
  - id: config-automatic
    text: Automatic remediation starts configured corrective actions for resources reported as noncompliant.
    source: https://docs.aws.amazon.com/config/latest/developerguide/setup-autoremediation.html#setup-autoremediation
  - id: config-runbook
    text: Config remediation runs a managed or custom Systems Manager Automation document defining the corrective actions.
    source: https://docs.aws.amazon.com/config/latest/developerguide/remediation.html#remediation
  - id: config-role
    text: Automatic Config remediation requires a value for AutomationAssumeRole.
    source: https://docs.aws.amazon.com/config/latest/APIReference/API_PutRemediationConfigurations.html
  - id: config-resource
    text: A remediation parameter can use a static value or dynamically receive the noncompliant resource ID.
    source: https://docs.aws.amazon.com/config/latest/developerguide/setup-autoremediation.html#setup-autoremediation
  - id: security-findings
    text: BatchImportFindings and BatchUpdateFindings can generate Security Hub Findings - Imported events with source aws.securityhub.
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-cwe-all-findings.html#securityhub-cwe-all-findings
  - id: security-event-targets
    text: EventBridge patterns filter finding attributes and invoke targets such as Lambda functions and SNS topics.
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-cwe-all-findings.html#securityhub-cwe-all-findings
  - id: event-start-automation
    text: EventBridge can start Automation by targeting a runbook when a rule matches an event.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/running-automations-event-bridge.html
  - id: automation-failure-events
    text: Automation execution status changes are sent to EventBridge, so a rule on Failed or TimedOut can notify an SNS topic.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/monitoring-eventbridge-events.html
diagrams:
  - id: fleet-monitoring-remediation
    title: Fleet signals drive alarms, operator views and automated fixes
    width: 1400
    height: 1160
    groups:
      - { label: Region, x: 20, y: 20, w: 1360, h: 1120, tone: neutral, icon: group-region }
      - { label: Workload account, x: 40, y: 70, w: 830, h: 1060, tone: neutral, icon: group-aws-account }
      - { label: Monitor account, x: 900, y: 70, w: 450, h: 1060, tone: mgmt, icon: group-aws-account }
      - { label: VPC, x: 60, y: 120, w: 340, h: 340, tone: network }
    nodes:
      - { id: ec2, label: EC2 fleet, sub: guest metrics + logs, x: 75, y: 170, w: 140, h: 86, tone: compute, icon: res-ec2-instance }
      - { id: ecs, label: ECS fleet, sub: hosted on EC2, x: 235, y: 170, w: 120, h: 86, tone: compute, icon: elastic-container-service }
      - { id: agent, label: CloudWatch agent, sub: host collection, x: 130, y: 330, w: 160, h: 86, tone: mgmt, icon: cloudwatch }
      - { id: telemetry, label: CloudWatch data, sub: metrics + logs, x: 420, y: 300, w: 170, h: 86, tone: mgmt, icon: cloudwatch }
      - { id: share, label: Share role, sub: cross-account access, x: 650, y: 150, w: 180, h: 86, tone: security, icon: res-identity-access-management-role }
      - { id: dashboard, label: Dashboard, sub: shared metrics, x: 1040, y: 150, w: 180, h: 86, tone: mgmt, icon: cloudwatch, info: "The cross-account cross-Region console can combine metrics from multiple accounts and Regions." }
      - { id: alarm, label: Metric alarm, sub: alarm states, x: 650, y: 300, w: 180, h: 86, tone: mgmt, icon: cloudwatch }
      - { id: composite, label: Composite alarm, sub: combine states, x: 650, y: 520, w: 180, h: 86, tone: mgmt, icon: cloudwatch }
      - { id: sns, label: SNS topic, sub: operator notice, x: 420, y: 450, w: 170, h: 86, tone: integration, icon: res-simple-notification-service-topic }
      - { id: events, label: EventBridge, sub: state + finding rules, x: 350, y: 780, w: 170, h: 86, tone: integration, icon: eventbridge }
      - { id: failrule, label: Failure rule, sub: Failed + TimedOut, x: 650, y: 650, w: 180, h: 86, tone: integration, icon: res-eventbridge-rule }
      - { id: pack, label: Config pack, sub: rules + fixes, x: 80, y: 930, w: 170, h: 86, tone: mgmt, icon: config }
      - { id: rule, label: Config rule, sub: noncompliance, x: 300, y: 930, w: 170, h: 86, tone: mgmt, icon: config }
      - { id: finding, label: Security Hub, sub: finding, x: 80, y: 750, w: 170, h: 86, tone: security, icon: security-hub }
      - { id: automation, label: Runbooks, sub: AWS + custom, x: 650, y: 780, w: 180, h: 86, tone: mgmt, icon: res-systems-manager-automation, info: "Systems Manager Automation runbooks can include an aws:approve step that pauses until designated principals approve or reject it." }
    edges:
      - { from: ec2, to: agent, step: 1 }
      - { from: ecs, to: agent, step: 1 }
      - { from: agent, to: telemetry, step: 2 }
      - { from: telemetry, to: alarm, step: 3 }
      - { from: alarm, to: sns, step: 4 }
      - { from: composite, to: sns, step: 4 }
      - { from: alarm, to: events, step: 5, dashed: true }
      - { from: composite, to: events, step: 5, dashed: true }
      - { from: events, to: automation, step: 6 }
      - { from: share, to: dashboard, step: 7 }
      - { from: pack, to: rule, step: 8 }
      - { from: rule, to: automation, step: 9 }
      - { from: finding, to: events, step: 10 }
      - { from: automation, to: failrule, step: 11, dashed: true }
      - { from: failrule, to: sns, step: 11, dashed: true }
    steps:
      - "The EC2 fleet uses the CloudWatch agent for guest operating system metrics and logs. ECS on EC2 can run the agent as a daemon for host metrics."
      - "The agent collects guest metrics and logs; Container Insights collects and summarizes container metrics and logs."
      - "Metric alarms have OK, ALARM, and INSUFFICIENT_DATA states. The default missing-data option is missing; an entirely missing evaluation range yields INSUFFICIENT_DATA. When agent data is missing, compare the configured Region and log group with the destination being viewed."
      - "Metric alarms can trigger SNS notifications. Composite alarms evaluate other alarm states and support SNS actions."
      - "CloudWatch sends alarm state-change events to EventBridge, where rules can route them to targets."
      - "A matching EventBridge rule starts a Systems Manager Automation runbook."
      - "The workload account configures CloudWatch-CrossAccountSharingRole, and the monitoring account dashboard combines metrics across accounts and Regions."
      - "An AWS Config conformance pack bundles Config rules with remediation actions."
      - "When a Config rule reports noncompliance, automatic remediation runs a managed or custom Systems Manager Automation document with its AutomationAssumeRole and resource parameters."
      - "Security Hub finding events reach EventBridge, where a matching rule can target a runbook."
      - "If Automation ends Failed or TimedOut, its status event matches an EventBridge failure rule that notifies the operator through SNS."
    facts: [agent-ec2, agent-memory, container-telemetry, ecs-host-agent, alarm-states, missing-range, agent-log-check, metric-actions, composite-rule, composite-operators, composite-actions, alarm-eventbridge, dashboard-purpose, dashboard-cross-account, dashboard-sharing-role, automation-runbook, aws-runbook, custom-runbook, approval-step, config-pack, config-automatic, config-runbook, config-role, config-resource, security-findings, security-event-targets, event-start-automation, automation-failure-events]
cards:
  - id: reference-architectures-278
    q: An EC2 fleet needs guest memory, disk-space metrics, and operating system logs in CloudWatch. Which agent collects them?
    a: "Use the **CloudWatch agent** to collect guest operating system metrics and logs, including memory and disk-space metrics."
    facts: [agent-ec2, agent-memory]
  - id: reference-architectures-279
    q: An ECS cluster runs on EC2 and needs host metrics plus container workload telemetry in CloudWatch. Which collection setup fits?
    a: "Run the CloudWatch agent as a daemon service for ECS host metrics, and use **Container Insights** for container workload metrics and logs."
    facts: [ecs-host-agent, container-telemetry]
  - id: reference-architectures-280
    q: Which CloudWatch alarm evaluates the states of other alarms and can use an SNS action?
    a: "A **composite alarm** evaluates states of other alarms, and SNS is one of its supported actions."
    facts: [composite-rule, composite-operators, composite-actions]
  - id: reference-architectures-281
    q: A CloudWatch alarm state change should start a Systems Manager Automation runbook only when an EventBridge rule matches it. What should the team connect?
    a: "Route the alarm state-change event to an **EventBridge rule** and target the Systems Manager Automation runbook."
    facts: [alarm-eventbridge, event-start-automation]
  - id: reference-architectures-282
    q: A monitoring account needs one CloudWatch dashboard combining metrics from several accounts and Regions. Which console sharing setup fits?
    a: "Use the cross-account cross-Region console and configure **CloudWatch-CrossAccountSharingRole** in each sharing account."
    facts: [dashboard-purpose, dashboard-cross-account, dashboard-sharing-role]
  - id: reference-architectures-283
    q: What state results when an alarm's entire evaluation range is missing, and what is the default missing-data option?
    a: "An entirely missing evaluation range yields **INSUFFICIENT_DATA**; the default missing-data option is `missing`. Compare the agent's configured Region and log group with the destination being viewed when its data is missing."
    trap: true
    facts: [missing-range, agent-log-check, alarm-states]
  - id: reference-architectures-284
    q: AWS Config must detect noncompliant fleet resources and automatically apply fixes using Systems Manager Automation. How should the team package and configure the response?
    a: "Bundle Config rules and remediation actions in a **conformance pack**, then configure automatic remediation to run a managed or custom Automation document with an AutomationAssumeRole."
    facts: [config-pack, config-automatic, config-runbook, config-role]
  - id: reference-architectures-285
    q: An AWS Config rule is set to remediate noncompliant resources automatically with a Systems Manager Automation runbook. What must the remediation configuration supply so the corrective action can run?
    a: "An **IAM role for the Automation runbook to assume**. Automatic remediation requires it."
    facts: [config-role]
  - id: reference-architectures-286
    q: A Security Hub finding should trigger an automated Systems Manager remediation only when its EventBridge pattern matches. Which path fits?
    a: "Route the Security Hub imported finding event to an **EventBridge rule** and target a Systems Manager Automation runbook."
    facts: [security-findings, security-event-targets, event-start-automation]
  - id: reference-architectures-287
    q: A Systems Manager Automation runbook that remediates production EC2 instances must wait until a designated approver accepts or rejects the change. What does the runbook need?
    a: "An **approval step**, which pauses the runbook until designated principals approve or reject it."
    facts: [approval-step, automation-runbook]
  - id: reference-architectures-288
    q: A Systems Manager Automation runbook fails, and the on-call operator must receive a notification. Which event path fits?
    a: "Match the Automation **Failed** or **TimedOut** status event in EventBridge and notify an SNS topic."
    facts: [automation-failure-events]
  - id: reference-architectures-289
    q: An operator must change an EC2 instance's type through Systems Manager Automation. Does the team have to write its own runbook?
    a: "No. An **AWS-owned runbook** already changes an EC2 instance's type. Write a custom runbook only when no AWS-owned one fits."
    facts: [aws-runbook, custom-runbook]
revised:
  - date: 2026-12-13
    note: "The remediation role card now asks what the role is for instead of its parameter name."
    cards: [reference-architectures-285]
---
A fleet monitoring design brings together host and container collection, alarm states, shared dashboards, and automated remediation. Treat it as a loop: collect, observe alarm states, share a view, remediate, and watch the runbook's execution status.

### How it works

1. The CloudWatch agent gathers guest metrics and logs on EC2. For ECS hosted on EC2, run the agent as a daemon service for host metrics; Container Insights collects and summarizes container metrics and logs.
2. Metric alarms have `OK`, `ALARM`, and `INSUFFICIENT_DATA` states. Composite alarms evaluate the states of other alarms and support SNS actions; CloudWatch sends alarm state-change events to EventBridge, where rules can route them to targets.
3. The default missing-data option is `missing`; an entirely missing evaluation range yields `INSUFFICIENT_DATA`. When CloudWatch agent data is missing, compare the configured Region and log group with the destination being viewed.
4. Configure cross-account dashboard sharing with `CloudWatch-CrossAccountSharingRole` in the sharing account. The monitoring account can combine metrics from multiple accounts and Regions.
5. Use AWS Config rules in a conformance pack to bundle compliance checks and fixes. Automatic remediation runs a managed or custom Systems Manager Automation document and needs `AutomationAssumeRole`.
6. Route matching Security Hub finding events through EventBridge to a remediation runbook. Use an approval step (`aws:approve`) that pauses until designated principals approve or reject it.
7. Route Automation `Failed` or `TimedOut` status events through EventBridge to SNS so the operator is notified when a runbook does not complete.

| Need | Choose | When |
|---|---|---|
| Guest metrics and logs from EC2 | CloudWatch agent | The fleet needs operating system data such as memory and disk space |
| Host and container telemetry for ECS on EC2 | CloudWatch agent daemon and Container Insights | Operators need host metrics and container workload metrics and logs |
| Evaluating related alarm states | Composite alarm, with SNS as a supported action | Alarm logic depends on the states of multiple alarms |
| Metrics across accounts and Regions | CloudWatch cross-account cross-Region console | A monitoring account needs a shared dashboard view |
| Automatic compliance correction | Config conformance pack and Systems Manager Automation | Rules and remediation actions are managed as a package |
| Finding-driven remediation | Security Hub, EventBridge, and an Automation runbook | A matching imported finding should start a response |
| Human gate before a runbook action | `aws:approve` | Designated principals must approve or reject the step |

### Exam cues

- If the question says EC2 guest memory or disk metrics and logs, think CloudWatch agent, because EC2 basic monitoring does not provide those guest measurements.
- If the question says an ECS cluster runs on EC2, think a CloudWatch agent daemon for host metrics and Container Insights for container workload telemetry.
- If the question says an alarm should evaluate the states of other alarms, think composite alarm, because it evaluates other alarm states.
- If the question says one CloudWatch dashboard must combine metrics across accounts and Regions, think the cross-account cross-Region console and sharing roles.
- If the question says automatically correct AWS Config noncompliance, think a conformance pack with Systems Manager Automation remediation and the required Automation role value (`AutomationAssumeRole`).
- If the question says remediate selected Security Hub finding types, think an EventBridge pattern that targets a Systems Manager Automation runbook.
- If the question says designated principals must approve or reject before a runbook continues, think an approval step (`aws:approve`) that pauses for their decision.
- If the question says operators must know that remediation failed, think an EventBridge rule on Automation `Failed` or `TimedOut` events and an SNS notification.

### Remember

- Metric alarms have `OK`, `ALARM`, and `INSUFFICIENT_DATA` states.
- The default missing-data setting is `missing`; a completely absent evaluation range yields `INSUFFICIENT_DATA`.
- Composite alarms evaluate other alarms' states, not metric values.
- Automatic Config remediation requires an Automation role value; the parameter is `AutomationAssumeRole`.
- AWS-ResizeInstance changes an EC2 instance type; custom Automation runbooks can be authored in JSON or YAML.

> **Trap:** An entirely missing evaluation range yields `INSUFFICIENT_DATA`. When CloudWatch agent data is missing, compare the configured Region and log group with the destination being viewed.

> **Trap:** Config can report noncompliance without running an automatic fix if the remediation is not configured with `AutomationAssumeRole`.
