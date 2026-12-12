---
title: "PLACEHOLDER ec2-auto-scaling/design-details-2"
level: associate
order: 120
facts:
  - id: termination-default
    text: For a launch-template group, the default termination policy prioritizes launch configurations, then other launch templates, then the oldest version of the current template.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html#default-termination-policy
  - id: termination-tie
    text: After configuration criteria, the default termination policy chooses instances closest to the next billing hour and breaks remaining ties randomly.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html#default-termination-policy
  - id: termination-custom
    text: A Lambda custom termination policy returns instance IDs ready for termination; its input includes capacity to terminate and suggested instances.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/lambda-custom-termination-policy.html#lambda-custom-termination-policy
  - id: termination-oldest-config
    text: "OldestLaunchConfiguration terminates instances on a noncurrent launch configuration first. OldestLaunchTemplate terminates instances on a noncurrent launch template first, then those on the oldest version of the current template."
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html#predefined-termination-policies
  - id: termination-zone
    text: For scale-in under balanced distribution, Auto Scaling prioritizes Availability Zone balance before applying termination policies to eligible instances.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html#ec2-auto-scaling-termination-policies
  - id: mixed-scale-in
    text: In a group with mixed instance purchase options, scale-in first picks whether to terminate Spot or On-Demand capacity to match the allocation, then applies AZ balance and the termination policy.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html
cards:
  - id: ec2-auto-scaling-031
    q: Which configuration order does the EC2 Auto Scaling default termination policy prefer in a launch-template group?
    a: Launch configurations, other launch templates, then the oldest version of the current template. Billing-hour proximity and random selection resolve remaining ties.
    facts:
      - termination-default
      - termination-tie
  - id: ec2-auto-scaling-032
    q: An EC2 Auto Scaling application must select idle workers for scale-in using application state. Which feature can choose candidates?
    a: A Lambda custom termination policy. It evaluates the supplied candidates and returns the IDs ready for termination.
    facts:
      - termination-custom
  - id: ec2-auto-scaling-078
    q: "An Auto Scaling group moved to a new launch template, and scale-in must remove instances from the old configuration first. Which termination policies target that?"
    a: "OldestLaunchTemplate, or OldestLaunchConfiguration for groups on launch configurations. Zone balance is still applied before either policy."
    facts:
      - termination-oldest-config
      - termination-zone
  - id: ec2-auto-scaling-080
    q: After a scale-in, an Auto Scaling group with Spot and On-Demand instances is briefly uneven across AZs. Why?
    a: Scale-in first keeps the Spot and On-Demand allocation, then balances AZs and applies the termination policy.
    facts: [mixed-scale-in]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
