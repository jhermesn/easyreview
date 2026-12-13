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
  - id: savings-plans
    text: Savings Plans give lower prices in exchange for a commitment to a consistent amount of usage, in USD per hour, for 1 or 3 years.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html#instance-purchasing-options
  - id: savings-72
    text: Savings Plans can save up to 72% on compute; Compute Savings Plans apply regardless of instance family, size, OS, tenancy or Region, and also to AWS Fargate and AWS Lambda.
    source: https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html#what-is-savings-plans
  - id: reserved
    text: Reserved Instances lower costs in exchange for a commitment to a consistent instance configuration, including instance type and Region, for 1 or 3 years; they are a billing discount, not physical instances.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-reserved-instances.html#ec2-reserved-instances
  - id: prefer-sp
    text: AWS recommends Savings Plans over Reserved Instances; both offer up to 72% off On-Demand, but Savings Plans don't tie you to an instance configuration.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-reserved-instances.html#ec2-reserved-instances
  - id: spot
    text: Spot Instances use spare EC2 capacity at steep discounts and suit applications that are flexible about when they run and can be interrupted, such as batch jobs, data analysis and background processing.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html#using-spot-instances
  - id: spot-notice
    text: "EC2 Spot interruption notices are best effort: stop and termination notices give two minutes of warning, while a hibernation notice arrives as hibernation begins."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-instance-termination-notices.html#spot-instance-termination-notices
  - id: dedicated-host
    text: A Dedicated Host is a physical server fully dedicated to your instances, which lets you bring per-socket, per-core or per-VM software licenses.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html#instance-purchasing-options
  - id: dedicated-instance
    text: Dedicated Instances run on single-tenant hardware; they don't give the host-level visibility, placement control or per-core licensing of Dedicated Hosts.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-hosts-overview.html#dedicated-hosts-overview
  - id: capacity-reservations
    text: Capacity Reservations reserve capacity for EC2 instances in a specific Availability Zone.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html#instance-purchasing-options
  - id: payment
    text: Savings Plans can be paid All Upfront, Partial Upfront or No Upfront.
    source: https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html#what-is-savings-plans
  - id: per-second
    text: On-Demand Instances are billed per second while running, with a 60-second minimum.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-on-demand-instances.html
  - id: spot-90
    text: Spot Instances are available at up to a 90% discount compared with On-Demand prices.
    source: https://aws.amazon.com/ec2/spot/
  - id: sp-types
    text: "There are four Savings Plans types: Compute, EC2 Instance, Database and SageMaker AI Savings Plans."
    source: https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html
  - id: sp-rates
    text: EC2 Instance Savings Plans save up to 72% for a commitment to one instance family in one Region; Compute Savings Plans save up to 66% but apply across instance families, Regions, Fargate and Lambda.
    source: https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html
  - id: stopped-billing
    text: "A stopped EC2 instance is not billed for usage or data transfer, but its attached EBS volumes keep being charged."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html#instance-stop-start
  - id: sql-license-included
    text: "EC2 instances can run Microsoft SQL Server with the license included from AWS, launched from license-included Windows AMIs, or with licenses you bring yourself."
    source: https://docs.aws.amazon.com/sql-server-ec2/latest/userguide/sql-server-on-ec2-licensing.html#sql-server-on-ec2-licensing
  - id: vcpu-quota
    text: "On-Demand Instance quotas are counted in vCPUs per account per Region, whatever the instance types; launches that would exceed the quota fail until you request an increase."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-on-demand-instances.html#ec2-on-demand-instances-limits
  - id: cr-billing
    text: "A Capacity Reservation is billed at the On-Demand rate whether or not instances run in it; Savings Plans and Regional Reserved Instances can apply their discount to it."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/capacity-reservations-pricing-billing.html
  - id: cr-matching
    text: "An open Capacity Reservation is used automatically by any running or new instance with matching type, platform and Availability Zone; a targeted one only by instances that name it, and future-dated reservations start as targeted."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/cr-concepts.html#cr-instance-eligibility
  - id: sp-hourly
    text: "Savings Plans are a commitment to a set amount of compute usage per hour for one or three years, in exchange for lower prices than On-Demand; they are a pricing model, not reserved capacity."
    source: https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html
  - id: scheduled-unavailable
    text: Scheduled Instances are no longer available for purchase.
    source: https://docs.aws.amazon.com/cli/latest/reference/ec2/purchase-scheduled-instances.html
  - id: spot-price-trends
    text: EC2 Spot prices adjust gradually with long-term trends in spare capacity supply and demand.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances-history.html
  - id: capacity-request-failure
    text: An EC2 Capacity Reservation request can fail if sufficient capacity is unavailable.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/capacity-reservations-create.html
  - id: cr-immediate
    text: "An immediate Capacity Reservation has no term commitment and can be canceled at any time."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html
  - id: cr-placement
    text: "Capacity Reservations support cluster and Precision Time placement groups."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/cr-cpg.html#cr-pg-supported-strategies
  - id: cr-host
    text: "Capacity Reservations cannot be used with Dedicated Hosts."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html
  - id: cr-sharing
    text: "A Capacity Reservation cannot be transferred to another account, but eligible reservations can be shared."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html
  - id: spot-interruption-action
    text: "A Spot Instance interruption can terminate, stop or hibernate the instance, depending on its configured interruption behavior."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-interruptions.html
  - id: host-billing
    text: "On-Demand Dedicated Host pricing varies by instance family and Region, and the allocated host is billed regardless of the number or size of instances on it."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-hosts-billing.html
  - id: host-payment
    text: "Dedicated Host pricing varies with the payment option."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-hosts-billing.html
  - id: dedicated-instance-billing
    text: "Dedicated Instances are billed for instance usage on single-tenant hardware."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html
  - id: spot-lowest-price
    text: The Spot Fleet lowestPrice strategy chooses by price rather than capacity availability and has a high interruption risk.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-allocation-strategy.html
