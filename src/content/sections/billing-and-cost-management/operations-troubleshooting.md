---
title: AWS Billing and Cost Management operations and troubleshooting
level: associate
order: 120
facts:
  - id: management-activation
    text: The Organizations management account activates cost allocation tags for the organization.
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html
  - id: budget-alerts
    text: AWS Budgets can email alerts when actual or forecast cost crosses a configured percentage of the budget.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-action-configure.html
  - id: budget-filters
    text: AWS Budgets supports cost filters such as service, Region and activated cost allocation tags.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-create-filters.html
  - id: ce-api
    text: "The Cost Explorer API lets you query cost and usage data programmatically, from monthly totals down to granular usage, for custom reports and automation."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/ce-api.html#ce-api
cards:
  - id: billing-and-cost-management-062
    q: "An organization needs to activate cost allocation tags for member accounts. Which account should perform the activation?"
    a: "The AWS Organizations management account activates cost allocation tags for the organization."
    facts: [management-activation]
  - id: billing-and-cost-management-064
    q: A team needs an email when forecast AWS spending exceeds a percentage of its service budget. What should it configure?
    a: Configure an AWS Budgets cost budget with a service filter and a forecast alert.
    facts: [budget-alerts, budget-filters]
  - id: billing-and-cost-management-066
    q: An operator needs a custom report that queries AWS costs and usage automatically. Which AWS Cost Explorer
      capability should it use?
    a: Use the Cost Explorer API to query cost and usage data programmatically for custom reports and automation.
    facts:
    - ce-api
---
AWS Billing and Cost Management operations include activating cost allocation tags, configuring budget alerts and querying cost data from scripts.

### How it works

1. Use the AWS Organizations management account to activate cost allocation tags for the organization.
2. Configure AWS Budgets filters for a service, Region or activated cost allocation tag. Set an email alert when actual or forecast costs cross a configured percentage of the budget.
3. Query cost and usage data with the Cost Explorer API when a custom report or automation needs it.

### Exam cues

- If the question says activate cost allocation tags for an organization, think management account, because it performs organization-wide activation.
- If the question says email when forecast spending crosses a service budget threshold, think a filtered AWS Budgets forecast alert, because budgets support service filters and percentage thresholds.
- If the question says a custom report must query cost and usage data automatically, think the Cost Explorer API, because it returns that data programmatically.

### Remember

- The management account activates cost allocation tags for the organization.
- Budget alerts can use actual or forecast costs.
- The Cost Explorer API serves cost and usage data to scripts and custom reports.

> **Trap:** Cost allocation tags for an organization are activated from the management account, not from each member account.
