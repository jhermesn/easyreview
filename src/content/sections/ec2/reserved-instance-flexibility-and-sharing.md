---
title: Reserved Instance flexibility and sharing
level: foundational
order: 3
facts:
  - id: scope
    text: A Reserved Instance's scope is regional or zonal, and the scope doesn't change its price.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/reserved-instances-scope.html#reserved-instances-scope
  - id: regional
    text: A regional Reserved Instance doesn't reserve capacity, but its discount applies in any Availability Zone of the Region and, for Linux/Unix with default tenancy, to any size within the instance family.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/reserved-instances-scope.html#reserved-instances-regional-zonal-differences
  - id: zonal
    text: A zonal Reserved Instance reserves capacity in a specific Availability Zone, and its discount applies only to that AZ, instance family and size.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/reserved-instances-scope.html#reserved-instances-regional-zonal-differences
  - id: term
    text: Reserved Instances are bought for one or three years; the three-year term gives a bigger discount.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-reserved-instances.html#ri-pricing-variable-term-commitment
  - id: classes
    text: Standard Reserved Instances give the biggest discount and can only be modified; Convertible Reserved Instances give a lower discount and can be exchanged.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-reserved-instances.html#ri-pricing-variable-offering-class
  - id: sharing
    text: The management account of an organization controls Reserved Instance and Savings Plans discount sharing across its accounts, organization-wide, by account group or per account.
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/ri-turn-off.html#ri-turn-off
  - id: payment-options
    text: Reserved Instances can be paid All Upfront, Partial Upfront or No Upfront; with Partial or No Upfront the rest is billed monthly over the term.
    source: https://aws.amazon.com/ec2/pricing/reserved-instances/
  - id: convertible-exchange-value
    text: "A Convertible Reserved Instance can be exchanged any number of times for a different instance family, operating system or tenancy, as long as the new reservation is of equal or higher value."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-convertible-exchange.html#ri-convertible-exchange
  - id: upfront-discount
    text: The All Upfront Reserved Instance payment option provides the largest discount compared with On-Demand pricing.
    source: https://aws.amazon.com/ec2/pricing/reserved-instances/pricing/
  - id: convertible-payment-exchange
    text: Convertible Reserved Instances with All Upfront or Partial Upfront payment cannot be exchanged for No Upfront reservations.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-convertible-exchange.html
  - id: upfront-payment-discount
    text: Reserved Instances generally offer greater savings when more is paid upfront.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-reserved-instances.html
cards:
  - id: ec2-044
    q: What is the difference between a regional and a zonal EC2 Reserved Instance?
    a: "- Regional: no capacity reservation; discount applies in any AZ and, for Linux, any size in the family\n- Zonal: reserves capacity in one AZ; discount only for that AZ, family and size"
    facts: [regional, zonal]
  - id: ec2-045
    q: A company bought a regional Linux Reserved Instance for m5.xlarge and now runs two m5.large instances in the same Region. Does the discount still apply?
    a: Yes. Regional Linux/Unix Reserved Instances with default tenancy have instance size flexibility within the family.
    facts: [regional]
  - id: ec2-046
    q: Which EC2 Reserved Instance class can be exchanged for a different configuration?
    a: Convertible. Standard RIs give a bigger discount but can only be modified, not exchanged.
    facts: [classes]
  - id: ec2-047
    q: A company has Reserved Instances in one account of an AWS Organization. Can other accounts in the organization benefit from the discount?
    a: Yes. The management account controls RI and Savings Plans discount sharing across the organization's accounts.
    facts: [sharing]
  - id: ec2-049
    q: Does a regional Reserved Instance guarantee EC2 capacity?
    a: No. Only a zonal Reserved Instance (or a Capacity Reservation) reserves capacity, in one AZ.
    trap: true
    facts: [regional, zonal]
  - id: ec2-055
    q: What payment options can a company choose when it buys EC2 Reserved Instances?
    a: "All Upfront, Partial Upfront or No Upfront.\nWith Partial or No Upfront, the remaining balance is billed monthly over the term."
    facts: [payment-options]
  - id: ec2-085
    q: "What limits an exchange of a Convertible Reserved Instance?"
    a: "The new reservation must be of equal or higher value. Family, operating system and tenancy can change, with no limit on the number of exchanges."
    trap: true
    facts: [convertible-exchange-value]
  - id: ec2-126
    q: Which EC2 Reserved Instance payment option gives the largest discount compared with On-Demand pricing?
    a: All Upfront, which pays the entire reservation term in advance.
    facts: [upfront-discount, payment-options]
  - id: ec2-143
    q: Which Amazon EC2 Reserved Instance term length gives a bigger discount, one year or three years?
    a: Three years. Reserved Instances are bought for one-year or three-year terms, and the three-year term gives a larger discount.
    facts: [term]
  - id: ec2-146
    q: How does the upfront payment generally affect the discount for an EC2 Reserved Instance?
    a: Paying more upfront generally increases the savings.
    facts: [upfront-payment-discount]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [ec2-143]
---
Reserved Instances are discounts on EC2 usage that matches their attributes. Their scope decides how flexible the discount is and whether it reserves capacity. In AWS Organizations, the discount can be shared across accounts.

### How it works

1. Buy for one or three years; three years saves more.
2. Pick the class: Standard (biggest discount, modify only) or Convertible (exchangeable).
3. Pick the scope: regional for flexibility, zonal for a capacity reservation.
4. In an organization, the management account decides how discounts are shared among accounts.

| Scope | Reserves capacity | AZ flexibility | Size flexibility |
|---|---|---|---|
| Regional | No | Any AZ in the Region | Within the family (Linux/Unix, default tenancy) |
| Zonal | Yes, in one AZ | No | No |

### Exam cues

- If the question compares EC2 Reserved Instance payment discounts, think greater upfront payment, because it generally gives greater savings.
- If the question says exchange an upfront Convertible Reserved Instance for No Upfront, think unavailable, because that exchange is not allowed.
- If the question says maximize the Reserved Instance payment discount, think All Upfront, because it provides the largest discount against On-Demand pricing.
- If the question says RI discount across instance sizes, think regional RI size flexibility.
- If the question says reserve capacity in an AZ, think zonal RI or Capacity Reservation.
- If the question says share RI discounts across accounts, think AWS Organizations consolidated billing.
- If the question says change instance family during the term, think Convertible RIs or Savings Plans.

### Remember

- Scope doesn't change the price.
- Standard: modify only; Convertible: exchange.
- RI payment: All Upfront, Partial Upfront, No Upfront.

> **Trap:** Size flexibility applies only to regional RIs on Linux/Unix with default tenancy, not to Windows or zonal RIs.