cards:
  - id: ec2-036
    q: A company runs a steady workload on EC2 for the next three years but may change instance families. Which purchasing option saves the most while staying flexible?
    a: A Compute Savings Plan, which applies across instance family, size, OS, tenancy and Region, plus Fargate and Lambda.
    facts: [savings-plans, savings-72]
  - id: ec2-037
    q: A batch job can stop and restart at any time. Which EC2 purchasing option is cheapest?
    a: Spot Instances, which use spare capacity at steep discounts and can be interrupted.
    facts: [spot]
  - id: ec2-039
    q: A developer needs an EC2 instance for a short test of unknown length with no commitment. Which purchasing option fits?
    a: On-Demand Instances, billed by the second with no commitment.
    facts: [on-demand]
  - id: ec2-040
    q: A company must use its existing per-core SQL Server licenses on EC2. Which purchasing option supports this?
    a: Dedicated Hosts, which give a physical server and support per-socket, per-core and per-VM licenses.
    facts: [dedicated-host]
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
  - id: ec2-052
    q: Which EC2 purchasing option can give up to a 90% discount compared with On-Demand?
    a: Spot Instances.
    facts: [spot-90]
  - id: ec2-053
    q: Which Savings Plans type gives the largest EC2 discount, and what does it tie you to?
    a: EC2 Instance Savings Plans, up to 72%. They tie you to one instance family in one Region; Compute Savings Plans (up to 66%) are more flexible.
    trap: true
    facts: [sp-rates]
  - id: ec2-054
    q: Which four Savings Plans types does AWS offer?
    a: Compute, EC2 Instance, Database and SageMaker AI Savings Plans.
    facts: [sp-types]
  - id: ec2-086
    q: "In which instance state is only EBS storage billed, not the instance itself?"
    a: "Stopped. Instance usage stops being billed, but attached EBS volumes are still charged."
    facts: [stopped-billing]
  - id: ec2-087
    q: "A DBA needs SQL Server Standard on a server reachable by RDP, must not buy a license separately, and is unsure about sizing. What fits?"
    a: "An EC2 instance from a Windows Server AMI with SQL Server Standard license included. AWS bills the license with the instance, and the instance type can be changed later."
    facts: [sql-license-included]
  - id: ec2-089
    q: "A script launching many On-Demand instances in one Region fails after a few dozen succeed. What limit is likely involved?"
    a: "The On-Demand Instance quota, measured in vCPUs per account per Region. Request an increase through Service Quotas."
    facts: [vcpu-quota]
  - id: ec2-105
    q: "A team buys a Compute Savings Plan to be sure capacity exists for a big launch. Is that enough?"
    a: "No. Savings Plans only lower prices for committed hourly usage; to hold capacity in an Availability Zone, use an On-Demand Capacity Reservation."
    trap: true
    facts: [sp-hourly, cr-billing]
  - id: ec2-127
    q: Does an Amazon EC2 Dedicated Instance provide the same physical host visibility and per-core licensing support as a Dedicated Host?
    a: No. Dedicated Instances run on single-tenant hardware, but only Dedicated Hosts give host-level visibility, placement control and per-core software licensing.
    trap: true
    facts: [dedicated-instance, dedicated-host]
  - id: ec2-128
    q: How do EC2 Spot Instance prices change as spare capacity supply and demand change?
    a: They adjust gradually with long-term trends in supply and demand.
    facts: [spot-price-trends]
  - id: ec2-139
    q: Does an immediate EC2 Capacity Reservation request always succeed?
    a: No. The request can fail if EC2 lacks sufficient capacity.
    trap: true
    facts: [capacity-request-failure]
  - id: ec2-169
    q: "When can an immediate EC2 Capacity Reservation be canceled?"
    a: "At any time. It has no term commitment."
    facts: [cr-immediate]
  - id: ec2-170
    q: "Can an EC2 Capacity Reservation be transferred to another account or used on a Dedicated Host?"
    a: "It cannot be transferred or used on a Dedicated Host. Eligible reservations can be shared."
    facts: [cr-sharing, cr-host]
  - id: ec2-171
    q: "Which placement groups support EC2 Capacity Reservations?"
    a: "Cluster and Precision Time placement groups."
    facts: [cr-placement]
  - id: ec2-172
    q: "What interruption behaviors can be configured for an EC2 Spot Instance?"
    a: "Stop, hibernate or terminate."
    facts: [spot-interruption-action]
  - id: ec2-184
    q: "Why can the EC2 Spot Fleet lowestPrice strategy lead to more interruptions?"
    a: "It chooses pools by price rather than capacity availability, so interruption risk is high."
    facts: [spot-lowest-price]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [ec2-127]
