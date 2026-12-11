---
title: "PLACEHOLDER billing-and-cost-management/design-details"
level: associate
order: 110
facts:
  - id: hub-what
    text: Cost Optimization Hub consolidates and prioritizes cost optimization recommendations across accounts and Regions, covering rightsizing, idle resource deletion, Savings Plans and Reserved Instances.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/cost-optimization-hub.html#cost-optimization-hub
  - id: forecast-history
    text: "AWS Budgets requires about five weeks of usage data to generate budget forecasts."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-best-practices.html
  - id: extended-history
    text: "Cost Explorer can add up to 38 months of multi-year data at monthly granularity for an organization, and daily resource-level data for chosen services covering the past 14 days."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/ce-multi-year-data.html
  - id: s3-transfer-acceleration
    text: "Amazon S3 Transfer Acceleration pricing is additional to data transfer pricing, but AWS waives the acceleration charge for an upload it expects will be no faster than a regular S3 transfer."
    source: https://aws.amazon.com/s3/pricing/
cards:
  - id: billing-and-cost-management-034
    q: Which AWS feature gives one prioritized list of cost-saving actions (rightsizing, idle resources, Savings Plans, RIs) across all accounts and Regions?
    a: "Cost Optimization Hub."
    facts: [hub-what]
  - id: billing-and-cost-management-057
    q: "Why might AWS Budgets be unable to forecast costs for a new account?"
    a: "Budget forecasts require about five weeks of usage data."
    facts: [forecast-history]

  - id: billing-and-cost-management-049
    q: "A finance team needs to compare AWS costs year over year for the past three years in Cost Explorer. What should it enable?"
    a: "Multi-year data, which keeps up to 38 months at monthly granularity."
    facts: [extended-history]
  - id: billing-and-cost-management-053
    q: "Can an internet upload to Amazon S3 incur a Transfer Acceleration charge?"
    a: "Yes. Acceleration pricing is additional to data transfer pricing, but AWS waives the acceleration charge if it expects the upload will be no faster than a regular S3 transfer."
    facts: [s3-transfer-acceleration]
revised:
  - date: 2026-12-03
    note: S3 waives the Transfer Acceleration charge for uploads it expects will be no faster than a regular transfer.
    cards: [billing-and-cost-management-053]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
