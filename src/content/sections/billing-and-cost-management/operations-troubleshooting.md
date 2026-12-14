---
title: AWS Billing and Cost Management operations and troubleshooting
level: associate
order: 120
facts:
  - id: activation-delay
    text: Once user-defined tags have been applied, their keys may need up to 24 hours before they are available
      to activate as cost allocation tags. Activation can take up to another 24 hours.
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/activating-tags.html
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
  - id: billing-and-cost-management-061
    q: "A team has just applied user-defined resource tags, but their keys are missing from the cost allocation activation list. What should it allow for?"
    a: "Allow up to 24 hours for the keys to become available for activation. Activation can take up to another 24 hours."
    facts: [activation-delay]
  - id: billing-and-cost-management-062
    q: "An organization needs to activate cost allocation tags for member accounts. Which account should perform the activation?"
    a: "The AWS Organizations management account activates cost allocation tags for the organization."
    facts: [management-activation]
  - id: billing-and-cost-management-064
    q: A team needs an email when forecast AWS spending exceeds a percentage of its service budget. What should it configure?
    a: Configure an AWS Budgets cost budget with a service filter and a forecast alert.
    facts: [budget-alerts, budget-filters]
---
AWS Billing and Cost Management operations include activating cost allocation tags and configuring budget alerts. Allow for tag activation delays when troubleshooting missing tag keys.

### How it works

1. After applying user-defined tags, allow up to 24 hours for their keys to become available for activation, then up to another 24 hours for activation.
2. Use the AWS Organizations management account to activate cost allocation tags for the organization.
3. Configure AWS Budgets filters for a service, Region or activated cost allocation tag. Set an email alert when actual or forecast costs cross a configured percentage of the budget.

### Exam cues

- If the question says newly applied tag keys are missing from the activation list, think propagation time, because availability can take up to 24 hours and activation up to another 24 hours.
- If the question says activate cost allocation tags for an organization, think management account, because it performs organization-wide activation.
- If the question says email when forecast spending crosses a service budget threshold, think a filtered AWS Budgets forecast alert, because budgets support service filters and percentage thresholds.

### Remember

- Tag key availability and activation can each take up to 24 hours.
- The management account activates cost allocation tags for the organization.
- Budget alerts can use actual or forecast costs.

> **Trap:** Applying a user-defined tag does not make its key immediately available for cost allocation activation. Allow for both availability and activation delays.
