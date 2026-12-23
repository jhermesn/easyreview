---
title: Mixing On-Demand and Spot in one group
level: associate
order: 150
facts:
  - id: mixed-group
    text: A mixed instances policy lets one Auto Scaling group launch On-Demand and Spot Instances of several instance types.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html
  - id: base
    text: OnDemandBaseCapacity is the minimum capacity that On-Demand Instances must fulfill, and it is launched first; the default is 0.
    source: https://docs.aws.amazon.com/autoscaling/ec2/APIReference/API_InstancesDistribution.html
  - id: above-base
    text: OnDemandPercentageAboveBaseCapacity sets the On-Demand share of the capacity beyond the base. The default is 100, and 0 makes all of it Spot.
    source: https://docs.aws.amazon.com/autoscaling/ec2/APIReference/API_InstancesDistribution.html
  - id: discounts
    text: Reserved Instances and Savings Plans can discount the On-Demand part of a mixed group.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html
  - id: rebalancing
    text: With Capacity Rebalancing on, Auto Scaling tries to replace a Spot Instance when EC2 signals an elevated risk of interruption, and ends the old one after the new one passes its health check.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-capacity-rebalancing.html
  - id: without-rebalancing
    text: Without Capacity Rebalancing, Auto Scaling replaces a Spot Instance only after it was interrupted and its health check failed.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-capacity-rebalancing.html
  - id: hook-two-minutes
    text: A termination lifecycle hook allows a clean shutdown during Capacity Rebalancing; AWS says the custom action should finish in under two minutes.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-capacity-rebalancing.html
  - id: rebalance-headroom
    text: To launch replacements first, Capacity Rebalancing can take the group above its maximum size by up to 10 percent of desired capacity for a short time.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-capacity-rebalancing.html
cards:
  - id: ec2-auto-scaling-125
    q: An EC2 Auto Scaling group must always keep four On-Demand Instances and use only Spot Instances for anything above them. How is that set?
    a: In the mixed instances policy, set the On-Demand base to 4 and the On-Demand percentage above the base to 0.
    facts: [base, above-base]
  - id: ec2-auto-scaling-126
    q: A mixed instances policy in EC2 Auto Scaling sets only an On-Demand base of 2. The group grows to 10, but no Spot Instance appears. Why?
    a: "The On-Demand percentage above the base defaults to 100.\nLower it, for example to 0, to fill the extra capacity with Spot."
    trap: true
    facts: [above-base, base]
  - id: ec2-auto-scaling-127
    q: Spot Instances in an EC2 Auto Scaling group are replaced only after they are interrupted, so capacity drops each time. Which setting acts earlier?
    a: "Capacity Rebalancing. It reacts to the rebalance recommendation and launches a replacement before it ends the instance at risk.\nIt is an attempt, so the application must still tolerate interruptions."
    facts: [rebalancing, without-rebalancing]
  - id: ec2-auto-scaling-128
    q: Workers on Spot Instances in an EC2 Auto Scaling group must finish or hand back their work when Capacity Rebalancing replaces them. What should be added?
    a: "A termination lifecycle hook with an action that completes in under two minutes.\nA longer action risks being cut off by the interruption."
    facts: [hook-two-minutes]
  - id: ec2-auto-scaling-129
    q: An EC2 Auto Scaling group with Capacity Rebalancing briefly has more instances than its maximum size. Is that a fault?
    a: No. It launches replacements before it ends the old instances and may exceed the maximum by up to 10 percent of desired capacity.
    facts: [rebalance-headroom, rebalancing]
---

One Auto Scaling group can keep a safe base of On-Demand Instances and add cheap Spot Instances on top. Two numbers describe the mix, and one switch decides how early the group reacts to Spot interruptions.

### How it works

1. Create the group with a launch template, several instance types and several Availability Zones.
2. Set the On-Demand base, the capacity that must never be Spot. It launches first.
3. Set the On-Demand percentage above the base. The rest of the extra capacity is Spot.
4. Turn on Capacity Rebalancing so the group tries to replace Spot Instances at risk before they are interrupted.
5. Add a termination lifecycle hook when an instance must finish or return its work.

| Goal | On-Demand base | On-Demand percentage above base |
|---|---|---|
| Only On-Demand | 0 | 100 (default) |
| Fixed safe base, the rest Spot | The size of the base | 0 |
| Half and half beyond a base | The size of the base | 50 |
| Only Spot | 0 | 0 |

### Exam cues

- If the question says a minimum must never be interrupted and extra load must be cheap, think an On-Demand base with 0 percent above it, because only the extra capacity is Spot.
- If the question says replace Spot Instances before they are interrupted, think Capacity Rebalancing, because it acts on the rebalance recommendation.
- If the question says lower the cost of the steady part, think Savings Plans or Reserved Instances, because they apply to the On-Demand part.

### Remember

- Defaults: base 0, percentage above base 100, so no Spot until you change it.
- Capacity Rebalancing launches first, then terminates.
- Shutdown action: under two minutes.

> **Trap:** Setting an On-Demand base does not bring in Spot by itself. The percentage above the base must be below 100.
