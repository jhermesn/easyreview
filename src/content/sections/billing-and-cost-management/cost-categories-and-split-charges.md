---
title: Cost Categories, split charges and Billing Conductor
level: professional
order: 160
facts:
  - id: rules
    text: "Cost categories group costs by rules on dimensions such as account, tag, service, charge type, Region or another cost category."
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/manage-cost-categories.html
  - id: order-default
    text: "Rules run in order and the first match wins; an optional default value takes all unmatched costs."
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/create-cost-categories.html
  - id: inherited
    text: "An inherited value rule takes the category value from the account name or from a tag key, so values appear without a new rule for each one."
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/manage-cost-categories.html
  - id: who
    text: "Only the management account of an organization, or a standalone account, can create and manage cost categories, and processing a change can take up to 24 hours."
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/manage-cost-categories.html
  - id: effective
    text: "A cost category takes effect from the current month by default and can be backdated to the start of a month within the previous twelve months."
    source: https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_CreateCostCategoryDefinition.html
  - id: split-methods
    text: "Split charge rules allocate a shared cost category value to other values proportionally, by fixed percentages or evenly."
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/splitcharge-cost-categories.html
  - id: split-visibility
    text: "Split and allocated totals appear only on the cost category details page and its CSV download; they do not change the Cost and Usage Report or Cost Explorer."
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/splitcharge-cost-categories.html
  - id: consumers
    text: "Cost categories can be used in Cost Explorer, AWS Budgets, Cost and Usage Reports and Cost Anomaly Detection."
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/manage-cost-categories.html
  - id: conductor
    text: "AWS Billing Conductor builds pro forma cost data for billing groups from pricing plans, pricing rules and custom line items."
    source: https://docs.aws.amazon.com/billingconductor/latest/userguide/what-is-billingconductor.html
  - id: invoice
    text: "Billing Conductor configurations do not change the AWS invoice or settings such as the sharing of credits and commitment discounts."
    source: https://docs.aws.amazon.com/billingconductor/latest/userguide/what-is-billingconductor.html
  - id: showback
    text: "AWS describes Billing Conductor for showback or chargeback that allocates the cost of a team or business unit to its internal budget."
    source: https://docs.aws.amazon.com/billingconductor/latest/userguide/what-is-billingconductor.html
cards:
  - id: billing-and-cost-management-084
    q: "An AWS cost category has a rule for a shared account and a later, broader rule that also matches it. Which value does that account's cost get?"
    a: "The value of the first matching rule. Rules are processed in order, so put shared-cost rules near the top."
    facts: [order-default]
  - id: billing-and-cost-management-085
    q: "New teams appear often, each marked by a `team` cost allocation tag. How can an AWS cost category pick them up without new rules?"
    a: "Use an inherited value rule on the `team` tag key.\nEach tag value becomes a category value."
    facts: [inherited]
  - id: billing-and-cost-management-086
    q: "Some spend matches no rule in an AWS cost category, and finance wants it listed under Central IT. What should be set?"
    a: "A default value of Central IT, which takes all unmatched costs."
    facts: [order-default]
  - id: billing-and-cost-management-087
    q: "A new AWS cost category is created in the middle of a year, and finance wants earlier months grouped too. What is possible?"
    a: "Set an earlier effective month, at most twelve months back."
    facts: [effective]
  - id: billing-and-cost-management-088
    q: "A team sets AWS cost category split charge rules for Enterprise Support, then opens Cost Explorer. Why is the support charge not spread there?"
    a: "Split results show only on the cost category details page and its CSV.\nCost Explorer and the Cost and Usage Report keep the original charges."
    trap: true
    facts: [split-visibility]
  - id: billing-and-cost-management-089
    q: "A shared platform cost must be spread across business units in line with how much each already spends. Which AWS cost category split method fits?"
    a: "Proportional.\nFixed uses set percentages, and even split gives every target the same share."
    facts: [split-methods]
  - id: billing-and-cost-management-090
    q: "Internal teams must see AWS costs at a marked-up internal rate without any change to the AWS invoice. Do cost categories do this?"
    a: "No, use AWS Billing Conductor.\nIts pricing rules create pro forma data, while cost categories only group the real costs."
    trap: true
    facts: [conductor, invoice, rules]
  - id: billing-and-cost-management-091
    q: "Can a member account of an AWS organization create its own cost category for the organization's costs?"
    a: "No. In an organization, the management account creates and manages cost categories."
    facts: [who]
---
AWS Cost Categories turn raw charges into business groups such as teams or products. Split charge rules share out costs that nobody owns, and AWS Billing Conductor builds a separate priced view. Think of a category as a label added to each cost line by rules.

### How it works

1. Write rules. Each one maps costs that match conditions to a value.
2. Rules run in order. A default value catches what is left.
3. Wait up to 24 hours for processing.
4. Filter or group by the category in the billing tools.
5. Optionally split a shared value across other values.

| Need | Tool |
|---|---|
| Group real costs by business unit | Cost category |
| Share out support or platform cost | Split charge rule |
| Show teams different internal prices | Billing Conductor |

Showback tells a team what it spent. Chargeback books that cost to the team's budget.

### Exam cues

- If the question says group accounts and tags into business units, think cost categories, because rules can combine dimensions.
- If the question says new teams appear without rule changes, think inherited value rules, because the value comes from an account name or tag.
- If the question says divide shared costs, think split charge rules, because they offer proportional, fixed and even methods.
- If the question says custom rates or markups for internal customers, think Billing Conductor, because it creates pro forma costs.

### Remember

- First matching rule wins.
- Backdating: at most twelve months.
- Split methods: proportional, fixed, even.
- Billing Conductor never changes the invoice.

> **Trap:** Split charges do not move amounts in Cost Explorer or the Cost and Usage Report. Read them on the cost category page or its CSV.
