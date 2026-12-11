---
title: "PLACEHOLDER billing-and-cost-management/more-essentials-2"
level: foundational
order: 100
facts:
  - id: cad-what
    text: AWS Cost Anomaly Detection uses machine learning to detect and alert on unusual spend patterns, accounting for seasonality and natural growth to reduce false positives.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html#manage-ad
  - id: cad-alerts
    text: Cost Anomaly Detection sends alerts individually or in aggregated reports by email or to an Amazon SNS topic, which Amazon Q Developer in chat applications can forward to a Slack channel.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html#manage-ad
  - id: reservation-budget-alerts
    text: "AWS Budgets can alert when reservation utilization or coverage falls below its configured threshold."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/create-reservation-budget.html
  - id: billing-conductor-chargeback
    text: "AWS Billing Conductor provides customized cost data for chargeback."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/what-is-costmanagement.html
  - id: billing-conductor-invoice
    text: "AWS Billing Conductor does not change the AWS invoice."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/what-is-costmanagement.html
cards:
  - id: billing-and-cost-management-033
    q: A finance team wants an alert when daily spend jumps unexpectedly, without setting fixed thresholds for every service. Which AWS feature fits?
    a: "**AWS Cost Anomaly Detection**, which learns spend patterns with ML and alerts by email or SNS."
    trap: true
    facts: [cad-what, cad-alerts]
  - id: billing-and-cost-management-054
    q: "Which AWS Budgets option alerts when reservation coverage or utilization falls below a target?"
    a: "A reservation budget configured for coverage or utilization."
    facts: [reservation-budget-alerts]
  - id: billing-and-cost-management-051
    q: "A company wants custom chargeback data without changing its AWS invoice. Which service fits?"
    a: "AWS Billing Conductor creates customized chargeback data separately from the AWS invoice."
    facts: [billing-conductor-chargeback, billing-conductor-invoice]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
