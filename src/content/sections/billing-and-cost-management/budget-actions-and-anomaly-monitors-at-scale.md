---
title: Budget actions and anomaly monitors for many accounts
level: professional
order: 200
facts:
  - id: actions
    text: "A budget action can apply an IAM policy or an SCP, or target specific EC2 or RDS instances, and runs automatically or after manual approval."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-controls.html
  - id: cross-account
    text: "From the management account a budget action can apply an SCP to another account, but it cannot target EC2 or RDS instances in another account."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-controls.html
  - id: asg
    text: "Stopping an Auto Scaling group instance with a budget action is not effective alone, because Auto Scaling replaces it; also remove the launch permissions of the role."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-best-practices.html
  - id: latency
    text: "Budgets information is updated up to three times a day, typically 8 to 12 hours apart, so costs can pass a threshold before the notification to email or SNS arrives."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html
  - id: forecast-data
    text: "Budget forecasts need about five weeks of usage data, so forecast alerts do not fire before there is enough history."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-best-practices.html
  - id: reverse
    text: "A reversed budget action is not evaluated again in the same budget period unless it is reset."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-action-review.html
  - id: exempt
    text: "A policy condition on aws:PrincipalArn compares the ARN of the requesting principal, so a deny can leave out a chosen role."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html
  - id: stacksets
    text: "CloudFormation StackSets create, update and delete stacks across multiple accounts and Regions in one operation."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/what-is-cfnstacksets.html
  - id: monitor-types
    text: "AWS managed anomaly monitors track each value of a dimension and add new ones automatically; customer managed monitors watch up to 10 chosen member accounts or tag values in aggregate."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/getting-started-ad.html
  - id: account-filter
    text: "A budget in the management account can be filtered to a member account with the linked account filter, which a member account cannot use."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-create-filters.html
  - id: management-only
    text: "Anomaly monitors for linked accounts, cost allocation tags and cost categories can only be created in the management account."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/getting-started-ad.html
  - id: thresholds
    text: "Anomaly subscriptions can set an absolute and a percentage impact threshold and combine them with AND or OR."
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/getting-started-ad.html
  - id: quarantine-ou
    text: "A budget notification to SNS can start a Lambda function that moves the member account to an OU with restrictive SCPs. This move is custom automation, not one of the built-in budget actions."
    source: https://aws.amazon.com/blogs/mt/manage-cost-overruns-part-1/
  - id: ou-scp-scope
    text: "A budget action that applies an SCP to an OU affects every account in that OU."
    source: https://aws.amazon.com/blogs/mt/manage-cost-overruns-part-1/
  - id: auto-adjusting
    text: "An auto-adjusting budget sets its amount from the average cost or usage of a chosen baseline: up to 60 days for a daily budget, or up to 12 months for a monthly one."
    source: https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_budgets_HistoricalOptions.html
  - id: update-budget
    text: "The UpdateBudget API can change every part of a budget except its name and the calculated spend."
    source: https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_budgets_UpdateBudget.html
