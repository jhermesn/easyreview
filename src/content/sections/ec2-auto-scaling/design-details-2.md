---
title: "Scale-in termination policy details"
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
    text: In a group with mixed instance purchase options, scale-in first picks whether to terminate Spot or On-Demand capacity so the group trends toward the configured ratio over time, then applies Availability Zone balance and the termination policy within that purchase option.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html#default-termination-policy-mixed-instances-groups
  - id: attach-capacity
    text: Attaching a running instance to an Auto Scaling group raises the desired capacity by one, and the request fails if that exceeds the maximum size.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-detach-attach-instances.html
  - id: attach-terminated
    text: An attached instance is treated like one the group launched, so scale-in can terminate it.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-detach-attach-instances.html
  - id: detach-replace
    text: A detached instance keeps running and billing; the group launches a replacement unless you decrement the desired capacity.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-detach-attach-instances.html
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
    q: In an Amazon EC2 Auto Scaling group with mixed Spot and On-Demand instances, what does scale-in choose before the Availability Zone and the instance to terminate?
    a: The purchase option, Spot or On-Demand, so the group trends toward its configured ratio over time. It then balances Availability Zones and applies the termination policy within that option.
    facts: [mixed-scale-in]
  - id: ec2-auto-scaling-118
    q: A manually launched EC2 instance uses the same launch template as an EC2 Auto Scaling group. Does the group manage it?
    a: "Not until you attach it. Sharing a template does not make it a member.\nAttaching raises the desired capacity by one, and scale-in may later terminate the instance."
    trap: true
    facts: [attach-capacity, attach-terminated]
---
EC2 Auto Scaling termination policies help choose which instances to remove during scale-in. The choice can follow configuration age or application state while accounting for the group’s capacity distribution.

### How it works

1. For a group with Spot and On-Demand capacity, scale-in first selects the purchase option to terminate to match the configured allocation. It then considers Availability Zone balance and the termination policy.
2. Under balanced distribution, zone balance takes priority before a termination policy is applied to eligible instances.
3. For a launch-template group, the default policy prioritizes instances using launch configurations, then other launch templates, then the oldest version of the current template. After configuration criteria, it selects instances closest to the next billing hour and resolves remaining ties randomly.
4. Choose a policy to target older configurations or use a Lambda function to select instances based on application state. The function receives the capacity to terminate and suggested instances, then returns IDs ready for termination.
5. An existing instance joins a group only when you attach it. It then counts toward desired capacity and can be selected at scale-in like any other member.

| Policy | Selection rule |
|---|---|
| OldestLaunchConfiguration | Instances using a noncurrent launch configuration first |
| OldestLaunchTemplate | Instances using a noncurrent launch template first, then the oldest version of the current template |
| Lambda custom policy | Returns instance IDs ready for termination |

### Exam cues

- If the question says idle workers should be selected using application state, think a Lambda custom termination policy, because the function can return IDs ready for termination.
- If the question says to phase out an old launch template or launch configuration, think `OldestLaunchTemplate` or `OldestLaunchConfiguration`, because each prioritizes its corresponding noncurrent configuration.
- If the question says a mixed Spot and On-Demand group becomes uneven across zones after scale-in, think purchase-option allocation first, because the group selects the capacity type before considering zone balance.

### Remember

- Default configuration order for a launch-template group: launch configurations, other launch templates, then the oldest version of the current template.
- After configuration criteria, the default policy considers proximity to the next billing hour, then breaks remaining ties randomly.
- In a mixed purchase-option group, scale-in considers allocation, zone balance, then the termination policy.
- Attach: desired capacity goes up. Detach: the instance keeps running, and the group replaces it unless you decrement.

> **Trap:** A policy that targets an old launch template or configuration does not take priority over Availability Zone balance under balanced distribution.
