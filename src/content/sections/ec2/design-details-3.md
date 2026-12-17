---
title: CPU credits and capacity choices
level: associate
order: 160
facts:
  - id: credits-unlimited
    text: "Unlimited burstable EC2 instances can spend surplus credits after accrued credits run out and may incur extra charges."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-credits-baseline-concepts.html
  - id: cr-immediate
    text: "An immediate Capacity Reservation has no term commitment and can be canceled at any time."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html
  - id: spot-interruption-action
    text: "A Spot Instance interruption can terminate, stop or hibernate the instance, depending on its configured interruption behavior."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-interruptions.html
  - id: spot-lowest-price
    text: The Spot Fleet lowestPrice strategy chooses by price rather than capacity availability and has a high interruption risk.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-allocation-strategy.html
cards:
  - id: ec2-181
    q: "What happens when a burstable EC2 instance in Unlimited mode runs out of accrued CPU credits?"
    a: "It can use surplus credits to continue bursting, which can incur charges."
    facts: [credits-unlimited]
  - id: ec2-169
    q: "When can an immediate EC2 Capacity Reservation be canceled?"
    a: "At any time. It has no term commitment."
    facts: [cr-immediate]
  - id: ec2-172
    q: "What interruption behaviors can be configured for an EC2 Spot Instance?"
    a: "Stop, hibernate or terminate."
    facts: [spot-interruption-action]
  - id: ec2-184
    q: "Why can the EC2 Spot Fleet lowestPrice strategy lead to more interruptions?"
    a: "It chooses pools by price rather than capacity availability, so interruption risk is high."
    facts: [spot-lowest-price]
---
EC2 offers choices for burstable CPU usage, capacity reservations and Spot Instances. Understanding their limits and interruption behavior helps avoid unexpected charges or interruptions.

### How it works

1. An Unlimited burstable instance can use surplus CPU credits when its accrued credits run out. Those surplus credits can incur extra charges.
2. An immediate Capacity Reservation has no term commitment and can be canceled at any time.
3. A Spot Instance can stop, hibernate or terminate when interrupted, depending on its configured interruption behavior.
4. The Spot Fleet `lowestPrice` strategy chooses pools by price rather than capacity availability, so its interruption risk is high.

### Exam cues

- If the question says an Unlimited instance has exhausted its accrued CPU credits, think surplus credits, because it can continue bursting and may incur extra charges.
- If the question says cancel an immediate Capacity Reservation, think any time, because it has no term commitment.
- If the question says a Spot Instance is interrupted, think stop, hibernate or terminate, because the configured behavior determines the action.
- If the question says Spot Fleet `lowestPrice`, think high interruption risk, because it chooses by price rather than capacity availability.

### Remember

- Unlimited mode can incur extra charges for surplus CPU credits.
- An immediate Capacity Reservation has no term commitment.
- Spot interruption behavior can be stop, hibernate or terminate.
- Spot Fleet `lowestPrice` has a high interruption risk.

> **Trap:** Running out of accrued credits does not prevent an Unlimited instance from bursting. It can use surplus credits, which may incur extra charges.
