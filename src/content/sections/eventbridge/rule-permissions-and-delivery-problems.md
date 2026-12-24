---
title: Why an EventBridge rule does not reach its target
level: associate
order: 25
facts:
  - id: match-metric
    text: "MatchedEvents counts the events that matched a rule, and TriggeredRules counts rules that ran."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-monitoring.html#eb-metrics
  - id: failed-metric
    text: "FailedInvocations counts target invocations that failed permanently. It does not include attempts that succeeded on a retry, and it does not appear while it is zero."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-monitoring.html#eb-metrics
  - id: pattern-test
    text: "To check a pattern against an event, use the TestEventPattern action or the Sandbox in the EventBridge console."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-troubleshooting.html#eb-rule-does-not-match
  - id: lambda-permission
    text: "A rule can invoke a Lambda function through a resource policy on the function that allows events.amazonaws.com, limited to the ARN of the rule. The policy is not needed when the target has an execution role with lambda:InvokeFunction."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-use-resource-based.html#eb-lambda-permissions
  - id: state-machine-role
    text: "A rule that starts a Step Functions state machine needs a target role whose policy allows states:StartExecution on it."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-events-iam-roles.html#eb-target-permissions-step-functions
  - id: logs-target
    text: "A rule can write events to a CloudWatch Logs log group. The permission comes from a resource policy of CloudWatch Logs, and the target must not have a role."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-use-resource-based.html#eb-cloudwatchlogs-permissions
  - id: other-account-bus
    text: "To send events to a bus in another account, the policy of the receiving bus must allow the sender. A target created after March 2, 2023 also needs an IAM role in the sending account."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-account.html#eb-receiving-events-from-another-account
  - id: api-gateway-target
    text: "A rule can call an API Gateway endpoint if it is edge-optimized or Regional. Private endpoints are not supported."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-api-gateway-target.html
  - id: email-confirm
    text: "An email address subscribed to an SNS topic gets messages only after someone confirms the subscription."
    source: https://docs.aws.amazon.com/sns/latest/dg/sns-email-notifications.html#create-subscribe-endpoint-to-topic-console
  - id: instance-state-email
    text: "To get an email when an EC2 instance changes state, use a rule for EC2 Instance State-change Notification with an SNS topic as the target."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-events-eventbridge-example.html
  - id: api-audit
    text: "CloudTrail records the API calls made to EventBridge, such as changes to rules. By default it does not log data events, such as publishing events to a bus, and it redacts the event detail when you turn them on."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/logging-using-cloudtrail.html
cards:
  - id: eventbridge-102
    q: "An EventBridge rule should start a Lambda function, and nothing runs. MatchedEvents rises and FailedInvocations rises too. Where is the problem?"
    a: "At the target, not in the pattern.\nThe rule matches events, but the call fails. Check the permission to invoke the function and that the function exists."
    facts: [match-metric, failed-metric, lambda-permission]
  - id: eventbridge-085
    q: "An EventBridge rule never runs, and MatchedEvents stays at zero although the service sends events. What do you check first?"
    a: "The event pattern.\nCompare it with a real event through `TestEventPattern` or the Sandbox. To capture a full event, send a broader temporary rule to a CloudWatch Logs log group."
    facts: [match-metric, pattern-test, logs-target]
  - id: eventbridge-086
    q: "How do you let one EventBridge rule, and no other rule, invoke a Lambda function through a resource policy?"
    a: "Allow `lambda:InvokeFunction` for `events.amazonaws.com` with the ARN of the rule in `aws:SourceArn`.\nWithout the condition, other rules could use the same permission."
    facts: [lambda-permission]
  - id: eventbridge-087
    q: "An EventBridge rule matches, but its Step Functions state machine does not start. What must the target role allow?"
    a: "`states:StartExecution` on that state machine.\nThe role must also trust EventBridge, so that the service can assume it."
    facts: [state-machine-role]
  - id: eventbridge-088
    q: "A rule in account A sends events to an EventBridge bus in account B, and nothing arrives. Which two permissions do you check?"
    a: "- Account B: the policy of the bus allows account A.\n- Account A: the target has a role that may put events on that bus."
    facts: [other-account-bus]
  - id: eventbridge-089
    q: "An EventBridge rule with an SNS target matches EC2 state changes, but the email address gets nothing. The topic has the right policy. What is a likely cause?"
    a: "The email subscription was never confirmed.\nSNS sends nothing to an address until the owner confirms it."
    trap: true
    facts: [email-confirm, instance-state-email]
  - id: eventbridge-090
    q: "Can an EventBridge rule call an API that exists only on a private API Gateway endpoint as an API Gateway target?"
    a: "No. Only Regional and edge-optimized endpoints are supported."
    trap: true
    facts: [api-gateway-target]
  - id: eventbridge-091
    q: "A team must keep a copy of every event that an EventBridge rule handled. Does CloudTrail do this?"
    a: "No. CloudTrail records calls to the EventBridge API, such as who changed a rule.\nAdd a CloudWatch Logs target to the rule, or use an archive."
    trap: true
    facts: [api-audit, logs-target]
---

When an EventBridge rule seems to do nothing, first split the problem in two: did the rule match the event, and could it call the target? Metrics answer both questions.

### How it works

1. Look at `MatchedEvents` for the rule. Zero means that the pattern or the event source is wrong.
2. If it matches, look at `FailedInvocations`. A value above zero points to the target or its permission.
3. Fix the permission in the place that the target type uses.

| Target | Where the permission is |
| --- | --- |
| Lambda | Resource policy of the function, or a target role |
| CloudWatch Logs | Resource policy of CloudWatch Logs, no role |
| Step Functions | Target role with `states:StartExecution` |
| Bus in another account | Policy of the receiving bus and a target role |

### Exam cues

- If the question says the rule matches but the target does not run, think permissions, because the pattern already works.
- If the question says no match, think `TestEventPattern` or a temporary rule that writes to CloudWatch Logs, because you need to compare the pattern with a real event.
- If the question says a notification by email when an instance stops, think a state-change rule with an SNS topic, because no code is needed.

### Remember

- `MatchedEvents`: the pattern. `FailedInvocations`: the target.
- Private API Gateway endpoints cannot be API Gateway targets.

> **Trap:** `FailedInvocations` is not sent while it is zero, so a missing metric is not an error.
