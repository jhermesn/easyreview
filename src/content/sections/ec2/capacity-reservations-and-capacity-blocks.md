---
title: Capacity Reservations and Capacity Blocks
level: associate
order: 230
facts:
  - id: zonal-ri
    text: A Capacity Reservation by itself gives no billing discount. Zonal Reserved Instance discounts do not apply to it, while a zonal Reserved Instance gives both reserved capacity in one Availability Zone and a discount, for a one-year or three-year commitment.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html
  - id: eligibility
    text: An open Capacity Reservation, the default, takes any instance with matching attributes, including running ones; a targeted one takes only matching instances that explicitly target it.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/capacity-reservations-create.html
  - id: groups
    text: A Capacity Reservation Resource Group lets launches name one group ARN and use any reservation in it with matching attributes and free capacity, including shared reservations and Capacity Blocks.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/cr-groups.html
  - id: future
    text: A future-dated Capacity Reservation is requested 5 to 120 days ahead with a commitment duration, is assessed by EC2 before it is scheduled, and needs at least 32 vCPUs. The minimum commitment is 14 days for most instance types and 12 weeks for U and X instances.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/cr-concepts.html
  - id: future-cancel
    text: During the commitment duration of a future-dated reservation you cannot lower the instance count below the commitment, and cancelling may cost a cancellation charge. It is meant for new instances, not to cover ones already running.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html
  - id: sharing
    text: A Capacity Reservation owner can share it through AWS RAM with accounts, organizational units or the whole organization; consumers manage their own instances in it.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/capacity-reservation-sharing.html
  - id: cluster
    text: A Capacity Reservation can be created in a cluster placement group, but not in a spread or partition group, and an existing reservation cannot be moved into a placement group.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/cr-cpg.html
  - id: blocks
    text: Capacity Blocks for ML reserve GPU-based instances or UltraServers for short machine learning work, starting up to eight weeks ahead, and place the instances close together in EC2 UltraClusters.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-blocks.html
  - id: block-duration
    text: A Capacity Block is bought for 1 to 14 days in one-day steps, or up to 182 days in seven-day steps.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/capacity-blocks-purchase.html
  - id: block-price
    text: The Capacity Block price is charged up front and does not change after purchase. Savings Plans and Reserved Instance discounts do not apply.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/capacity-blocks-pricing-billing.html
  - id: block-end
    text: Instances in a Capacity Block start terminating 30 minutes before it ends, or 60 minutes before for UltraServers.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/capacity-blocks-how.html
  - id: training-plans
    text: SageMaker training plans reserve GPU or Trainium capacity up to eight weeks ahead, paid up front, for SageMaker training jobs, HyperPod clusters, inference endpoints and Studio apps.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/reserve-capacity-with-training-plans.html
