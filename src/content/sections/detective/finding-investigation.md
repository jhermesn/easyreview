---
title: Finding investigation
level: associate
order: 10
facts:
  - id: purpose
    text: Amazon Detective helps investigate security findings and suspicious activity to identify their root cause.
    source: https://docs.aws.amazon.com/detective/latest/userguide/what-is-detective.html#what-is-detective
  - id: core-sources
    text: Detective core sources include CloudTrail logs, VPC Flow Logs and GuardDuty findings for accounts enrolled in GuardDuty.
    source: https://docs.aws.amazon.com/detective/latest/userguide/detective-source-data-about.html#source-data-types
  - id: separate-streams
    text: Detective uses independent streams of CloudTrail and VPC flow log events without using existing logging configurations.
    source: https://docs.aws.amazon.com/detective/latest/userguide/detective-source-data-about.html#source-data-types
  - id: security-findings
    text: AWS security findings is an optional source package that ingests Security Hub CSPM findings into Detective.
    source: https://docs.aws.amazon.com/detective/latest/userguide/detective-source-data-about.html#source-data-types-optional
  - id: security-findings-default
    text: The AWS security findings package is enabled by default for new behavior graphs created after May 16, 2023.
    source: https://docs.aws.amazon.com/detective/latest/userguide/source-data-types-asff.html#source-data-types-asff
  - id: graph
    text: Detective uses event data and machine learning to create an interactive view of resource behavior and interactions over time.
    source: https://docs.aws.amazon.com/detective/latest/userguide/what-is-detective.html#detective-how-works
  - id: groups
    text: Detective finding groups bring related findings and entities together for investigation.
    source: https://docs.aws.amazon.com/detective/latest/userguide/what-is-detective.html#detective-features
  - id: accounts
    text: "An Amazon Detective administrator can invite member accounts into a behavior graph, including accounts outside the organization into its organization behavior graph."
    source: https://docs.aws.amazon.com/detective/latest/userguide/accounts-invited-members.html
  - id: pivot
    text: Detective integrates with GuardDuty and Security Hub CSPM so an investigator can pivot from a GuardDuty finding to Detective.
    source: https://docs.aws.amazon.com/detective/latest/userguide/what-is-detective.html#detective-who-uses
  - id: guardduty
    text: GuardDuty analyzes AWS logs using threat intelligence and machine learning to identify potentially malicious activity.
    source: https://docs.aws.amazon.com/detective/latest/userguide/what-is-detective.html#detective-related-services
  - id: not-aggregator
    text: "AWS Security Hub CSPM collects, organizes and prioritizes findings from several services and checks resources against security standards; Detective is for investigating the activity behind a finding."
    source: https://docs.aws.amazon.com/detective/latest/userguide/what-is-detective.html#detective-related-services
cards:
  - id: detective-001
    q: A security analyst sees a GuardDuty threat finding in GuardDuty or Security Hub CSPM and wants to investigate its root cause over time. Which service should they pivot to?
    a: Amazon Detective. It uses event data and machine learning to build an interactive behavior graph for investigating findings and suspicious activity.
    facts: [purpose, graph, pivot, guardduty]
  - id: detective-003
    q: A security team needs to investigate related findings and affected resources together. What Amazon Detective feature helps?
    a: Finding groups. They bring related findings and entities together for investigation.
    facts: [groups]
  - id: detective-004
    q: A security team needs Amazon Detective to investigate suspicious activity across multiple AWS accounts. What can connect their data?
    a: A behavior graph. An administrator can invite member accounts to contribute data.
    facts: [accounts]
  - id: detective-007
    q: Must a team configure its existing CloudTrail trail or VPC Flow Logs for Amazon Detective to consume its core event streams?
    a: No. Detective uses independent streams and does not use existing logging configurations.
    facts: [separate-streams]
    trap: true
  - id: detective-010
    q: "A security team needs an external AWS account to contribute data to its Amazon Detective organization behavior graph. How can it add the account?"
    a: "Invite the external account as a member of the organization behavior graph."
    facts: [accounts]
  - id: detective-013
    q: "A company wants one view of failed compliance checks and security findings from all its AWS accounts. Is Amazon Detective the right service?"
    a: "**No. Use AWS Security Hub CSPM**, which gathers and prioritizes findings and checks security standards.\nUse Detective after that, to find the root cause of one finding."
    trap: true
    facts: [not-aggregator, purpose]
diagrams:
  - id: detective-source-graph
    title: Core sources feed the behavior graph
    width: 720
    height: 420
    nodes:
      - { id: trail, label: CloudTrail, icon: cloudtrail, x: 30, y: 30, w: 170, h: 72, tone: mgmt }
      - { id: flows, label: VPC Flow Logs, icon: virtual-private-cloud, x: 30, y: 174, w: 170, h: 72, tone: network }
      - { id: findings, label: GuardDuty, icon: guardduty, x: 30, y: 318, w: 170, h: 72, tone: security }
      - { id: graph, label: Detective, icon: detective, x: 480, y: 174, w: 170, h: 86, tone: security, sub: behavior graph }
    edges:
      - { from: trail, to: graph, step: 1 }
      - { from: flows, to: graph, step: 2 }
      - { from: findings, to: graph, step: 3 }
    steps:
      - Detective uses CloudTrail events from graph accounts.
      - Detective uses VPC flow log events from independent streams.
      - Detective ingests GuardDuty findings for enrolled accounts and links activity over time.
revised:
  - date: 2026-11-23
    note: The card now covers the optional AWS security findings source package.
    cards: [detective-001]
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [detective-001]
---

Amazon Detective uses a behavior graph to connect activity and resources over time.

### How it works

1. Detective uses independent CloudTrail and VPC Flow Logs event streams without using existing logging configurations.
2. Detective analyzes the data and builds a behavior graph, a linked view of resource activity and interactions.
3. Investigators explore the timeline and resource relationships to understand a finding. Finding groups bring related findings and entities together.
4. A graph administrator can invite other AWS accounts to contribute data. Investigators can move from a GuardDuty finding in GuardDuty or Security Hub CSPM into Detective.

### Exam cues

- If the question says find potentially malicious activity in AWS logs, think GuardDuty, because it analyzes logs for threats; use Detective to investigate findings.
- If the question says investigate related findings and entities together, think finding groups, because they bring them together for investigation.
- If the question says investigate activity across accounts, think a behavior graph, because an administrator can invite member accounts to contribute data.
- If the question says collect and prioritize findings or check compliance standards, think Security Hub CSPM, because Detective investigates a finding and does not run compliance checks.

### Remember

- The organization behavior graph can include invited accounts outside the organization.

- Detective uses independent CloudTrail and VPC flow log streams without using existing logging configurations.

> **Trap:** Detective investigates findings; GuardDuty identifies potentially malicious activity. They are complementary, not interchangeable.
