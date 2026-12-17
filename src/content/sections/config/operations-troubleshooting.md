---
title: Config operations and troubleshooting
level: associate
order: 90
facts:
  - id: periodic-frequencies
    text: "A periodic custom Config rule can run every 1, 3, 6, 12 or 24 hours."
    source: https://docs.aws.amazon.com/config/latest/APIReference/API_SourceDetail.html#config-Type-SourceDetail-MaximumExecutionFrequency
  - id: volume-transient
    text: "The AWS Config ec2-volume-inuse-check rule can briefly report NON_COMPLIANT after an EC2 lifecycle event and corrects itself after state propagation and reevaluation."
    source: https://docs.aws.amazon.com/config/latest/developerguide/ec2-volume-inuse-check.html
cards:
  - id: config-073
    q: "An AWS Config custom rule must reevaluate compliance daily. How should the operator schedule it?"
    a: "Configure a periodic custom rule with a 24-hour evaluation interval."
    facts: [periodic-frequencies]
  - id: config-080
    q: "An AWS Config ec2-volume-inuse-check result briefly becomes NON_COMPLIANT after an EC2 instance terminates. What can explain it?"
    a: "The result can be transient while EC2 state propagates. AWS Config reevaluates the volume and corrects the result."
    facts: [volume-transient]
---
AWS Config operations include selecting a periodic custom rule's frequency and interpreting temporary volume compliance results after EC2 lifecycle events.

### How it works

1. Choose a supported frequency for a periodic custom rule: every 1, 3, 6, 12 or 24 hours.
2. When ec2-volume-inuse-check briefly reports NON_COMPLIANT after an EC2 lifecycle event, account for state propagation.
3. Config reevaluates the volume and corrects the transient result after the state propagates.

### Exam cues

- If the question says schedule a periodic custom Config rule, think 1, 3, 6, 12 or 24 hours, because those are the supported intervals.
- If the question says ec2-volume-inuse-check briefly reports noncompliance after an EC2 lifecycle event, think propagation and reevaluation, because the result can correct itself.

### Remember

- Periodic custom rule intervals are 1, 3, 6, 12 or 24 hours.
- A volume rule result can be transient after an EC2 lifecycle event.

> **Trap:** A brief NON_COMPLIANT volume result after an EC2 lifecycle event can reflect state propagation; Config corrects that transient result on reevaluation.
