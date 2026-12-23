---
title: Reserved Instance matching and Dedicated Instance fees
level: professional
order: 250
facts:
  - id: bill-discount
    text: A Reserved Instance is a billing discount applied automatically to running On-Demand usage that matches its attributes, not an instance you launch.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/apply_ri.html
  - id: smallest-first
    text: A regional Reserved Instance with size flexibility is applied from the smallest to the largest running size in its family, using normalization factors such as 4 for large, 8 for xlarge and 16 for 2xlarge.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/apply_ri.html
  - id: partial
    text: When a running instance is larger than a size-flexible regional Reserved Instance, the discount covers only the matching share of its usage and the rest is charged at the On-Demand rate.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/apply_ri.html
  - id: no-size-flex
    text: Size flexibility does not apply to zonal Reserved Instances, to dedicated tenancy, to Windows Server, RHEL or SUSE Linux Enterprise Server, or to some families such as G5 and P5.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/apply_ri.html
  - id: owner-first
    text: In an organization, Reserved Instances apply first to usage in the account that bought them and then to matching usage in other accounts.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/apply_ri.html
  - id: zonal-unused
    text: A zonal Reserved Instance left unused by its owner discounts matching usage in the same Availability Zone in another account of the organization, before the regional Reserved Instances that account owns.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/apply_ri.html
  - id: capacity-not-shared
    text: A zonal Reserved Instance reserves capacity for the owning account only; sharing capacity with other accounts needs On-Demand Capacity Reservations.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/apply_ri.html
  - id: closed-account
    text: If the account that bought a Reserved Instance is closed, the payer account keeps being charged for it until it expires.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts-reserved-instances-application.html
  - id: dedicated-region-fee
    text: Dedicated Instances cost an hourly usage fee per instance plus one hourly fee for the Region, charged once however many Dedicated Instances run there.
    source: https://aws.amazon.com/ec2/pricing/dedicated-instances/
cards:
  - id: ec2-268
    q: A regional Linux Reserved Instance for m6i.large is the only one in the account, and one m6i.xlarge runs. What does the company pay for that instance?
    a: "Half of its usage gets the discount and half is charged at the On-Demand rate.\nA large counts as 4 units and an xlarge as 8."
    facts: [smallest-first, partial]
  - id: ec2-269
    q: A zonal EC2 Reserved Instance in account A has no matching instance. Account B in the same organization runs a matching instance in the same Availability Zone. Who benefits?
    a: "Account B gets the discount on that usage.\nThe zone, family, size, platform and tenancy must all match."
    facts: [zonal-unused, owner-first, no-size-flex]
  - id: ec2-270
    q: Account A owns a zonal EC2 Reserved Instance and shares discounts in its organization. Can account B rely on it for launch capacity in that zone?
    a: "No. The discount can reach account B, but the reserved capacity stays with account A.\nShare an On-Demand Capacity Reservation when another account needs the capacity."
    trap: true
    facts: [capacity-not-shared, zonal-unused]
  - id: ec2-271
    q: A company bought a regional Reserved Instance for a Windows m6i.2xlarge and then split the work over four m6i.large Windows instances. Does the discount follow?
    a: "No. Reserved Instances for Windows Server have no size flexibility, so the size must match.\nA regional Linux Reserved Instance with default tenancy would follow the family."
    trap: true
    facts: [no-size-flex, smallest-first]
  - id: ec2-272
    q: A regional EC2 Reserved Instance could cover either several small instances or one large instance of its family. Which usage gets the discount first?
    a: The smallest sizes first, then larger ones until its normalized units run out.
    facts: [smallest-first]
  - id: ec2-273
    q: A member account that bought EC2 Reserved Instances is closed before their term ends. Who pays the remaining term?
    a: "The payer account of the organization, until the Reserved Instances expire.\nClosing the account does not cancel the commitment."
    trap: true
    facts: [closed-account]
  - id: ec2-267
    q: A company runs one small EC2 Dedicated Instance in each of three Regions. Which charge does it pay three times, besides the instance usage?
    a: "The hourly Dedicated fee per Region.\nIt is charged once per Region where a Dedicated Instance runs, whatever the number of instances, so spreading a few of them over many Regions costs more."
    trap: true
    facts: [dedicated-region-fee]
---

A Reserved Instance never runs anything. It is a discount that AWS matches every hour against usage that already exists. Predicting the bill means knowing which usage it reaches first and what happens to the part it cannot cover. Dedicated Instances add a fee of their own to that bill.

### How it works

1. AWS looks for running On-Demand usage whose attributes match the Reserved Instance, first in the account that bought it.
2. A regional Reserved Instance with size flexibility covers the smallest sizes of its family first. Each size has a number of normalized units: 4 for large, 8 for xlarge, 16 for 2xlarge.
3. If the units run out inside a larger instance, the uncovered share is charged at the On-Demand rate.
4. What the owner does not use can go to matching usage in other accounts of the organization. Unused zonal Reserved Instances from other accounts apply before the regional ones an account owns.
5. The discount can cross accounts. Reserved capacity cannot.

| Reserved Instance | Size flexible | Unused discount reaches | Capacity |
|---|---|---|---|
| Regional, Linux, default tenancy | Yes, inside the family | Any zone of the Region, other accounts | None |
| Regional, Windows, RHEL or SUSE | No | Same size in any zone, other accounts | None |
| Zonal | No | Same size in the same zone, other accounts | Owner account only |

### Exam cues

- If the question says a small Reserved Instance and a bigger running instance of the same family, think a partial discount, because normalized units cover part of its usage.
- If the question says an unused zonal Reserved Instance in one account, think matching usage in the same zone of another account, because the organization is billed as one account.
- If the question says another account needs guaranteed capacity, think a shared On-Demand Capacity Reservation, because a zonal Reserved Instance holds capacity only for its owner.
- If the question says Windows instances of mixed sizes, think no size flexibility, because it does not apply to Windows Reserved Instances.
- If the question says a few Dedicated Instances spread over many Regions, think the hourly fee per Region, because each Region with one of them adds that fee.

### Remember

- Units: large 4, xlarge 8, 2xlarge 16.
- Smallest size first, owner account first.
- A closed account leaves its Reserved Instance charges with the payer account.
- Dedicated Instances: usage per instance plus one hourly fee per Region, whatever their number.

> **Trap:** Sharing a zonal Reserved Instance discount in an organization does not share its capacity.
