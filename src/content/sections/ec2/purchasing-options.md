---
title: Purchasing options
level: foundational
order: 2
facts:
  - id: options
    text: EC2 purchasing options are On-Demand Instances, Savings Plans, Reserved Instances, Spot Instances, Dedicated Hosts, Dedicated Instances and Capacity Reservations.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html#instance-purchasing-options
  - id: on-demand
    text: On-Demand Instances are paid by the second for the instances you launch, with no commitment.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html#instance-purchasing-options
  - id: prefer-sp
    text: AWS recommends Savings Plans over Reserved Instances; both offer up to 72% off On-Demand, but Savings Plans don't tie you to an instance configuration.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-reserved-instances.html#ec2-reserved-instances
  - id: spot
    text: "Spot Instances use spare EC2 capacity at discounted prices; EC2 can reclaim that capacity, so they suit interruptible, time-flexible work such as batch processing and data analysis."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html#spot-features
  - id: spot-notice
    text: "EC2 Spot interruption notices are best effort: stop and termination notices give two minutes of warning, while a hibernation notice arrives as hibernation begins."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-instance-termination-notices.html#spot-instance-termination-notices
  - id: capacity-reservations
    text: Capacity Reservations reserve capacity for EC2 instances in a specific Availability Zone.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html#instance-purchasing-options
  - id: payment
    text: Savings Plans can be paid All Upfront, Partial Upfront or No Upfront.
    source: https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html#what-is-savings-plans
  - id: per-second
    text: On-Demand Instances are billed per second while running, with a 60-second minimum.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-on-demand-instances.html
  - id: stopped-billing
    text: "A stopped EC2 instance is not billed for usage or data transfer, but its attached EBS volumes keep being charged."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html#instance-stop-start
  - id: vcpu-quota
    text: "On-Demand Instance quotas are counted in vCPUs per account per Region, whatever the instance types; launches that would exceed the quota fail until you request an increase."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-on-demand-instances.html#ec2-on-demand-instances-limits
  - id: cr-billing
    text: "A Capacity Reservation is billed at the On-Demand rate whether or not instances run in it; Savings Plans and Regional Reserved Instances can apply their discount to it."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/capacity-reservations-pricing-billing.html
  - id: sp-hourly
    text: "Savings Plans are a commitment to a set amount of compute usage per hour for one or three years, in exchange for lower prices than On-Demand; they are a pricing model, not reserved capacity."
    source: https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html
  - id: scheduled-unavailable
    text: Scheduled Instances are no longer available for purchase.
    source: https://docs.aws.amazon.com/cli/latest/reference/ec2/purchase-scheduled-instances.html
  - id: host-billing
    text: "On-Demand Dedicated Host pricing varies by instance family and Region, and the allocated host is billed regardless of the number or size of instances on it."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-hosts-billing.html
  - id: host-payment
    text: "Dedicated Host pricing varies with the payment option."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-hosts-billing.html
  - id: dedicated-instance-billing
    text: "Dedicated Instances are billed for instance usage on single-tenant hardware."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html
  - id: on-demand-interruption-control
    text: "On-Demand EC2 customers choose when to stop, hibernate or terminate their instances; Spot Instances can also be interrupted when EC2 reclaims capacity."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html#key-differences-spot-on-demand
  - id: free-tier-eligibility
    text: "EC2 Free Tier lists eligible instance types and provides usage credits for eligible accounts."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-free-tier-usage.html
  - id: ri-hourly-benefit
    text: One EC2 Reserved Instance billing benefit covers at most 3,600 seconds of matching instance usage per clock-hour; excess usage is billed at On-Demand rates.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts-reserved-instances-application.html
  - id: dedicated-instance
    text: Dedicated Instances run on single-tenant hardware; they don't give the host-level visibility, placement control or per-core licensing of Dedicated Hosts.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-hosts-overview.html#dedicated-hosts-overview
  - id: dedicated-host
    text: A Dedicated Host is a physical server fully dedicated to your instances, which lets you bring per-socket, per-core or per-VM software licenses.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html#instance-purchasing-options
  - id: regional
    text: A regional Reserved Instance doesn't reserve capacity, but its discount applies in any Availability Zone of the Region and, for Linux/Unix with default tenancy, to any size within the instance family.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/reserved-instances-scope.html#reserved-instances-regional-zonal-differences
  - id: zonal
    text: A zonal Reserved Instance reserves capacity in a specific Availability Zone, and its discount applies only to that AZ, instance family and size.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/reserved-instances-scope.html#reserved-instances-regional-zonal-differences
