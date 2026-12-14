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
cards:
  - id: billing-and-cost-management-062
    q: "An AWS Organizations organization needs cost allocation tags activated for its member accounts. Which account performs the activation?"
    a: "The AWS Organizations management account activates cost allocation tags for the organization."
    facts: [management-activation]
  - id: billing-and-cost-management-064
    q: A team needs an email when forecast AWS spending exceeds a percentage of its service budget. What should it configure?
    a: Configure an AWS Budgets cost budget with a service filter and a forecast alert.
    facts: [budget-alerts, budget-filters]
---
AWS Billing and Cost Management operations include activating cost allocation tags, and configuring budget alerts.

### How it works

1. Use the AWS Organizations management account to activate cost allocation tags for the organization.
2. Configure AWS Budgets filters for a service, Region or activated cost allocation tag. Set an email alert when actual or forecast costs cross a configured percentage of the budget.

### Exam cues

- If the question says activate cost allocation tags for an organization, think management account, because it performs organization-wide activation.
- If the question says email when forecast spending crosses a service budget threshold, think a filtered AWS Budgets forecast alert, because budgets support service filters and percentage thresholds.

### Remember

- The management account activates cost allocation tags for the organization.
- Budget alerts can use actual or forecast costs.

> **Trap:** Cost allocation tags for an organization are activated from the management account, not from each member account.
