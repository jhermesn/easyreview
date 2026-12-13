---
title: "PLACEHOLDER ec2/more-essentials"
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
    q: "What limits an exchange of a Convertible Reserved Instance?"
    a: "The new reservation must be of equal or higher value. Family, operating system and tenancy can change, with no limit on the number of exchanges."
    trap: true
    facts: [convertible-exchange-value]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
