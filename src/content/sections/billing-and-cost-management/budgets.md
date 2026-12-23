---
title: AWS Budgets
level: foundational
order: 10
facts:
  - id: purpose
    text: AWS Budgets tracks and takes action on AWS costs and usage, and can monitor utilization and coverage of Reserved Instances and Savings Plans.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html#budgets-managing-costs
  - id: actual-forecast
    text: A cost budget can alert on actual spend (after it accrues) and on forecasted spend (before it accrues).
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html#budgets-managing-costs
  - id: usage-budget
    text: A usage budget with forecasted notifications helps stay within a service's limits.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html#budgets-managing-costs
  - id: custom-period
    text: Budgets can use a custom period aligned with a fiscal year, project duration or grant period.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html#budgets-managing-costs
  - id: notifications
    text: AWS Budgets sends its alerts by email or to Amazon SNS topics.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html#budgets-managing-costs
  - id: cad-what
    text: AWS Cost Anomaly Detection uses machine learning to detect and alert on unusual spend patterns, accounting for seasonality and natural growth to reduce false positives.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html#manage-ad
  - id: budget-filter-tags
    text: "AWS Budgets can filter a budget using cost allocation tags."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-create-filters.html
  - id: budget-filter-dimensions
    text: "AWS Budgets supports filters such as service and Region for a budget."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-create-filters.html
  - id: budget-percent
    text: "AWS Budgets notifications can use a percentage of the budgeted amount as the alert threshold."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html
  - id: ai-budget-block
    text: "An AI cost budget can block new Amazon Bedrock requests at 100 percent of its limit; blocking needs an account-level budget created in an AWS Organizations management account and uses service control policies."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-action-block-bedrock.html
cards:
  - id: billing-and-cost-management-001
    q: A company wants an email before its monthly AWS spend goes over 1,000 USD. Which AWS service does this?
    a: AWS Budgets, with an alert on forecasted spend, which fires before the cost accrues.
    facts: [purpose, actual-forecast]
  - id: billing-and-cost-management-004
    q: Does AWS Budgets only report costs after they happen?
    a: No. It can alert on forecasted spend before it accrues, as well as on actual spend.
    trap: true
    facts: [actual-forecast]
  - id: billing-and-cost-management-048
    q: How can AWS Budgets tell a team that spending crossed a budget threshold?
    a: It sends an alert by email or to an Amazon SNS topic.
    facts: [notifications]
  - id: billing-and-cost-management-036
    q: Fixed spending limits with alerts versus unexpected spending patterns. Which AWS feature fits each?
    a: "- Fixed limits: **AWS Budgets**.\n- Unexpected patterns: **AWS Cost Anomaly Detection**."
    facts: [cad-what]
  - id: billing-and-cost-management-063
    q: "How can AWS Budgets alert a team about forecast costs for a tagged project?"
    a: "Filter a cost budget by the cost allocation tag and configure a forecast notification at the desired threshold."
    facts: [budget-filter-tags, actual-forecast, budget-percent]
---
AWS Budgets tracks costs against a spending target and can alert on actual or forecasted spending.

### How it works

1. Create a cost budget with a spending target and a period.
2. Add a threshold for actual or forecasted spending.
3. Send the alert by email or to an Amazon SNS topic.

### Exam cues

- If the question says alert on forecast costs for a tagged project, think a filtered AWS Budgets cost budget, because a cost allocation tag can scope the budget.

- If the question says alert before spending passes a limit, think AWS Budgets with a forecast alert, because it can alert before the cost accrues.
- If the question says alert on spending already incurred, think an actual spend alert, because it tracks costs after they accrue.

### Remember

- Alerts on actual and forecasted spend.
- AI cost budgets (December 2026) can also block new Amazon Bedrock requests at the limit, from an organization management account.

> **Trap:** A forecast alert concerns expected spending, while an actual spend alert tracks costs after they accrue.
