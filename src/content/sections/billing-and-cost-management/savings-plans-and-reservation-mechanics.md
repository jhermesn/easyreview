---
title: How Savings Plans and reservations apply across accounts
level: professional
order: 140
facts:
  - id: order
    text: "Savings Plans apply after EC2 Reserved Instances, with EC2 Instance Savings Plans before the broader Compute Savings Plans, and go first to the usage with the highest savings percentage."
    source: https://docs.aws.amazon.com/savingsplans/latest/userguide/sp-applying.html
  - id: owner-first
    text: "A commitment applies first to the account that owns it; by default any remaining discount goes to the other sharing-activated accounts in the organization."
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/ri-turn-off.html
  - id: group-modes
    text: "Prioritized group sharing serves a defined group first and then other sharing-activated accounts; restricted sharing never leaves the group, even when capacity goes unused."
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/ri-turn-off.html
  - id: level-sharing
    text: "Level sharing names the accounts that can use one specific Reserved Instance or Savings Plan, and it overrides group sharing for that commitment."
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/ri-turn-off.html
  - id: activation
    text: "The management account controls sharing, and both the account that owns a commitment and the account that receives the discount must have it activated."
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/ri-turn-off.html
  - id: hourly
    text: "Each hour's Savings Plans commitment can be used only within that hour and is not carried over."
    source: https://docs.aws.amazon.com/savingsplans/latest/userguide/sp-applying.html
  - id: utilization
    text: "Savings Plans utilization is the percentage of the commitment that your usage consumes."
    source: https://docs.aws.amazon.com/savingsplans/latest/userguide/ce-sp-usingPR.html
  - id: coverage
    text: "Savings Plans coverage is the percentage of applicable usage cost that Savings Plans cover."
    source: https://docs.aws.amazon.com/savingsplans/latest/userguide/ce-sp-usingCR.html
  - id: sizing
    text: "AWS advises rightsizing before buying Savings Plans, and recommendations can be based on the last 7, 30 or 60 days of history."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/optimize-costs-microsoft-workloads/savings-plans.html
  - id: staggered
    text: "For growing but predictable workloads, AWS describes staggered commitments: buying portions at different times as a ladder instead of all at once."
    source: https://docs.aws.amazon.com/decision-guides/latest/ec2-purchasing-options-aws-how-to-choose/ec2-purchasing-options-aws-how-to-choose.html
  - id: scp-scope
    text: "SCPs limit what IAM users and roles in member accounts can do, and they do not affect the management account."
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html
  - id: purchase-action
    text: "Buying a Savings Plan is the IAM action savingsplans:CreateSavingsPlan."
    source: https://docs.aws.amazon.com/savingsplans/latest/userguide/identity-access-management.html