cards:
  - id: ec2-237
    q: "How should a new AWS account check whether an EC2 instance qualifies for Free Tier usage?"
    a: "Check the current eligible instance types and the account credits."
    facts: [free-tier-eligibility]
  - id: ec2-037
    q: A batch job can stop and restart at any time. Which EC2 purchasing option is cheapest?
    a: Spot Instances, which use spare capacity at steep discounts and can be interrupted.
    facts: [spot]
  - id: ec2-039
    q: A developer needs an EC2 instance for a short test of unknown length with no commitment. Which purchasing option fits?
    a: On-Demand Instances, billed by the second with no commitment.
    facts: [on-demand]
  - id: ec2-041
    q: A company needs guaranteed EC2 capacity in one Availability Zone for a launch event, without a long-term commitment. Which option fits?
    a: On-Demand Capacity Reservations, which reserve capacity in a specific AZ.
    facts: [capacity-reservations]
  - id: ec2-042
    q: Should a production database that must never stop run on Spot Instances to save money?
    a: No. Spot capacity can be interrupted, and interruption notices are best effort. Use On-Demand capacity with a suitable discount if needed.
    trap: true
    facts: [spot, spot-notice]
  - id: ec2-043
    q: Which is AWS's recommended commitment-based discount for EC2 today, Savings Plans or Reserved Instances?
    a: Savings Plans. Both offer up to 72% off On-Demand, but Savings Plans don't lock you into an instance configuration.
    facts: [prefer-sp]
  - id: ec2-051
    q: What is the minimum billing period when an EC2 On-Demand Instance starts?
    a: 60 seconds. After that, On-Demand Instances are billed per second.
    facts: [per-second]
  - id: ec2-086
    q: "In which instance state is only EBS storage billed, not the instance itself?"
    a: "Stopped. Instance usage stops being billed, but attached EBS volumes are still charged."
    facts: [stopped-billing]
  - id: ec2-089
    q: "A script launching many On-Demand instances in one Region fails after a few dozen succeed. What limit is likely involved?"
    a: "The On-Demand Instance quota, measured in vCPUs per account per Region. Request an increase through Service Quotas."
    facts: [vcpu-quota]
  - id: ec2-105
    q: "A team buys a Compute Savings Plan to be sure capacity exists for a big launch. Is that enough?"
    a: "No. Savings Plans only lower prices for committed hourly usage; to hold capacity in an Availability Zone, use an On-Demand Capacity Reservation."
    trap: true
    facts: [sp-hourly, cr-billing]
  - id: ec2-206
    q: "Why must an Amazon EC2 batch workload tolerate interruptions before it uses Spot Instances?"
    a: "EC2 can reclaim the spare capacity. Spot fits work that can tolerate interruptions."
    facts: [spot]
  - id: ec2-212
    q: "An Amazon EC2 workload cannot tolerate spare capacity being reclaimed. Which purchasing option gives the customer control of stop, hibernate and termination timing?"
    a: "On-Demand Instances. Spot Instances can be interrupted when EC2 needs their capacity."
    facts: [on-demand-interruption-control]
  - id: ec2-127
    q: Does an Amazon EC2 Dedicated Instance provide the same physical host visibility and per-core licensing support as a Dedicated Host?
    a: No. Dedicated Instances run on single-tenant hardware, but only Dedicated Hosts give host-level visibility, placement control and per-core software licensing.
    trap: true
    facts: [dedicated-instance, dedicated-host]
  - id: ec2-044
    q: What is the difference between a regional and a zonal EC2 Reserved Instance?
    a: "- Regional: no capacity reservation; discount applies in any AZ and, for Linux, any size in the family\n- Zonal: reserves capacity in one AZ; discount only for that AZ, family and size"
    facts: [regional, zonal]
  - id: ec2-049
    q: Does a regional Reserved Instance guarantee EC2 capacity?
    a: No. Only a zonal Reserved Instance (or a Capacity Reservation) reserves capacity, in one AZ.
    trap: true
    facts: [regional, zonal]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: []
  - date: 2026-12-14
    note: "Clarified Spot reclamation and commitment discount matching."
    cards: []
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [ec2-127]
---
Amazon EC2 charges the same instance in different ways depending on how much you commit and how much interruption you accept. Choosing well can cut compute costs sharply.

