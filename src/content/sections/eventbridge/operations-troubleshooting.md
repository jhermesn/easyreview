---
title: EventBridge operations and troubleshooting
level: associate
order: 80
facts:
  - id: scheduled-rate-minimum
    text: An EventBridge scheduled rule can repeat on a rate expression, with one minute as its shortest interval.
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-create-rule-schedule.html#eb-create-rule-schedule
  - id: scheduled-rules-legacy
    text: AWS recommends EventBridge Scheduler for scheduled target invocations; scheduled rules remain a legacy feature.
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-create-rule-schedule.html#eb-create-rule-schedule
  - id: snapshot-direct-target
    text: EventBridge rules can invoke the EBS CreateSnapshot API as a built-in target without a Lambda function.
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-targets.html#eb-console-targets
cards:
  - id: eventbridge-059
    q: An existing Amazon EventBridge scheduled rule must invoke a target at a regular interval. Which expression applies, and what is the shortest supported interval?
    a: Use a rate expression with an interval of at least one minute. AWS recommends Scheduler for new scheduled invocations.
    facts: [scheduled-rate-minimum, scheduled-rules-legacy]
  - id: eventbridge-060
    q: An existing Amazon EventBridge scheduled rule must create EBS snapshots periodically. Does the operator need to add Lambda just to call CreateSnapshot?
    a: No. Select the built-in EBS CreateSnapshot target for the rule.
    trap: true
    facts: [snapshot-direct-target]
---
Amazon EventBridge scheduled rules invoke targets periodically. Operators maintaining these legacy rules can use a built-in target for EBS snapshot creation.

### How it works

1. Set a rate expression for a recurring interval of at least one minute.
2. For an EBS snapshot action, select the built-in CreateSnapshot target.
3. Use EventBridge Scheduler for new scheduled target invocations, as AWS recommends.

### Exam cues

- If the question says maintain a recurring EventBridge scheduled rule, think a rate expression, because it defines a regular interval with a one-minute minimum.
- If the question says an existing scheduled rule must create an EBS snapshot, think the built-in CreateSnapshot target, because the rule can invoke that API directly.

### Remember

- Scheduled rule minimum interval: one minute.
- Scheduled rules are a legacy feature; AWS recommends Scheduler.

> **Trap:** A Lambda function is not required merely to connect a scheduled rule to the built-in EBS CreateSnapshot target.
