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
  - id: terminate-blocks
    text: With Terminate suspended, the group cannot scale in and ReplaceUnhealthy is inactive; instances marked unhealthy stay until Terminate resumes and are then replaced.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/understand-how-suspending-processes-affects-other-processes.html
  - id: alarm-suspended
    text: With AlarmNotification suspended, the group does not run scaling policies when their CloudWatch alarms are in breach.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/understand-how-suspending-processes-affects-other-processes.html
  - id: scheduled-suspended
    text: ScheduledActions is the process that runs scheduled scaling, so suspending it stops the scheduled changes.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-suspend-resume-processes.html
  - id: lb-suspended
    text: Instances launched while AddToLoadBalancer is suspended are not added to the load balancer when it resumes; you must register them yourself.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/understand-how-suspending-processes-affects-other-processes.html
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
  - id: ec2-auto-scaling-115
    q: An EC2 Auto Scaling group has only the Terminate process suspended, and an instance fails its health check. What happens to it?
    a: "It is marked unhealthy but stays. ReplaceUnhealthy is inactive while Terminate is suspended.\nWhen Terminate resumes, the instance is replaced."
    trap: true
    facts: [terminate-blocks]
  - id: ec2-auto-scaling-116
    q: A team wants an EC2 Auto Scaling group to stop reacting to load alarms for an hour, but failed instances must still be replaced. Which process should it suspend?
    a: "AlarmNotification. The group then ignores alarms of its scaling policies.\nSuspending Terminate would also stop the replacement of unhealthy instances."
    facts: [alarm-suspended, terminate-blocks]
  - id: ec2-auto-scaling-117
    q: AddToLoadBalancer was suspended on an EC2 Auto Scaling group and then resumed. Some new instances get no traffic. Why?
    a: "They launched during the suspension, and resuming does not add them.\nRegister those instances with the target group manually."
    trap: true
    facts: [lb-suspended]
---
EC2 Auto Scaling operational troubleshooting includes checking suspended processes and the desired-capacity choice on termination requests. Those settings explain blocked launches, excess capacity and replacement instances.

### How it works

1. Check whether Launch is suspended when scale-out and Availability Zone rebalancing stop. Suspending Launch blocks both.
2. Check whether Terminate is suspended when AZRebalance launches instances without removing old ones. The group can remain above maximum capacity until Terminate resumes.
3. Choose whether to decrement desired capacity when using terminate-instance-in-auto-scaling-group. The no-decrement option preserves desired capacity and causes a replacement launch.
4. Treat the termination call as a request. The instance does not terminate immediately.

| Suspended process | What stops |
|---|---|
| Launch | Scale-out, rebalancing and replacement launches |
| Terminate | Scale-in and unhealthy replacement |
| AlarmNotification | Scaling policies that react to alarms |
| ScheduledActions | Scheduled scaling |
| AddToLoadBalancer | Registration of new instances |

### Exam cues

- If the question says Launch is suspended and scale-out is blocked, think resume Launch, because its suspension also stops AZRebalance.
- If the question says rebalancing leaves capacity above maximum with Terminate suspended, think resume Terminate, because rebalancing can launch without removing old instances.
- If the question says terminate an Auto Scaling instance while preserving desired capacity, think no decrement, because the group launches a replacement.
- If the question says ignore load alarms but keep self-healing, think AlarmNotification, because only scaling policies depend on it.
- If the question says the instance remains after a termination call returns, think termination request, because termination is not immediate.
- If the question says Auto Scaling group metrics are missing in CloudWatch, think enable group metrics collection, because they are off by default.

### Remember

- Launch suspension blocks scale-out and rebalancing.
- Terminate suspension can leave capacity above maximum until it resumes.
- Terminate suspension also stops the replacement of unhealthy instances.
- The termination CLI requires a decrement choice.

> **Trap:** Preserving desired capacity while terminating an instance causes a replacement launch.