cards:
  - id: billing-and-cost-management-066
    q: "An account has EC2 Reserved Instances, an EC2 Instance Savings Plan and a Compute Savings Plan that all match some of its usage. In what order do the discounts apply?"
    a: "Reserved Instances, then the EC2 Instance Savings Plan, then the Compute Savings Plan.\nThe narrower plan goes before the broader one."
    facts: [order]
  - id: billing-and-cost-management-067
    q: "A Compute Savings Plan cannot cover all eligible usage in an hour. Which usage gets the discount first?"
    a: "The usage with the highest savings percentage compared with On-Demand, not the largest or oldest resource."
    trap: true
    facts: [order]
  - id: billing-and-cost-management-068
    q: "A business unit buys a Savings Plan in its own member account. It wants first use kept inside its group of accounts, but no unused commitment wasted. Which sharing mode fits?"
    a: "Prioritized group sharing.\nThe owner and its group are served first, then other sharing-activated accounts."
    facts: [group-modes, owner-first]
  - id: billing-and-cost-management-069
    q: "A Savings Plan must never discount usage outside a defined set of accounts, even if part of it is unused. Which sharing mode fits?"
    a: "Restricted sharing.\nThe price is possible waste, since unused commitment is not passed to other accounts."
    facts: [group-modes]
  - id: billing-and-cost-management-070
    q: "One Savings Plan was bought for a single project, while all other commitments stay shared across the organization. How can only that plan be limited?"
    a: "Set level sharing on that plan with the project accounts, in restricted mode.\nIt overrides group sharing for that commitment only."
    facts: [level-sharing, group-modes]
  - id: billing-and-cost-management-071
    q: "A Savings Plan is underused at night and fully used by day. Does the unused night commitment raise the discount available the next day?"
    a: "No. Each hour's commitment is used in that hour or lost."
    trap: true
    facts: [hourly]
  - id: billing-and-cost-management-072
    q: "A Savings Plans report shows 100% utilization and 40% coverage. What does that mean?"
    a: "All of the commitment is being used, but only 40% of applicable usage cost is covered.\nThere may be room to commit more if that usage is steady."
    facts: [utilization, coverage]
  - id: billing-and-cost-management-073
    q: "A team plans a large Savings Plans purchase for EC2 instances that are clearly oversized. What should it do first?"
    a: "Rightsize, then size the commitment from the remaining steady usage.\nThe recommendation is built from past usage, including the oversizing."
    facts: [sizing]
  - id: billing-and-cost-management-074
    q: "Steady compute usage keeps growing. How can a company buy Savings Plans without committing to the whole amount on one date?"
    a: "Buy portions at different times, a ladder of staggered commitments that follows growth."
    facts: [staggered]
  - id: billing-and-cost-management-075
    q: "An organization attaches an SCP to the root that denies savingsplans:CreateSavingsPlan. Can a Savings Plan still be bought anywhere?"
    a: "Yes, in the management account. SCPs limit member accounts only."
    trap: true
    facts: [scp-scope, purchase-action]
---
A Savings Plan or Reserved Instance is bought in one account, but its discount can move across an organization. Who receives it, and in what order, decides how large the commitment should be. Think of it as a queue: the owner is served first, then whoever the sharing settings allow.

### How it works

1. Each hour, EC2 Reserved Instances apply first. EC2 Instance Savings Plans come next, then Compute Savings Plans.
2. The account that owns a commitment is served first.
3. What remains goes to other accounts, as sharing preferences allow. Among eligible usage, the highest savings percentage wins.
4. Commitment left at the end of the hour is lost.

| Sharing choice | Where the remaining discount goes | Use when |
|---|---|---|
| Organization-wide (default) | All sharing-activated accounts | The goal is the highest total discount |
| Prioritized group | The group, then the rest | A unit should benefit first without waste |
| Restricted group | The group only | A unit's discount must not leave it |
| Level sharing | Accounts named on one commitment | One purchase belongs to one team or project |

Two measures describe a plan. Utilization is how much of the commitment is used. Coverage is how much of the applicable usage is discounted. Buying more raises coverage, but any part that usage cannot fill in an hour lowers utilization.

### Exam cues

- If the question says a business unit keeps its discount first but nothing is wasted, think prioritized sharing, because leftovers still reach other accounts.
- If the question says a discount must never leave certain accounts, think restricted sharing, because it holds even with unused commitment.
- If the question says one specific plan is for one team, think level sharing, because it applies per commitment.
- If the question says a member account's plan helps nobody else, check sharing activation, because both owner and receiver need it.
- If the question says stop member accounts from buying commitments, think an SCP, because it limits IAM principals in member accounts.

### Remember

- Order: Reserved Instances, EC2 Instance Savings Plans, Compute Savings Plans.
- Owner first; open sharing is the default.
- No carry-over between hours.
- Recommendation history: 7, 30 or 60 days, after rightsizing.

> **Trap:** An SCP cannot block a purchase made in the management account.

> **Trap:** A plan bought in a member account helps other accounts only through sharing. Turning sharing off for that account keeps the discount to itself.
