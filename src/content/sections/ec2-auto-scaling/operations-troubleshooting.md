---
title: EC2 Auto Scaling operations and troubleshooting
level: associate
order: 130
facts:
  - id: launch-suspended
    text: "Suspending Launch prevents scale-out launches and stops AZRebalance from rebalancing."
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/understand-how-suspending-processes-affects-other-processes.html
  - id: terminate-suspended
    text: "With Terminate suspended, AZRebalance can launch without removing old instances, leaving the group above its maximum until Terminate resumes."
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/understand-how-suspending-processes-affects-other-processes.html
  - id: terminate-no-decrement
    text: "The EC2 Auto Scaling terminate-instance-in-auto-scaling-group CLI requires a decrement choice; the no-decrement option preserves desired capacity and causes a replacement launch."
    source: https://docs.aws.amazon.com/cli/latest/reference/autoscaling/terminate-instance-in-auto-scaling-group.html
  - id: terminate-request
    text: "An EC2 Auto Scaling termination call requests termination; the instance does not terminate immediately."
    source: https://docs.aws.amazon.com/cli/latest/reference/autoscaling/terminate-instance-in-auto-scaling-group.html
  - id: group-metrics-enable
    text: "Auto Scaling group metrics such as GroupInServiceInstances are published to CloudWatch at one-minute granularity at no extra charge, but only after group metrics are enabled."
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-metrics.html
cards:
  - id: ec2-auto-scaling-099
    q: "An EC2 Auto Scaling group has Launch suspended but AZRebalance active. Can it launch instances for scale-out?"
    a: "No. Launch suspension blocks scale-out and stops rebalancing."
    facts: [launch-suspended]
  - id: ec2-auto-scaling-100
    q: "An EC2 Auto Scaling group suspends Terminate while AZRebalance remains active. What can happen?"
    a: "Rebalancing can launch instances without removing old ones, leaving capacity above the maximum until Terminate resumes."
    facts: [terminate-suspended]
  - id: ec2-auto-scaling-101
    q: "A team terminates an instance with EC2 Auto Scaling and keeps desired capacity unchanged. What happens?"
    a: "The group launches a replacement. The termination request does not terminate the instance immediately."
    facts: [terminate-no-decrement, terminate-request]
  - id: ec2-auto-scaling-106
    q: "A CloudWatch dashboard shows no GroupInServiceInstances data for an EC2 Auto Scaling group. What should the operator do?"
    a: "Enable group metrics collection on the Auto Scaling group. The metrics are free at one-minute granularity but off until enabled."
    facts: [group-metrics-enable]
---
EC2 Auto Scaling operational troubleshooting includes checking suspended processes and the desired-capacity choice on termination requests. Those settings explain blocked launches, excess capacity and replacement instances.

### How it works

1. Check whether Launch is suspended when scale-out and Availability Zone rebalancing stop. Suspending Launch blocks both.
2. Check whether Terminate is suspended when AZRebalance launches instances without removing old ones. The group can remain above maximum capacity until Terminate resumes.
3. Choose whether to decrement desired capacity when using terminate-instance-in-auto-scaling-group. The no-decrement option preserves desired capacity and causes a replacement launch.
4. Treat the termination call as a request. The instance does not terminate immediately.

### Exam cues

- If the question says Launch is suspended and scale-out is blocked, think resume Launch, because its suspension also stops AZRebalance.
- If the question says rebalancing leaves capacity above maximum with Terminate suspended, think resume Terminate, because rebalancing can launch without removing old instances.
- If the question says terminate an Auto Scaling instance while preserving desired capacity, think no decrement, because the group launches a replacement.
- If the question says the instance remains after a termination call returns, think termination request, because termination is not immediate.
- If the question says Auto Scaling group metrics are missing in CloudWatch, think enable group metrics collection, because they are off by default.

### Remember

- Launch suspension blocks scale-out and rebalancing.
- Terminate suspension can leave capacity above maximum until it resumes.
- The termination CLI requires a decrement choice.

> **Trap:** Preserving desired capacity while terminating an instance causes a replacement launch.
