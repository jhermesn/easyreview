---
title: Cost Anomaly Detection and Cost Optimization Hub
level: associate
order: 80
facts:
  - id: cad-root-cause
    text: Cost Anomaly Detection ranks an anomaly's root causes by dollar impact across AWS service, account, Region and usage type, and runs about three times a day.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html#manage-ad
  - id: cad-cost-explorer-delay
    text: Cost Anomaly Detection evaluates Cost Explorer data, which can lag usage by up to 24 hours.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html#manage-ad
  - id: hub-savings
    text: Cost Optimization Hub estimates savings using your own pricing and discounts and deduplicates overlapping recommendations.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/cost-optimization-hub.html#cost-optimization-hub
  - id: cad-monitor-scope
    text: "AWS Cost Anomaly Detection can analyze AWS services separately or focus on selected member accounts, cost allocation tags, or cost categories."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html#manage-ad
  - id: cad-alert-frequency
    text: "AWS Cost Anomaly Detection subscriptions send individual alerts through an SNS topic or daily and weekly summaries by email."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/getting-started-ad.html#ad-create-a-subscription
  - id: hub-delegated-admin
    text: "The management account can name one member account as delegated administrator for Cost Optimization Hub, so that account works with the recommendations of the organization."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/coh-delegated-admin.html
  - id: hub-admin-limit
    text: "The delegated administrator of Cost Optimization Hub cannot opt the management account in or out."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/coh-delegated-admin.html
cards:
  - id: billing-and-cost-management-060
    q: "A finance team wants each AWS Cost Anomaly Detection alert as soon as it is detected, while managers want a weekly summary. Which subscription frequencies and channels should they choose?"
    a: "Use individual alerts with an Amazon SNS topic for each detected anomaly and weekly summaries by email for managers."
    facts: [cad-alert-frequency]
  - id: billing-and-cost-management-035
    q: After an anomaly alert, how does AWS Cost Anomaly Detection help find the cause?
    a: "It ranks root causes by dollar impact by service, account, Region and usage type."
    facts: [cad-root-cause]
  - id: billing-and-cost-management-058
    q: Why might AWS Cost Anomaly Detection take up to 24 hours to alert after a sudden spend spike?
    a: "It relies on Cost Explorer data, which can be delayed by up to 24 hours.\nOnce processed, anomaly detection runs about three times a day."
    trap: true
    facts: [cad-root-cause, cad-cost-explorer-delay]
  - id: billing-and-cost-management-059
    q: "AWS Cost Anomaly Detection must focus on a business team identified by a cost allocation tag. Which monitoring scope fits?"
    a: "Choose a cost allocation tag scope. Other choices analyze AWS services separately, selected member accounts, or cost categories."
    facts: [cad-monitor-scope]
  - id: billing-and-cost-management-124
    q: "A FinOps team must see AWS savings recommendations for the whole organization, but it may not use the management account. What should be set up?"
    a: "Register its account as the delegated administrator for Cost Optimization Hub.\nAn organization has one delegated administrator for this service at a time."
    facts: [hub-delegated-admin]
---
AWS Cost Anomaly Detection helps investigate unusual spending. Cost Optimization Hub estimates savings from recommendations using your pricing and discounts.

### How it works

1. Choose a Cost Anomaly Detection monitor scope: AWS services analyzed separately, selected member accounts, cost allocation tags, or cost categories.
2. Cost Anomaly Detection evaluates Cost Explorer data and runs about three times a day.
3. Review root causes ranked by dollar impact across service, account, Region and usage type.
4. Cost Optimization Hub estimates savings with your pricing and discounts and removes duplicate savings from overlapping recommendations.

### Exam cues

- If the question says send each cost anomaly alert promptly and also provide summaries, think individual SNS alerts and daily or weekly email summaries, because subscriptions offer those frequencies and channels.
- If the question says investigate an anomaly's cause, think Cost Anomaly Detection, because it ranks root causes by dollar impact.
- If the question says unexpected spend alerts may take up to a day to fire, think Cost Anomaly Detection, because Cost Explorer data can lag usage by up to 24 hours.
- If the question says monitor a team identified by a cost allocation tag, think a Cost Anomaly Detection tag scope, because a monitor can focus on selected tags.
- If the question says overlapping savings recommendations, think Cost Optimization Hub, because it deduplicates them.
- If the question says organization-wide savings recommendations without management account access, think a delegated administrator for Cost Optimization Hub.

### Remember

- Anomaly Detection runs about three times a day; Cost Explorer data can lag usage by up to 24 hours.
- Cost Optimization Hub uses your pricing and discounts to estimate savings.
- Cost Optimization Hub allows one delegated administrator per organization.

> **Trap:** Cost Anomaly Detection relies on Cost Explorer data, so a spending spike may not appear immediately.
