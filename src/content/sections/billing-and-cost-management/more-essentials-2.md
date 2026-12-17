---
title: Spend alerts and chargeback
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
    q: "For an AWS reservation portfolio that misses its plan, how can AWS Budgets notify the team about its coverage or utilization?"
    a: "Configure a reservation budget with a threshold for coverage or utilization; AWS Budgets can alert when the metric falls below it."
    facts: [reservation-budget-alerts]
  - id: billing-and-cost-management-051
    q: "A company wants custom chargeback data without changing its AWS invoice. Which service fits?"
    a: "AWS Billing Conductor creates customized chargeback data separately from the AWS invoice."
    facts: [billing-conductor-chargeback, billing-conductor-invoice]
---
AWS offers tools to detect unusual spending, monitor reservation targets, and produce custom chargeback data. Each addresses a different cost management need.

### How it works

1. AWS Cost Anomaly Detection uses machine learning to detect unusual spending patterns, accounting for seasonality and natural growth to reduce false alerts.
2. It sends individual alerts or aggregated reports by email or to Amazon SNS. Amazon Q Developer in chat applications can forward SNS alerts to a Slack channel.
3. An AWS Budgets reservation budget alerts when utilization or coverage falls below its configured threshold.
4. AWS Billing Conductor provides customized cost data for chargeback without changing the AWS invoice.

### Exam cues

- If the question says detect an unexpected spending pattern, think AWS Cost Anomaly Detection, because it uses machine learning to identify unusual spend.
- If the question says alert when reservation coverage or utilization falls below a target, think a reservation budget, because it monitors the configured threshold.
- If the question says create custom chargeback data without changing the AWS invoice, think AWS Billing Conductor, because it provides separate customized cost data.

### Remember

- Anomaly alerts can arrive individually or in aggregated reports by email or Amazon SNS.
- Reservation budgets can alert on coverage or utilization.

> **Trap:** AWS Billing Conductor's customized chargeback data does not change the AWS invoice.
