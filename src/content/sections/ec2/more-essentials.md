---
title: Reserved Instance payments and exchanges
level: foundational
order: 140
facts:
  - id: sharing
    text: The management account of an organization controls Reserved Instance and Savings Plans discount sharing across its accounts, organization-wide, by account group or per account.
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/ri-turn-off.html#ri-turn-off
  - id: payment-options
    text: Reserved Instances can be paid All Upfront, Partial Upfront or No Upfront; with Partial or No Upfront the rest is billed monthly over the term.
    source: https://aws.amazon.com/ec2/pricing/reserved-instances/
  - id: convertible-exchange-value
    text: "A Convertible Reserved Instance can be exchanged any number of times for a different instance family, operating system or tenancy, as long as the new reservation is of equal or higher value."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-convertible-exchange.html#ri-convertible-exchange
cards:
  - id: ec2-047
    q: A company has Reserved Instances in one account of an AWS Organization. Can other accounts in the organization benefit from the discount?
    a: Yes. The management account controls RI and Savings Plans discount sharing across the organization's accounts.
    facts: [sharing]
  - id: ec2-055
    q: What payment options can a company choose when it buys EC2 Reserved Instances?
    a: "All Upfront, Partial Upfront or No Upfront.\nWith Partial or No Upfront, the remaining balance is billed monthly over the term."
    facts: [payment-options]
  - id: ec2-085
    q: "An Amazon EC2 workload may later need a different instance family, operating system or tenancy. What exchange flexibility does a Convertible Reserved Instance provide?"
    a: "An EC2 Convertible Reserved Instance supports exchanges when those requirements change."
    trap: true
    facts: [convertible-exchange-value]
---
EC2 Reserved Instances have payment options and can share discounts across accounts in an organization. Convertible Reserved Instances can also be exchanged when the required configuration changes.

### How it works

1. Choose All Upfront, Partial Upfront or No Upfront when paying for a Reserved Instance. With Partial or No Upfront, the rest is billed monthly over the term.
2. The organization's management account controls sharing of Reserved Instance and Savings Plans discounts across accounts, account groups or the organization.
3. Exchange a Convertible Reserved Instance for a reservation of equal or higher value. The instance family, operating system or tenancy can change.

### Exam cues

- If the question says another account needs a Reserved Instance discount, think discount sharing, because the management account controls sharing across the organization.
- If the question says pay for a Reserved Instance over the term, think Partial Upfront or No Upfront, because the remaining balance is billed monthly.
- If the question says change the instance family, operating system or tenancy of a Convertible Reserved Instance, think exchange, because those attributes can change when the new reservation has equal or higher value.

### Remember

- Payment options: All Upfront, Partial Upfront or No Upfront.
- Convertible exchanges have no limit on their number.

> **Trap:** A Convertible Reserved Instance can be exchanged more than once, but the new reservation must be of equal or higher value.
