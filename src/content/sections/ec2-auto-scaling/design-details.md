---
title: "Health signals, zone distribution, and termination"
level: associate
order: 110
facts:
  - id: ec2
    text: EC2 status checks and scheduled events are always part of Auto Scaling health evaluation.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-checks-overview.html#available-health-checks
  - id: elb
    text: Auto Scaling ignores load balancer health results by default; enabling Elastic Load Balancing health checks makes it replace instances reported unhealthy by the load balancer.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-checks-overview.html#elastic-load-balancing-health-checks
  - id: lattice
    text: VPC Lattice health checks are optional and use the target group health result to identify unhealthy instances.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-checks-overview.html#available-health-checks
  - id: ebs
    text: Optional EBS health checks evaluate volume reachability and I/O status.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-checks-overview.html#available-health-checks
  - id: custom
    text: Custom health checks can report application-specific health problems to Auto Scaling.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-checks-overview.html#available-health-checks
  - id: az-recovery
    text: With balanced best effort, if an Availability Zone becomes unavailable, Auto Scaling can launch instances in other enabled zones and rebalance when the zone recovers.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/auto-scaling-benefits.html#AutoScalingBehavior.Rebalancing
  - id: rebalancing-order
    text: Availability Zone rebalancing launches replacement instances before terminating existing instances.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/auto-scaling-benefits.html#AutoScalingBehavior.InstanceUsage
  - id: capacity-failure
    text: An EC2 instance type or Availability Zone capacity shortage can prevent Auto Scaling launches; using more instance types or zones can help.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ts-as-instancelaunchfailure.html#ts-as-instancelaunchfailure
  - id: termination-zone
    text: For scale-in under balanced distribution, Auto Scaling prioritizes Availability Zone balance before applying termination policies to eligible instances.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html#ec2-auto-scaling-termination-policies
  - id: termination-options
    text: OldestInstance prioritizes the oldest eligible instance for termination.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html#predefined-termination-policies
  - id: termination-newest
    text: NewestInstance prioritizes the newest eligible instance for termination.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html#predefined-termination-policies
  - id: termination-allocation
    text: AllocationStrategy prioritizes terminations that align remaining capacity with the configured allocation strategy.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html#predefined-termination-policies
  - id: termination-default
    text: For a launch-template group, the default termination policy prioritizes launch configurations, then other launch templates, then the oldest version of the current template.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html#default-termination-policy
  - id: termination-tie
    text: After configuration criteria, the default termination policy chooses instances closest to the next billing hour and breaks remaining ties randomly.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html#default-termination-policy
  - id: termination-custom
    text: A Lambda custom termination policy returns instance IDs ready for termination; its input includes capacity to terminate and suggested instances.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/lambda-custom-termination-policy.html#lambda-custom-termination-policy
  - id: az-strategies
    text: Balanced best effort is the default and tries another healthy zone after a launch failure; balanced only
      keeps retrying the affected zone to preserve balance.
    source: https://docs.aws.amazon.com/autoscaling/ec2/APIReference/API_AvailabilityZoneDistribution.html#API_AvailabilityZoneDistribution_Contents
  - id: template-requirements
    text: A launch template for an Auto Scaling group must specify an AMI; instance types can be supplied when
      creating the group. Multiple instance types and mixed purchase options require a launch template.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/launch-templates.html
  - id: termination-oldest-config
    text: "OldestLaunchConfiguration terminates instances on a noncurrent launch configuration first. OldestLaunchTemplate terminates instances on a noncurrent launch template first, then those on the oldest version of the current template."
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html#predefined-termination-policies
  - id: mixed-scale-in
    text: In a group with mixed instance purchase options, scale-in first picks whether to terminate Spot or On-Demand capacity to match the allocation, then applies AZ balance and the termination policy.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html
cards:
  - id: ec2-auto-scaling-011
    q: Which health signals can an EC2 Auto Scaling group evaluate?
    a: EC2 status checks and scheduled events are always included. ELB, VPC Lattice and EBS checks are optional; custom checks can report other health problems.
    facts:
      - ec2
      - elb
      - lattice
      - ebs
      - custom
  - id: ec2-auto-scaling-021
    q: An Availability Zone used by an EC2 Auto Scaling group with balanced best effort becomes unavailable. How does recovery work, and what can block it?
    a: It can launch replacements in other enabled zones. When balance is restored, rebalancing launches instances before terminating others. Capacity shortages can still prevent launches; using more instance types or zones can help.
    trap: true
    facts:
      - az-recovery
      - rebalancing-order
      - capacity-failure
  - id: ec2-auto-scaling-030
    q: An EC2 Auto Scaling group uses OldestInstance, but removes a newer instance in a crowded zone. Why?
    a: Availability Zone balance takes priority over the termination policy. The policy is applied to eligible candidates after choosing the zone.
    trap: true
    facts:
      - termination-zone
      - termination-options
      - termination-newest
      - termination-allocation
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
  - id: ec2-auto-scaling-033
    q: Which EC2 Auto Scaling termination policies prioritize the oldest instance, newest instance or configured allocation strategy?
    a: OldestInstance, NewestInstance and AllocationStrategy, respectively.
    facts:
      - termination-options
      - termination-newest
      - termination-allocation
  - id: ec2-auto-scaling-071
    q: An EC2 Auto Scaling group must keep Availability Zones balanced even if launches fail in one zone. Which
      distribution strategy should it use?
    a: Balanced only. It retries the affected zone; the default balanced best effort can launch in another healthy
      zone.
    facts:
      - az-strategies
  - id: ec2-auto-scaling-073
    q: An EC2 Auto Scaling group needs Spot and On-Demand instances across multiple instance types. What must its
      launch template include?
    a: Use a launch template with an AMI. Instance types can be specified when creating the group.
    facts:
      - template-requirements
  - id: ec2-auto-scaling-078
    q: "An Auto Scaling group moved to a new launch template, and scale-in must remove instances from the old configuration first. Which termination policies target that?"
    a: "OldestLaunchTemplate, or OldestLaunchConfiguration for groups on launch configurations. Zone balance is still applied before either policy."
    facts:
      - termination-oldest-config
      - termination-zone
  - id: ec2-auto-scaling-079
    q: "An EC2 Auto Scaling group spans multiple Availability Zones. How can it respond when one zone becomes unavailable?"
    a: "With balanced best effort, it can launch instances in other enabled zones and rebalance when the zone recovers."
    facts: [az-recovery]
  - id: ec2-auto-scaling-080
    q: After a scale-in, an Auto Scaling group with Spot and On-Demand instances is briefly uneven across AZs. Why?
    a: Scale-in first keeps the Spot and On-Demand allocation, then balances AZs and applies the termination policy.
    facts: [mixed-scale-in]