### How it works

| Option | Main distinction |
|---|---|---|
| On-Demand | No commitment; billed per second while running |
| Savings Plans | A commitment to hourly compute usage for 1 or 3 years |
| Reserved Instances | A commitment tied to an instance configuration; up to 72% off On-Demand |
| Spot Instances | Discounted spare capacity that EC2 can reclaim |
| Dedicated Hosts | On-Demand pricing bills the allocated host regardless of the number or size of its instances |
| Dedicated Instances | Instance usage is billed on single-tenant hardware |
| Capacity Reservations | Reserve EC2 capacity in a specific Availability Zone |

1. Start with On-Demand while usage is unknown.
2. Cover steady usage with Savings Plans; AWS recommends them over Reserved Instances.
3. Move fault-tolerant work to Spot. Notices are best effort; stop and termination notices give two minutes, while hibernation begins immediately.
4. On-Demand Dedicated Host pricing varies by instance family and Region; the allocated host is billed regardless of the number or size of instances on it.

Spot uses spare capacity that EC2 can reclaim. Select it for work that can tolerate interruptions and flexible run times.

On-Demand gives the customer control of interruption timing. Spot also permits EC2 to reclaim capacity, so account for that operational difference when choosing a purchasing option.

### Exam cues

- If the question says choose an EC2 instance for Free Tier usage, think eligible instance types and available credits, because both affect the benefit.
- If the question compares On-Demand Dedicated Host and Dedicated Instance costs, think per host versus per instance, because the allocated host is billed regardless of its instance count.
- If the question says buy a new Scheduled Instance, think unavailable, because EC2 no longer sells Scheduled Instances.
- If the question says commit to a set amount of compute usage per hour for one or three years, think Savings Plans.
- If the question says can be interrupted or flexible start times, think Spot.
- If the question says short-term, unpredictable, no commitment, think On-Demand.
- If the question says reserve EC2 capacity in one Availability Zone, think Capacity Reservations.
- If the question says reserve EC2 capacity in one Availability Zone, think a zonal Reserved Instance or a Capacity Reservation, because a regional Reserved Instance gives a discount without reserving capacity.

### Remember

- One Reserved Instance benefit covers up to 3,600 seconds of matching usage per clock-hour.
- Savings Plans: 1 or 3 years; Savings Plans and Reserved Instances can offer up to 72% off On-Demand.
- Spot notices: best effort; two minutes for stop or termination, immediate hibernation.
- Savings Plans payment: All Upfront, Partial Upfront or No Upfront.
- On-Demand: per second, 60-second minimum.
- Dedicated Hosts, not Dedicated Instances, give host-level visibility, placement control and per-core licensing.

> **Trap:** A Savings Plan is a pricing model, not reserved capacity. Use a Capacity Reservation when the requirement is to reserve capacity in an Availability Zone.