cards:
  - id: billing-and-cost-management-115
    q: "A sandbox account must be blocked from creating new resources once its budget is exceeded, with the control set from the management account. Which budget action fits?"
    a: "An SCP budget action targeting that account.\nThe management account can apply an SCP to another account."
    facts: [actions, cross-account]
  - id: billing-and-cost-management-116
    q: "A budget in the management account should stop EC2 instances that run in a member account. Can its budget action target them?"
    a: "No. Instance actions work only in the same account.\nPut the budget and action in the member account."
    trap: true
    facts: [cross-account]
  - id: billing-and-cost-management-117
    q: "A budget action stops instances in an Auto Scaling group, but new ones appear. What is missing?"
    a: "A second action that removes launch permissions from the role the group uses.\nAuto Scaling replaces stopped instances."
    trap: true
    facts: [asg]
  - id: billing-and-cost-management-118
    q: "A team relies on an actual-spend budget alert to stop a runaway workload within minutes. Why is that risky?"
    a: "Budgets data refreshes only a few times a day, so spend can rise past the threshold before the alert."
    facts: [latency]
  - id: billing-and-cost-management-119
    q: "A new account has two weeks of usage and its forecast budget alert never fires. Why?"
    a: "AWS Budgets needs about five weeks of data to forecast. Use an actual-spend threshold meanwhile."
    facts: [forecast-data]
  - id: billing-and-cost-management-120
    q: "Every account in an organization needs the same baseline budget, including accounts across many OUs. How can it be deployed without manual work in each?"
    a: "Deploy a budget template with CloudFormation StackSets to the target accounts."
    facts: [stacksets]
  - id: billing-and-cost-management-121
    q: "New member accounts join often and each needs separate anomaly detection. Which Cost Anomaly Detection monitor fits?"
    a: "An AWS managed linked account monitor, created in the management account.\nIt tracks each account and adds new ones."
    facts: [monitor-types, management-only]
  - id: billing-and-cost-management-122
    q: "Anomaly alerts should fire only when the impact is both large in dollars and large relative to expected spend. How is the subscription set?"
    a: "An absolute and a percentage threshold combined with AND."
    facts: [thresholds]
  - id: billing-and-cost-management-123
    q: "One member account in a shared OU goes over its budget and must be restricted without touching the other accounts in the OU. Which AWS design fits?"
    a: "Send the budget notification to SNS and let a Lambda function move that account to a predefined OU with restrictive SCPs.\nAn SCP on the shared OU would restrict its other accounts too. The alert alone changes nothing."
    trap: true
    facts: [quarantine-ou, ou-scp-scope]
  - id: billing-and-cost-management-126
    q: "Normal daily usage grows slowly, and the team does not want to edit its AWS Budgets limit by hand. What can it use?"
    a: "An auto-adjusting budget, which takes the amount from the average of recent periods, up to 60 days for a daily budget.\nWhen another system knows the target, call `UpdateBudget` instead."
    facts: [auto-adjusting, update-budget]
---
With many accounts, alerts must deploy themselves and actions must reach the right account. AWS Budgets acts on limits that you set or that it derives from past usage, while Cost Anomaly Detection looks for surprises.

### How it works

1. Create a budget per account, or in the management account filtered by account.
2. Attach an action at an actual or forecast threshold, automatic or with approval.
3. Deploy the same budgets to many accounts with StackSets.
4. Add managed anomaly monitors in the management account.

| Need | Choice |
|---|---|
| Block new spend in another account | SCP budget action from the management account |
| Block one group or role in its account | IAM policy budget action |
| Stop known instances | EC2 or RDS action in the same account |
| Custom steps | SNS notification that starts your own automation |
| Unknown spikes across accounts | Anomaly monitor |

When a deny could lock out responders, add a condition that leaves out the operators role. A reversed action stays off for the period unless reset.

### Exam cues

- If the question says stop spending in a member account from the top, think an SCP budget action, because the management account can apply one to another account.
- If the question says instances come back after being stopped, think removing launch permissions, because Auto Scaling replaces them.
- If the question says warn before the limit, think a forecast alert, because it fires on expected spend. It needs about five weeks of history.
- If the question says monitors must include new accounts or tag values by themselves, think AWS managed monitors, because they add new values of the dimension automatically.
- If the question says move the account that overspends to a restricted OU, think SNS and Lambda after the budget alert, because budget actions do not move accounts.
- If the question says the budget must follow recent usage without manual edits, think an auto-adjusting budget, because it takes the amount from the average of past periods.

### Remember

- Budgets update up to three times a day.
- Auto-adjusting baseline: up to 60 days for a daily budget, up to 12 months for a monthly one.
- Instance actions stay in one account; SCP actions can cross accounts from management.
- Customer managed monitors: up to 10 accounts or tag values.
- An SCP on an OU reaches all accounts in it.

> **Trap:** A budget action is not a real-time brake. Billing data arrives hours after the usage.
