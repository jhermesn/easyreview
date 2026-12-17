---
title: Cost Optimization Hub, history windows, and S3 Transfer Acceleration
level: associate
order: 110
facts:
  - id: forecast-history
    text: "AWS Budgets requires about five weeks of usage data to generate budget forecasts."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-best-practices.html
  - id: budget-forecast-alert
    text: "AWS Budgets can alert on forecasted spending against a chosen threshold."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-action-configure.html
cards:
  - id: billing-and-cost-management-057
    q: "A team wants AWS Budgets to warn them when forecast spending exceeds their budget. Which alert should it choose?"
    a: "A forecasted cost alert."
    facts: [budget-forecast-alert]
revised:
  - date: 2026-12-03
    note: S3 waives the Transfer Acceleration charge for uploads it expects will be no faster than a regular transfer.
    cards: []
  - date: 2026-12-11
    note: "Flashcards that went beyond this section's depth were rewritten to test a different fact."
    cards: [billing-and-cost-management-057]
---
Cost planning involves choosing recommendations and cost data for the task, while accounting for forecast history and transfer pricing.

### How it works

1. Use Cost Optimization Hub to consolidate and prioritize recommendations across accounts and Regions, including rightsizing, deleting idle resources, Savings Plans and Reserved Instances.
2. Allow about five weeks of usage data for AWS Budgets forecasts.
3. Add multi-year data in AWS Cost Explorer to review up to 38 months of monthly data for an organization. Daily resource-level data for chosen services covers the past 14 days.
4. Account for Amazon S3 Transfer Acceleration pricing separately from data transfer pricing. AWS waives the acceleration charge for an upload it expects will be no faster than a regular S3 transfer.

### Exam cues

- If the question says prioritize savings actions across accounts and Regions, think Cost Optimization Hub, because it consolidates those recommendations.
- If the question says a new account cannot get a budget forecast, think usage history, because AWS Budgets needs about five weeks of data.
- If the question says compare costs over three years, think Cost Explorer multi-year data, because it can add up to 38 months of monthly data.
- If the question says an S3 upload uses Transfer Acceleration, think separate acceleration pricing, because it is additional to data transfer pricing.

### Remember

- AWS Budgets forecasts need about five weeks of usage data.
- Cost Explorer can add up to 38 months of monthly data and 14 days of daily resource-level data for chosen services.

> **Trap:** An S3 upload using Transfer Acceleration can incur an acceleration charge. AWS waives that charge when it expects the upload will be no faster than a regular transfer.
