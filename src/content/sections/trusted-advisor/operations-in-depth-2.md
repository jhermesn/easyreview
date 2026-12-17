---
title: "API endpoints, events and snapshot checks"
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
Trusted Advisor exposes check metadata and results through the AWS Support API, emits check status changes to EventBridge, and includes security checks for publicly exposed Amazon RDS and Amazon EBS snapshots. Because both the Support API operations and EventBridge event emission run out of US East (N. Virginia), automation and custom notifications must target `us-east-1`.

### How it works

1. Call `DescribeTrustedAdvisorChecks` against the US East (N. Virginia) Support API endpoint to list available checks and their metadata.
2. Call `DescribeTrustedAdvisorCheckResult` against the US East (N. Virginia) endpoint to retrieve check results. This operation returns existing results and does not generate updated ones.
3. For immediate custom notifications, create an EventBridge rule in US East (N. Virginia) (`us-east-1`) to match Trusted Advisor check status changes and invoke targets such as Lambda or SNS. Event delivery is best effort.
4. Monitor public snapshot exposure with the Security checks: Amazon RDS Public Snapshots alerts when an RDS DB snapshot is marked as public, and Amazon EBS Public Snapshots identifies EBS snapshots whose permissions expose them publicly.

### Exam cues

- If the question says an application calls Trusted Advisor operations in the AWS Support API, think the US East (N. Virginia) endpoint, because Trusted Advisor operations in the Support API require that endpoint.
- If the question says a team needs immediate custom notifications for Trusted Advisor check status changes, think an EventBridge rule in US East (N. Virginia) (`us-east-1`), because Trusted Advisor emits events there with best-effort delivery and rules can invoke Lambda or SNS.
- If the question says list available Trusted Advisor checks and retrieve results, think `DescribeTrustedAdvisorChecks` followed by `DescribeTrustedAdvisorCheckResult`, because `DescribeTrustedAdvisorChecks` lists checks and metadata while `DescribeTrustedAdvisorCheckResult` returns results without generating updates.
- If the question says detect when an Amazon RDS DB snapshot is public, think the Amazon RDS Public Snapshots security check, because it alerts when an RDS DB snapshot is marked as public.
- If the question says detect Amazon EBS snapshots exposed to all AWS accounts, think the Amazon EBS Public Snapshots security check, because it identifies snapshots whose permissions expose them publicly.

### Remember

- Support API endpoint for Trusted Advisor operations: US East (N. Virginia).
- EventBridge region for Trusted Advisor events: US East (N. Virginia) (`us-east-1`); delivery is best effort.
- `DescribeTrustedAdvisorChecks` lists available checks and metadata; `DescribeTrustedAdvisorCheckResult` returns results without generating updated results.
- Public snapshot security checks: Amazon RDS Public Snapshots (RDS DB snapshots marked as public) and Amazon EBS Public Snapshots (EBS snapshots whose permissions expose them publicly).

> **Trap:** Calling `DescribeTrustedAdvisorCheckResult` or creating an EventBridge rule outside US East (N. Virginia) misses Trusted Advisor API operations and events, and `DescribeTrustedAdvisorCheckResult` only returns existing results without refreshing them.
