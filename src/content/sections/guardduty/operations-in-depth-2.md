---
title: "Finding types, severity, and active defense"
level: professional
order: 40
facts:
  - id: active-threat-defense
    text: AWS Network Firewall can use its AttackInfrastructure active threat defense managed rule group to block threats associated with certain GuardDuty findings.
    source: https://docs.aws.amazon.com/network-firewall/latest/developerguide/nwfw-atd-guardduty-use-case.html
  - id: severity
    text: Finding severity ranges from 1.0 to 10.0, with higher values indicating greater risk.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings-severity.html
  - id: iam-anomaly-types
    text: GuardDuty has distinct anomalous IAM behavior finding types for activities including credential access, discovery and defense evasion.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_finding-types-iam.html
cards:
  - id: guardduty-035
    q: How can AWS Network Firewall block threats associated with certain Amazon GuardDuty findings?
    a: Use the AttackInfrastructure active threat defense managed rule group in the firewall policy.
    facts: [active-threat-defense]
  - id: guardduty-012
    q: What does the severity score of an Amazon GuardDuty finding indicate?
    a: Severity ranges from 1.0 to 10.0, with higher scores indicating greater risk.
    facts: [severity]
  - id: guardduty-036
    q: How does Amazon GuardDuty distinguish anomalous IAM activity across different attack tactics?
    a: It uses separate finding types, including credential access, discovery and defense evasion.
    facts: [iam-anomaly-types]
revised:
  - date: 2026-11-23
    note: The GuardDuty cards now cover severity scores and standalone Malware Protection for S3.
    cards: [guardduty-012]
---
Amazon GuardDuty assigns each finding a severity score, classifies anomalous IAM activity by attack tactic, and pairs with AWS Network Firewall to block threats associated with certain findings.

### How it works

1. GuardDuty assigns each finding a severity score from 1.0 to 10.0, with higher values indicating greater risk.
2. For anomalous IAM behavior, GuardDuty uses distinct finding types for activities including credential access, discovery, and defense evasion.
3. To block threats associated with certain GuardDuty findings, add the `AttackInfrastructure` active threat defense managed rule group to an AWS Network Firewall policy.

### Exam cues

- If the question says block threats associated with GuardDuty findings using AWS Network Firewall, think the `AttackInfrastructure` active threat defense managed rule group, because it can be added to a firewall policy to block those threats.
- If the question says assess or prioritize GuardDuty findings by risk, think the 1.0 to 10.0 severity score, because higher values indicate greater risk.
- If the question says distinguish anomalous IAM activity across attack tactics, think separate GuardDuty IAM finding types, because credential access, discovery, and defense evasion have distinct finding types.

### Remember

- Finding severity ranges from 1.0 to 10.0, with higher values indicating greater risk.
- Anomalous IAM behavior has distinct finding types for activities including credential access, discovery, and defense evasion.
- AWS Network Firewall uses its `AttackInfrastructure` active threat defense managed rule group to block threats associated with certain GuardDuty findings.

> **Trap:** GuardDuty does not group all anomalous IAM activity under one generic finding type, and GuardDuty itself does not block traffic; use distinct IAM finding types to identify tactics and AWS Network Firewall's `AttackInfrastructure` managed rule group to block associated threats.
