---
title: "PLACEHOLDER guardduty/operations-in-depth-2"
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
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
