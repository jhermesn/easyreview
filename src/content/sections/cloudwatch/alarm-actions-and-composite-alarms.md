---
title: Alarm actions and composite alarms
level: associate
order: 40
facts:
  - id: metric-actions
    text: Metric alarms can trigger SNS notifications, Lambda functions, EC2 actions, Auto Scaling
      actions, and supported Systems Manager actions.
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
  - id: composite-no-ec2
    text: Composite alarms cannot perform EC2 or Auto Scaling actions.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Alarms.html#CloudWatch_Alarms
  - id: cross-account-composite
    text: Creating cross-account composite alarms is not supported.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Alarms.html#CloudWatch_Alarms
  - id: ec2-actions
    text: EC2 alarm actions include stop, terminate, reboot, and recover.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/UsingAlarmActions.html#UsingAlarmActions
  - id: ec2-recover
    text: For EC2 system status failures, use a recovery alarm on StatusCheckFailed_System;
      StatusCheckFailed_Instance is not a recovery trigger.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/UsingAlarmActions.html#AddingRecoverActions
  - id: alarm-eventbridge
    text: "CloudWatch sends alarm state-change events to Amazon EventBridge, a separate event routing service whose rules can route those events to targets."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-and-eventbridge.html#cloudwatch-and-eventbridge
  - id: ec2-stop-root
    text: "EC2 stop and start applies to EBS-backed instances."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html#lifecycle-differences
  - id: action-once
    text: Except for Auto Scaling actions, a CloudWatch alarm action runs only when the alarm changes state; it is not repeated while the alarm stays in that state.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarm-actions.html
  - id: alarm-events-builtin
    text: CloudWatch sends an event to EventBridge whenever an alarm changes state, so an EventBridge rule can react without an SNS action on the alarm.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-and-eventbridge.html
  - id: investigations
    text: CloudWatch investigations use generative AI to scan metrics, logs, traces and deployment events and suggest root-cause hypotheses; as of December 2026 AWS points to AWS Ops Agent for an improved experience.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Investigations.html
  - id: investigation-action
    text: An alarm starts or adds to a CloudWatch investigation when its actions include the ARN of an investigation group.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Investigations-configure-alarms.html
  - id: investigation-dedupe
    text: Alarms whose investigation group ARN ends with the same DEDUPE_STRING value feed one investigation instead of creating separate ones.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Investigations-configure-alarms.html
cards:
  - id: cloudwatch-010
    q: Several related CloudWatch alarms page the same team. Which alarm type can combine their
      conditions into one notification?
    a: A composite alarm. Its rule tests the states of other alarms with operators such as AND, OR, and
      NOT, so the team can notify from the combined condition.
    facts:
      - composite-rule
      - composite-operators
      - composite-actions
  - id: cloudwatch-011
    q: Can a CloudWatch composite alarm recover an EC2 instance or execute an Auto Scaling policy?
    a: No. Use a metric alarm for EC2 or Auto Scaling actions. A composite can notify SNS, invoke
      Lambda, use supported Systems Manager actions, or start an investigation.
    trap: true
    facts:
      - composite-no-ec2
      - composite-actions
  - id: cloudwatch-027
    q: A team needs one notification from related CloudWatch alarms and automatic EC2 recovery. How
      should it configure actions?
    a: Use a composite alarm for the combined notification and a metric alarm for EC2 recovery.
      Composite alarms cannot perform the recovery action.
    trap: true
    facts:
      - composite-actions
      - composite-no-ec2
      - ec2-actions
  - id: cloudwatch-034
    q: What can react automatically to a CloudWatch alarm state change?
    a: Configure alarm actions such as SNS, Lambda, EC2, Auto Scaling, or Systems Manager. An
      EventBridge rule can also route the state-change event. Use StatusCheckFailed_System for a
      system-failure recovery alarm.
    facts:
      - metric-actions
      - alarm-eventbridge
      - ec2-recover
  - id: cloudwatch-196
    q: "An application needs to route Amazon CloudWatch alarm state changes to an event-driven workflow. Which separate AWS service receives those events?"
    a: "Amazon EventBridge. Rules can match the alarm state-change events and route them to targets."
    facts: [alarm-eventbridge]
  - id: cloudwatch-275
    q: A CloudWatch alarm sent one Amazon SNS message and has stayed in ALARM for six hours. Why did no reminder arrive?
    a: "SNS actions run only when the alarm changes state.\nAuto Scaling actions are the exception."
    trap: true
    facts: [action-once]
  - id: cloudwatch-277
    q: A CloudWatch alarm should open an AI-assisted root cause investigation by itself. What do you add to the alarm?
    a: The ARN of a CloudWatch investigations group as an alarm action.
    facts: [investigation-action, investigations]
  - id: cloudwatch-278
    q: Five CloudWatch alarms fire for one failure and create five investigations. How can they share one?
    a: Add the same `DEDUPE_STRING` to the investigation group ARN in each alarm action.
    facts: [investigation-dedupe]
revised:
  - date: 2026-12-17
    note: "Clarified that Amazon EventBridge is a separate service receiving CloudWatch alarm state changes."
    cards: []
---
CloudWatch alarm actions turn a detected condition into a notification or response. A composite alarm combines other alarms so related symptoms can produce a single notification.

### How it works

1. Create metric alarms for the measurements that indicate trouble. Attach direct responses where needed.
2. Create a composite rule such as `ALARM("cpu") AND ALARM("errors")`. It reads child alarm states, not metric values.
3. Notify from the composite when the combined condition holds. Use SNS, a message delivery service, or another supported action.
4. Keep EC2 and Auto Scaling actions on metric alarms. CloudWatch sends alarm state-change events to Amazon EventBridge, a separate event routing service. EventBridge rules can route those events to automation.

| Action | Metric alarm | Composite alarm |
| --- | --- | --- |
| SNS notification or Lambda function | Supported | Supported |
| Systems Manager action | Supported | Supported |
| EC2 stop, terminate, reboot, or recover | Supported | Not supported |
| Auto Scaling action | Supported | Not supported |

### Exam cues

- If the question says several related alarms cause duplicate paging, think a composite condition, because it combines child states before notifying.
- If the question says one combined alert and EC2 recovery, think separate composite and metric actions, because a composite cannot recover EC2.
- If the question says the EC2 host has a system status failure, think recovery with `StatusCheckFailed_System`, because recovery addresses underlying host impairment.
- If the question says an alarm notified once and then went quiet while the problem lasted, think state transitions, because SNS actions do not repeat in the same state.
- If the question says an alarm should start an AI-assisted investigation, think an investigation group ARN as the action, because CloudWatch investigations then collect related telemetry.

### Remember

- Composite rules use AND, OR, NOT and state tests ALARM, OK, INSUFFICIENT_DATA.
- Cross-account composite alarm creation is unsupported.
- Alarm state changes reach EventBridge with no action configured on the alarm.

> **Trap:** A composite alarm that invokes Lambda does not gain a native EC2 recovery action. Put the native recovery action on the metric alarm.