---
EC2 Auto Scaling combines health signal selection, Availability Zone distribution strategies, launch template requirements, and termination policies to keep capacity healthy and balanced. Choosing the right settings determines how a group detects failures, recovers from zone disruptions, and selects instances to remove during scale-in.

### How it works

1. Use a launch template that specifies an AMI when creating an Auto Scaling group; instance types can be supplied when creating the group. Multiple instance types and mixed purchase options require a launch template.
2. Choose which health signals Auto Scaling evaluates. EC2 status checks and scheduled events are always included, while Elastic Load Balancing, VPC Lattice, EBS, and custom health checks are optional. By default, Auto Scaling ignores load balancer health results until you enable ELB health checks.

| Health signal | Evaluation behavior |
|---|---|
| EC2 status checks and scheduled events | Always evaluated |
| Elastic Load Balancing | Optional; ignored by default unless enabled |
| VPC Lattice | Optional; uses target group health results |
| EBS | Optional; evaluates volume reachability and I/O status |
| Custom health checks | Optional; reports application-specific health problems |

3. Pick an Availability Zone distribution strategy. Balanced best effort is the default: after a launch failure or when a zone becomes unavailable, the group can launch instances in other enabled zones and rebalance when the zone recovers. Balanced only keeps retrying the affected zone to preserve balance.
4. During Availability Zone rebalancing, Auto Scaling launches replacement instances before terminating existing instances. If an EC2 instance type or Availability Zone capacity shortage blocks launches, adding more instance types or zones gives the group more places to find capacity.
5. During scale-in, a group with mixed instance purchase options first picks whether to terminate Spot or On-Demand capacity to match its configured allocation. Under balanced distribution, Auto Scaling next prioritizes Availability Zone balance, then applies the group's termination policy to eligible instances in the selected zone.
6. With the default termination policy in a launch-template group, Auto Scaling terminates instances from launch configurations first, then other launch templates, then the oldest version of the current template, followed by instances closest to the next billing hour, and breaks remaining ties randomly.

| Termination policy | Selection rule |
|---|---|
| Default | Launch configurations, other launch templates, oldest current-template version, next billing hour, then random |
| OldestInstance | Oldest eligible instance |
| NewestInstance | Newest eligible instance |
| AllocationStrategy | Aligns remaining capacity with the configured allocation strategy |
| OldestLaunchConfiguration | Noncurrent launch configurations first |
| OldestLaunchTemplate | Noncurrent launch templates first, then oldest version of the current template |
| Lambda custom policy | Custom Lambda function returns instance IDs ready for termination from suggested candidates |

### Exam cues

- If the question says an Auto Scaling group needs Spot and On-Demand instances across multiple instance types, think a launch template with an AMI, because mixed purchase options and multiple instance types require a launch template while instance types can be set on the group.
- If the question says an Availability Zone becomes unavailable under balanced best effort, think launches in other enabled zones followed by rebalancing, because the group can use available zones and restore balance after recovery.
- If the question says the group must preserve Availability Zone balance even when launches fail in one zone, think balanced only, because it keeps retrying the affected zone instead of launching elsewhere.
- If the question says `OldestInstance` removed a newer instance in a crowded zone, think Availability Zone balance, because zone balance takes priority over the termination policy.
- If the question says scale-in on a mixed Spot and On-Demand group leaves Availability Zones briefly uneven, think purchase-option allocation first, because mixed groups match Spot and On-Demand allocation before balancing zones and applying the termination policy.
- If the question says scale-in should remove idle workers based on application state, think a Lambda custom termination policy, because it evaluates suggested instances and returns IDs ready for termination.
- If the question says scale-in must phase out instances from an older launch template or launch configuration first, think `OldestLaunchTemplate` or `OldestLaunchConfiguration`, because these policies prioritize instances using noncurrent templates or configurations.

### Remember

- EC2 status checks and scheduled events are always evaluated; ELB health checks are ignored by default.
- Balanced best effort is the default distribution strategy; balanced only keeps retrying the affected zone.
- Availability Zone rebalancing launches replacement instances before terminating existing ones.
- Mixed-options scale-in order: Spot/On-Demand allocation, then Availability Zone balance, then termination policy.
- Default termination tie-breakers after configuration criteria: closest to the next billing hour, then random.

> **Trap:** Setting `OldestInstance` or `OldestLaunchTemplate` does not override Spot/On-Demand allocation or Availability Zone balance during scale-in.
