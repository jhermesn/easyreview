---
title: "PLACEHOLDER trusted-advisor/operations-in-depth-2"
level: professional
order: 30
facts:
  - id: api-endpoint
    text: Trusted Advisor operations in the Support API require the US East (N. Virginia) endpoint.
    source: https://docs.aws.amazon.com/awssupport/latest/APIReference/API_DescribeTrustedAdvisorCheckResult.html
  - id: event-region
    text: Trusted Advisor events are emitted to EventBridge in US East (N. Virginia), and delivery is best effort.
    source: https://docs.aws.amazon.com/awssupport/latest/user/cloudwatch-events-ta.html
  - id: eventbridge
    text: EventBridge rules can match Trusted Advisor check status changes and invoke targets such as Lambda or SNS.
    source: https://docs.aws.amazon.com/awssupport/latest/user/cloudwatch-events-ta.html
  - id: rds-public-snapshots
    text: "The Trusted Advisor Amazon RDS Public Snapshots security check alerts when an RDS DB snapshot is marked as public."
    source: https://docs.aws.amazon.com/awssupport/latest/user/security-checks.html
  - id: describe-checks
    text: "DescribeTrustedAdvisorChecks lists available Trusted Advisor checks and their metadata."
    source: https://docs.aws.amazon.com/awssupport/latest/APIReference/API_DescribeTrustedAdvisorChecks.html
  - id: result
    text: DescribeTrustedAdvisorCheckResult returns check results but does not generate updated results.
    source: https://docs.aws.amazon.com/awssupport/latest/user/trustedadvisor.html#requestcheck
  - id: ebs-public-snapshots
    text: "The Trusted Advisor Amazon EBS Public Snapshots security check identifies snapshots whose permissions expose them publicly."
    source: https://docs.aws.amazon.com/awssupport/latest/user/security-checks.html#amazon-ebs-public-snapshots
cards:
  - id: trusted-advisor-010
    q: Which endpoint must an application use for Trusted Advisor operations in the AWS Support API?
    a: "The US East (N. Virginia) endpoint."
    facts: [api-endpoint]
  - id: trusted-advisor-004
    q: A team wants immediate custom notifications for Trusted Advisor status changes. Where should it create the EventBridge rule?
    a: "US East (N. Virginia), or us-east-1. Trusted Advisor emits events there; delivery is best effort."
    facts: [event-region, eventbridge]
  - id: trusted-advisor-018
    q: "Which AWS Trusted Advisor check alerts when an Amazon RDS DB snapshot is public?"
    a: "The Amazon RDS Public Snapshots security check."
    facts: [rds-public-snapshots]
  - id: trusted-advisor-019
    q: "Which AWS Support API operation lists available Trusted Advisor checks, and how are results retrieved?"
    a: "DescribeTrustedAdvisorChecks lists checks. DescribeTrustedAdvisorCheckResult retrieves a check result."
    facts: [describe-checks, result]
  - id: trusted-advisor-021
    q: "A security team needs an AWS Trusted Advisor check for Amazon EBS snapshots exposed to all AWS accounts. Which check fits?"
    a: "Amazon EBS Public Snapshots, in the Security category."
    facts: [ebs-public-snapshots]
revised:
  - date: 2026-11-23
    note: The card now covers the RDS public snapshots check.
    cards: [trusted-advisor-018]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
