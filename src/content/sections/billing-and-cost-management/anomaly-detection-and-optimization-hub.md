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
  - id: hub-what
    text: Cost Optimization Hub consolidates and prioritizes cost optimization recommendations across accounts and Regions, covering rightsizing, idle resource deletion, Savings Plans and Reserved Instances.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/cost-optimization-hub.html#cost-optimization-hub
  - id: hub-savings
    text: Cost Optimization Hub estimates savings using your own pricing and discounts and deduplicates overlapping recommendations.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/cost-optimization-hub.html#cost-optimization-hub
  - id: cad-monitor-scope
    text: "AWS Cost Anomaly Detection can analyze AWS services separately or focus on selected member accounts, cost allocation tags, or cost categories."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html#manage-ad
cards:
  - id: billing-and-cost-management-034
    q: Which AWS feature gives one prioritized list of cost-saving actions (rightsizing, idle resources, Savings Plans, RIs) across all accounts and Regions?
    a: "Cost Optimization Hub."
    facts: [hub-what]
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
---
Budgets alert on limits you set; Cost Anomaly Detection alerts on spending that doesn't look normal; Cost Optimization Hub tells you where to save.

### How it works

1. Choose a cost monitor scope: AWS services analyzed separately, selected member accounts, cost allocation tags, or cost categories. Add an alert subscription.
2. ML models learn normal spend, including seasonality, and check net unblended cost about three times a day.
3. Alerts go by email or SNS, with root causes ranked by impact.
4. Separately, enable Cost Optimization Hub to see deduplicated savings recommendations for all accounts and Regions.

| Need | Feature |
|---|---|
| Alert when spend crosses a limit you set | AWS Budgets |
| Alert on unusual spend without thresholds | AWS Cost Anomaly Detection |
| Prioritized savings recommendations | Cost Optimization Hub |
| Instance and Lambda rightsizing detail | AWS Compute Optimizer |

### Exam cues

- If the question says detect unexpected or anomalous spend, think Cost Anomaly Detection.
- If the question says unexpected spend alerts may take up to a day to fire, think Cost Anomaly Detection, because Cost Explorer data can lag usage by up to 24 hours.
- If the question says one view of savings opportunities across the organization, think Cost Optimization Hub.

### Remember

- Anomaly Detection: ML, email or SNS, about three runs a day, up to 24-hour Cost Explorer data delay, root causes by impact.
- Optimization Hub: rightsizing, idle, Savings Plans, RIs; uses your own pricing.

> **Trap:** AWS Budgets needs a threshold you choose. For "alert on anything unusual", Cost Anomaly Detection is the fit.