cards:
  - id: ec2-240
    q: A team holds an On-Demand Capacity Reservation in one Availability Zone and buys a zonal Reserved Instance with the same attributes to discount it. Does the discount apply?
    a: "No. Zonal Reserved Instance discounts do not apply to Capacity Reservations.\nA zonal Reserved Instance brings its own capacity and discount instead."
    trap: true
    facts: [zonal-ri]
  - id: ec2-241
    q: A team creates an EC2 Capacity Reservation for a new service but does not want already running instances with the same attributes to use it. Which instance matching choice fits?
    a: "Targeted.\nThe default, open, also takes running instances that match. Targeted takes only instances that target it."
    facts: [eligibility]
  - id: ec2-242
    q: A company needs 64 vCPUs of new m-family EC2 capacity starting in three months and can commit to two weeks of use. What should it request?
    a: "A future-dated Capacity Reservation.\nIt is requested 5 to 120 days ahead with a commitment of at least 14 days for this family. EC2 assesses the request first."
    facts: [future]
  - id: ec2-243
    q: A future-dated EC2 Capacity Reservation has started and is still inside its commitment duration. Can the owner cancel it freely, as with an immediate one?
    a: "No. A cancellation charge may apply.\nThe instance count also cannot drop below the commitment."
    trap: true
    facts: [future-cancel]
  - id: ec2-244
    q: A central account wants application accounts in one organizational unit to launch EC2 instances into capacity it reserved. How is this done?
    a: "Share the Capacity Reservation with the OU through AWS RAM.\nEach consumer manages the instances it launches into it."
    facts: [sharing]
  - id: ec2-245
    q: A tightly coupled EC2 job in a cluster placement group needs guaranteed capacity. The team already has a Capacity Reservation outside the group. Can it move that reservation in?
    a: "No. Create a new Capacity Reservation in the cluster placement group.\nAn existing reservation cannot be modified into a placement group."
    trap: true
    facts: [cluster]
  - id: ec2-246
    q: A team needs GPU EC2 instances close together for a ten-day model training run that starts in four weeks. Which reservation type fits?
    a: "An EC2 Capacity Block for ML.\nIt reserves GPU capacity for a defined period up to eight weeks ahead, placed in UltraClusters."
    facts: [blocks, block-duration]
  - id: ec2-247
    q: A company holds a Compute Savings Plan and buys an EC2 Capacity Block for ML. Does the plan lower the block price?
    a: "No. Savings Plans and Reserved Instance discounts do not apply to Capacity Blocks.\nThe block price is paid up front."
    trap: true
    facts: [block-price]
  - id: ec2-248
    q: A training job in an EC2 Capacity Block writes its checkpoint only at the scheduled end time of the block. What is the risk?
    a: "The instances are already terminating by then.\nTermination starts 30 minutes before the end, or 60 for UltraServers. Save the checkpoint earlier."
    trap: true
    facts: [block-end]
  - id: ec2-249
    q: A team runs SageMaker HyperPod and needs assured GPU capacity on a future date. What should it reserve?
    a: "A SageMaker training plan.\nIt reserves accelerated capacity up to eight weeks ahead for HyperPod and other SageMaker resources."
    facts: [training-plans]
---
A capacity reservation holds EC2 capacity in an Availability Zone so that a launch does not depend on what happens to be free. Think of two separate questions: who holds the machines, and who lowers the price.

### How it works

1. Pick the instance attributes and the Availability Zone, then start the reservation at once or on a future date.
2. Matching instances use it automatically (open) or only when they target it (targeted).
3. Launch through a resource group to draw from several reservations.
4. Cancel an immediate reservation when you no longer need it. A future-dated one carries a commitment.

| Need | Option | Price effect |
|---|---|---|
| Lower price only | Savings Plan or Regional Reserved Instance | Discount, no capacity held |
| Capacity in one AZ for as long as needed | On-Demand Capacity Reservation | On-Demand rate, plan discounts can apply |
| Capacity and discount with a 1 or 3 year term | Zonal Reserved Instance | Discount |
| GPUs for a defined short period | Capacity Block for ML | Paid up front, no plan discount |
| GPUs for SageMaker work | SageMaker training plan | Paid up front |
| Cheap work that can be interrupted | Spot | Spare capacity, can be reclaimed |

### Exam cues

- If the question says guaranteed capacity for any duration with no term, think immediate Capacity Reservation, because it can be cancelled at any time.
- If the question says capacity for a planned event months away, think future-dated reservation, because it schedules delivery against a commitment.
- If the question says GPUs for days or weeks of training, think Capacity Block, because you pay for a defined period.
- If the question says only reduce the bill, think Savings Plan, because a reservation gives no discount.

### Remember

- Future-dated: 5 to 120 days ahead, at least 32 vCPUs, commitment of at least 14 days (12 weeks for U and X).
- Capacity Block: 1 to 182 days, booked up to eight weeks ahead, paid up front.
- Block instances terminate 30 minutes before the end (60 for UltraServers).
- Cluster placement groups work with Capacity Reservations. Spread and partition groups do not.

> **Trap:** A zonal Reserved Instance does not discount an On-Demand Capacity Reservation. Use a Savings Plan or a Regional Reserved Instance for that.
