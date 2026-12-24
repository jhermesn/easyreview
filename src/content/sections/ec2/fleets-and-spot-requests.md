---
title: Fleets and Spot requests
level: associate
order: 70
facts:
  - id: fleets
    text: EC2 Fleet and Spot Fleet launch tens to thousands of instances in one operation from a launch template or launch parameters.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Fleets.html
  - id: fleet-types-azs
    text: A fleet can mix instance types and Availability Zones, so it doesn't depend on one instance type's capacity, and picks zones for Spot based on price and interruption preferences.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Fleets.html
  - id: fleet-replace
    text: A fleet that includes Spot Instances can automatically request replacements when Spot Instances are interrupted.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Fleets.html
  - id: one-time
    text: A one-time Spot request isn't resubmitted after its instance is interrupted, and it is the default request type.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-requests.html
  - id: persistent
    text: A persistent Spot request is resubmitted after an interruption to replace the instance, and stays active until it expires or you cancel it.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-requests.html
  - id: cancel
    text: Canceling an active Spot request doesn't terminate its running Spot Instance; you terminate the instance separately.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances-cancel.html#using-spot-instances-cancel
  - id: alloc-pco
    text: "The price-capacity-optimized Spot allocation strategy is the recommended one: it picks the pools with the most spare capacity, then the cheapest of those."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-allocation-strategy.html#ec2-fleet-allocation-strategies-for-spot-instances
  - id: alloc-others
    text: "capacity-optimized picks only the pools with the most spare capacity (fewest interruptions), diversified spreads Spot Instances across all pools, and lowest-price, the CLI default, carries the highest interruption risk."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-allocation-strategy.html#ec2-fleet-allocation-strategies-for-spot-instances
  - id: spot-pool
    text: "A Spot capacity pool consists of unused EC2 capacity for a single instance type within a single Availability Zone."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html#spot-features
  - id: rebalance
    text: "An EC2 rebalance recommendation signals elevated Spot interruption risk on a best-effort basis; it can precede the interruption notice or arrive alongside it, so an earlier signal is not guaranteed."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/rebalance-recommendations.html
  - id: interruption-notice
    text: "EC2 delivers Spot interruption notices on a best-effort basis via instance metadata and Amazon EventBridge; notices for stopping or terminating give two minutes, while hibernation starts immediately."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-instance-termination-notices.html
  - id: spot-reclaim-causes
    text: "EC2 can reclaim Spot Instances to reuse capacity, maintain a host or decommission hardware."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-interruptions.html
  - id: spot-hibernation-request
    text: "EC2 Spot hibernation requires a persistent Spot Instance request in addition to the instance hibernation prerequisites."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/hibernating-prerequisites.html#hibernation-prereqs-spot-request
  - id: spot-stop-request
    text: "A Spot request must be persistent to select stop as its interruption behavior; one-time requests support only termination."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-requests.html
  - id: spot-default-action
    text: "The default EC2 Spot interruption behavior is termination."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-requests.html
  - id: spot-max-price
    text: "EC2 interrupts a Spot Instance if its Spot price exceeds a configured maximum; with no custom maximum, the price is capped at the On-Demand price."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-requests.html
  - id: spot-auto-scaling
    text: "Application Auto Scaling policies can increase or decrease a Spot Fleet target capacity."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-fleet-automatic-scaling.html
  - id: spot-fleet-legacy
    text: The Spot Fleet API is legacy and AWS plans no further investment in it. AWS recommends EC2 Fleet or an Auto Scaling group in its place.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/create-spot-fleet.html
  - id: on-demand-share
    text: A fleet can set an On-Demand capacity next to its Spot capacity in the same request, and Reserved Instance and Savings Plans discounts can apply to the On-Demand part.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Fleets.html
  - id: spot-no-termination-protection
    text: "You cannot turn on termination protection for a Spot Instance."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/how-spot-instances-work.html
