---
title: Conformance packs
level: associate
order: 35
facts:
  - id: pack-entity
    text: A conformance pack bundles AWS Config rules with their remediation actions, and you deploy and manage the bundle as one unit.
    source: https://docs.aws.amazon.com/config/latest/developerguide/conformance-packs.html#conformance-packs
  - id: sample-templates
    text: AWS Config provides sample conformance pack YAML templates for common operational and security frameworks, and teams can also author custom YAML templates.
    source: https://docs.aws.amazon.com/config/latest/developerguide/conformance-packs.html#conformance-packs
  - id: pack-deployment-scope
    text: Organization conformance packs can be deployed to member accounts from the management account or a delegated administrator, with a separate API call per Region.
    source: https://docs.aws.amazon.com/config/latest/developerguide/conformance-pack-organization-apis.html
  - id: compliance-score
    text: A conformance pack compliance score expresses compliant rule-resource pairs as a percentage of all possible rule-resource pairs in the pack.
    source: https://docs.aws.amazon.com/config/latest/APIReference/API_ConformancePackComplianceScore.html
  - id: compliance-score-no-data
    text: A conformance pack without evaluation results has a compliance score of INSUFFICIENT_DATA.
    source: https://docs.aws.amazon.com/config/latest/APIReference/API_ConformancePackComplianceScore.html
  - id: aggregator-read-only
    text: An AWS Config aggregator only reads configuration and compliance data from source accounts and Regions; it cannot deploy rules into them.
    source: https://docs.aws.amazon.com/config/latest/developerguide/aggregate-data.html
cards:
  - id: config-068
    q: A team wants to deploy and track a standardized set of AWS Config rules and remediation actions together as one package across all accounts in an organization. What should it use?
    a: An **AWS Config conformance pack** deployed across the organization. It bundles rules and remediation actions as a single entity and supports multi-account rollout from the management account or a delegated administrator.
    facts:
      - pack-entity
      - pack-deployment-scope
  - id: config-069
    q: How can an operator quickly start using AWS Config conformance packs for common security and operational best practices without writing rules from scratch?
    a: Deploy one of the AWS-provided **sample conformance pack YAML templates** directly from the AWS Config console or customize a sample template for the environment.
    facts:
      - sample-templates
  - id: config-070
    q: How does AWS Config calculate a conformance pack's compliance score, and when does it show INSUFFICIENT_DATA?
    a: It divides **compliant rule-resource combinations** by total possible rule-resource combinations in the pack as a percentage. It reports `INSUFFICIENT_DATA` when no rule evaluations exist yet.
    facts:
      - compliance-score
      - compliance-score-no-data
---
An AWS Config conformance pack bundles Config rules and remediation actions into a single YAML-defined package. Instead of deploying and tracking rules one by one, operators roll out and measure an entire compliance baseline at once.

### How it works

1. Select an AWS-provided sample YAML template or write a custom YAML template listing managed or custom Config rules and remediation actions.
2. Deploy the conformance pack to a single account and Region, or across an AWS Organizations organization from the management account or a delegated administrator.
3. AWS Config evaluates each rule against in-scope resources and aggregates the results into a percentage compliance score on the Conformance packs dashboard and via `ListConformancePackComplianceScores`.

### Exam cues

- If the question says deploy a group of Config rules and remediations as one unit across accounts, think AWS Config conformance packs, because they package rules and remediations into a single deployable entity.
- If the question says measure overall posture across a rule bundle over time, think conformance pack compliance score, because it quantifies compliant rule-resource combinations as a percentage.

### Remember

- Conformance packs can be deployed per account and Region or organization-wide.
- A conformance pack with no completed evaluations reports `INSUFFICIENT_DATA` instead of a numeric score.

> **Trap:** An AWS Config aggregator provides a read-only view of compliance data across accounts and Regions; it cannot deploy conformance packs or rules to member accounts.
