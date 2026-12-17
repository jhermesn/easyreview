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
AWS Budgets forecasts require usage history, and budgets can alert when forecast spending reaches a chosen threshold.

### How it works

1. Allow about five weeks of usage data for AWS Budgets to generate forecasts.
2. Configure AWS Budgets to alert on forecast spending against a chosen threshold.

### Exam cues

- If the question says a new account cannot get a budget forecast, think usage history, because AWS Budgets needs about five weeks of data.
- If the question says alert when forecast spending reaches a threshold, think an AWS Budgets forecast alert, because budgets can alert on forecasted spending.

### Remember

- AWS Budgets forecasts need about five weeks of usage data.

> **Trap:** Do not expect AWS Budgets to generate a forecast without enough history. It requires about five weeks of usage data.