---
Amazon EC2 charges the same instance in different ways depending on how much you commit and how much interruption you accept. Choosing well can cut compute costs sharply.

### How it works

| Option | You commit to | Best for |
|---|---|---|
| On-Demand | Nothing; pay per second | Short, unpredictable or new workloads |
| Savings Plans | USD per hour of usage for 1 or 3 years | Steady usage that may change shape; up to 72% off |
| Reserved Instances | An instance configuration for 1 or 3 years | Steady usage of one configuration; up to 72% off |
| Spot Instances | Nothing, but instances can be interrupted | Fault-tolerant, flexible jobs; steepest discounts |
| Dedicated Hosts | A physical server | Server-bound licenses, compliance |
| Dedicated Instances | Single-tenant hardware | Hardware isolation without host control |
| Capacity Reservations | Capacity in one AZ | Guaranteed capacity |

1. Start with On-Demand while usage is unknown.
2. Cover steady usage with Savings Plans; AWS recommends them over Reserved Instances.
3. Move fault-tolerant work to Spot. Notices are best effort; stop and termination notices give two minutes, while hibernation begins immediately.
4. Use Dedicated Hosts when licenses are tied to sockets or cores.

### Exam cues

- If the question says lowestPrice for Spot Fleet, think higher interruption risk, because the strategy does not consider capacity availability.
- If the question compares Dedicated Host and Dedicated Instance costs, think per host versus per instance, because the active host is billed regardless of its instance count.
- If the question says a Spot Instance is interrupted, think the configured stop, hibernate or terminate behavior, because Spot can use any of these actions.
- If the question says share reserved EC2 capacity across accounts, think sharing rather than transfer, because ownership stays with the original account.
- If the question says reserve capacity in a placement group, think cluster or Precision Time, because Dedicated Hosts cannot use Capacity Reservations.
- If the question says an immediate Capacity Reservation is guaranteed to succeed, think no, because the requested capacity might be unavailable.
- If the question says buy a new Scheduled Instance, think unavailable, because EC2 no longer sells Scheduled Instances.
- If the question says steady usage for one or three years, think Savings Plans or Reserved Instances.
- If the question says can be interrupted or flexible start times, think Spot.
- If the question says short-term, unpredictable, no commitment, think On-Demand.
- If the question says bring per-core licenses or physical server, think Dedicated Hosts.
- If the question says guaranteed capacity in a specific AZ, think Capacity Reservations (or zonal RIs).

### Remember

- Savings Plans and RIs: 1 or 3 years, up to 72% off.
- Spot notices: best effort; two minutes for stop or termination, immediate hibernation.
- Savings Plans payment: All Upfront, Partial Upfront or No Upfront.
- On-Demand: per second, 60-second minimum.
- Spot: up to 90% off.
- EC2 Instance Savings Plans up to 72%; Compute Savings Plans up to 66%.

> **Trap:** A Reserved Instance is a billing discount, not a server. It applies automatically to matching On-Demand usage.