cards:
  - id: ec2-239
    q: "How can an EC2 Spot Fleet change its target capacity as demand changes?"
    a: "Use Application Auto Scaling policies for the Spot Fleet."
    facts: [spot-auto-scaling]
  - id: ec2-073
    q: A batch workload must keep 200 vCPUs of cheap capacity running across several instance types and AZs, replacing Spot Instances when they are interrupted. Which feature fits?
    a: "An **EC2 Fleet or Spot Fleet** with diversified instance types and AZs and a target capacity."
    facts: [fleets, fleet-types-azs, fleet-replace]
  - id: ec2-074
    q: A team cancels an active Spot Instance request, but the instance keeps running and billing. Why?
    a: "Canceling a Spot request doesn't terminate its running instance; terminate the instance separately."
    trap: true
    facts: [cancel]
  - id: ec2-075
    q: A long-running Spot job should get a new instance automatically after each interruption. Which Spot request type fits?
    a: "A persistent Spot request, which is resubmitted after an interruption."
    facts: [persistent, one-time]
  - id: ec2-076
    q: What is the default Spot Instance request type, and what happens after an interruption?
    a: "One-time; it isn't resubmitted after the instance is interrupted."
    facts: [one-time]
  - id: ec2-092
    q: "Which Spot allocation strategy balances low price with a low chance of interruption, and is the one AWS recommends?"
    a: "price-capacity-optimized. It narrows to the pools with the most capacity, then launches from the cheapest of them."
    facts: [alloc-pco]
  - id: ec2-093
    q: "A Spot Fleet runs a workload that is costly to interrupt and price matters less. Which allocation strategy fits?"
    a: "capacity-optimized, which launches only from the pools with the most spare capacity. lowest-price has the highest interruption risk."
    facts: [alloc-others]
  - id: ec2-106
    q: "Which Spot signal can warn earlier than the two-minute interruption notice?"
    a: "The EC2 instance rebalance recommendation, sent when the instance is at elevated interruption risk; it is not guaranteed to come first."
    facts: [rebalance]
  - id: ec2-116
    q: "An EC2 Spot application needs automated interruption handling. Where can it receive notices, and can it assume a notice always arrives?"
    a: "Amazon EventBridge or instance metadata. Delivery is best effort, so the application must tolerate an interruption without a notice."
    facts: [interruption-notice]
  - id: ec2-192
    q: "An Amazon EC2 Spot Instance is interrupted even though its workload is healthy. Which infrastructure events can cause EC2 to reclaim it?"
    a: "Capacity reuse, host maintenance or hardware decommissioning can cause reclamation."
    facts: [spot-reclaim-causes]
  - id: ec2-201
    q: "An Amazon EC2 Spot Instance meets the AMI, memory and encrypted root-volume prerequisites for hibernation. Which Spot request type is also required?"
    a: "A persistent Spot Instance request."
    facts: [spot-hibernation-request]
  - id: ec2-214
    q: "An Amazon EC2 Spot request must stop its instance when interrupted. Can the operator use a one-time request?"
    a: "No. Stop requires a persistent request; a one-time request supports only termination."
    facts: [spot-stop-request]
  - id: ec2-220
    q: "An Amazon EC2 one-time Spot request does not specify an interruption behavior. What happens by default when the instance is interrupted?"
    a: "The instance is terminated."
    facts: [spot-default-action]
  - id: ec2-223
    q: "An Amazon EC2 Spot application relies on always receiving a rebalance recommendation before its interruption notice. Is that assumption safe?"
    a: "No. Delivery is best effort, and the signals can arrive together."
    facts: [rebalance]
  - id: ec2-227
    q: "An Amazon EC2 Spot Instance has a custom maximum price below the new Spot price. What can cause interruption even when capacity is otherwise available?"
    a: "The Spot price exceeded the configured maximum."
    facts: [spot-max-price]
  - id: ec2-262
    q: A new design needs one request that launches EC2 On-Demand and Spot Instances of several types. Should it use Spot Fleet?
    a: "No. Spot Fleet is a legacy API with no planned investment.\nUse an Auto Scaling group when the group must be scaled and managed for you, or EC2 Fleet when you manage the instances yourself."
    trap: true
    facts: [spot-fleet-legacy, on-demand-share]
  - id: ec2-263
    q: Part of an EC2 fleet must keep running when Spot capacity is reclaimed. How can the fleet request provide that?
    a: "Set an On-Demand capacity in the fleet for the part that must stay, and fill the rest with Spot.\nA fleet can hold both purchase options."
    facts: [on-demand-share, spot-reclaim-causes]
  - id: ec2-295
    q: "A team wants to stop EC2 from reclaiming a Spot Instance and tries to turn on termination protection. Does it work?"
    a: "No. Termination protection is not available for Spot Instances.\nPlan for interruptions, or run the work on an On-Demand Instance."
    trap: true
    facts: [spot-no-termination-protection, spot-reclaim-causes]
revised:
  - date: 2026-12-14
    note: "Expanded Spot interruption handling and request prerequisites."
    cards: []
---
Fleets and Spot request types control how EC2 keeps cheap capacity running when Spot Instances come and go.

### How it works

1. Define a target capacity, a launch template and several instance types and AZs.
2. The fleet launches Spot Instances and, when you set an On-Demand capacity, On-Demand Instances to reach the target.
3. When Spot Instances are interrupted, the fleet requests replacements.
4. Handle interruption signals from Amazon EventBridge or instance metadata. Delivery is best effort; hibernation begins immediately rather than allowing two minutes to prepare.
5. Single Spot requests are one-time (default) or persistent (resubmitted after interruption).

EC2 can reclaim Spot capacity for other demand, host maintenance or hardware decommissioning. A healthy application does not prevent these interruptions.

To hibernate Spot Instances, use persistent requests and satisfy the instance hibernation prerequisites, including a supported AMI and an encrypted EBS root volume with room for memory.

Use a persistent request when choosing stop as the interruption behavior. One-time requests support only termination.

Termination is the default Spot interruption behavior. Select another supported behavior explicitly when the workload requires it.

Rebalance recommendations are best effort. Do not depend on receiving one early enough to prepare before the interruption notice.

A custom maximum price introduces another interruption condition: EC2 interrupts the instance if the Spot price exceeds it. Without a custom maximum, the price is capped at the On-Demand price.

### Exam cues

- If the question says adjust Spot Fleet capacity as demand changes, think Application Auto Scaling policies, because they change its target capacity.
- If the question says keep a target capacity with Spot across many instance types, think EC2 Fleet or Spot Fleet (or an Auto Scaling group with mixed instances).
- If the question offers Spot Fleet for a new design, prefer EC2 Fleet or an Auto Scaling group, because Spot Fleet is a legacy API.
- If the question says a baseline must survive Spot interruptions, think an On-Demand capacity in the fleet, because EC2 reclaims only the Spot part.
- If the question says relaunch after each Spot interruption for one request, think a persistent Spot request.
- If the question says instances keep running after canceling a request, remember canceling doesn't terminate.

### Remember

- Interruption notices are best effort; a hibernation notice has no two-minute lead time.
- Diversify instance types and AZs to lower interruption impact.
- One-time is the default Spot request; persistent requests resubmit.
- Spot Fleet is a legacy API; EC2 Fleet and Auto Scaling groups are the recommended replacements.
- Cancel request and terminate instance are two separate steps.
- No termination protection on Spot Instances.

> **Trap:** A persistent Spot request keeps relaunching instances. To stop it for good, cancel the request and then terminate the instances.
