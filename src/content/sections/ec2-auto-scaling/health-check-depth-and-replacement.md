---
title: Choosing a health check that is safe for replacement
level: professional
order: 140
facts:
  - id: local-check
    text: A shallow, or local, health check tests only what runs on the instance, such as its processes and file system. AWS recommends adding this kind of load balancer check to the Auto Scaling group.
    source: https://aws.amazon.com/blogs/networking-and-content-delivery/choosing-the-right-health-check-with-elastic-load-balancing-and-ec2-auto-scaling/
  - id: deep-check
    text: A deep health check also tests external dependencies such as a database, so a short failure of the dependency can make healthy instances look unhealthy.
    source: https://aws.amazon.com/blogs/networking-and-content-delivery/choosing-the-right-health-check-with-elastic-load-balancing-and-ec2-auto-scaling/
  - id: no-deep-in-group
    text: AWS advises against using deep load balancer checks in an Auto Scaling group, because one dependency failure can mark every instance unhealthy and start replacements that fix nothing.
    source: https://aws.amazon.com/blogs/networking-and-content-delivery/choosing-the-right-health-check-with-elastic-load-balancing-and-ec2-auto-scaling/
  - id: fail-open
    text: When every target fails its health check, the load balancer fails open and sends traffic to all of them, while EC2 Auto Scaling still sees them as unhealthy.
    source: https://aws.amazon.com/blogs/networking-and-content-delivery/choosing-the-right-health-check-with-elastic-load-balancing-and-ec2-auto-scaling/
  - id: ec2-only-limit
    text: EC2 status checks do not see application failures inside the instance, so a group that uses only them keeps an instance whose application has stopped.
    source: https://aws.amazon.com/blogs/networking-and-content-delivery/choosing-the-right-health-check-with-elastic-load-balancing-and-ec2-auto-scaling/
  - id: external-monitor
    text: "Synthetic canaries follow real customer paths from outside the workload and find failures that internal telemetry misses; alarms belong on the signals that need action."
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel11-bp01.html
  - id: heartbeat
    text: With deep checks on the load balancer only, instances can report local health to a table, and a watcher function marks a broken one with SetInstanceHealth.
    source: https://aws.amazon.com/blogs/networking-and-content-delivery/choosing-the-right-health-check-with-elastic-load-balancing-and-ec2-auto-scaling/
  - id: maintain-one
    text: An Auto Scaling group replaces an instance that ends or fails a health check to keep its desired capacity, so a group of one instance recovers on its own.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-capacity-limits.html
  - id: other-zone
    text: With several Availability Zones enabled, Auto Scaling can launch the replacement in another zone when one becomes unavailable.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/auto-scaling-benefits.html
  - id: throttled-marking
    text: When load balancer checks report every instance unhealthy, EC2 Auto Scaling might mark fewer of them unhealthy at a time, so far fewer are replaced at once.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-checks-overview.html
cards:
  - id: ec2-auto-scaling-119
    q: The health check path of a web application queries its shared database, and the EC2 Auto Scaling group uses load balancer health checks. The database fails for a few minutes. What can happen to the fleet?
    a: "Every instance fails the check at once, and the group starts to replace instances that were fine.\nNew instances do not repair the database and make recovery longer. Use a local check for replacement."
    trap: true
    facts: [no-deep-in-group, deep-check]
  - id: ec2-auto-scaling-120
    q: An EC2 Auto Scaling group must replace instances whose web server process has crashed, but not react to outages of an external API. Which health check fits?
    a: "A load balancer health check on a path that tests only the local application, turned on in the group.\nEC2 status checks would miss the crash, and a check that calls the API would react to its outages."
    facts: [local-check, ec2-only-limit, deep-check]
  - id: ec2-auto-scaling-121
    q: A team removes the database query from the health check that drives EC2 Auto Scaling replacement. How can it still learn about database problems?
    a: "Monitor the dependency separately, with an end-to-end check that raises an alarm.\nReplacing instances is the wrong reaction to a failure they did not cause."
    facts: [external-monitor, no-deep-in-group]
  - id: ec2-auto-scaling-122
    q: A stateless application needs only one EC2 instance and can accept a few minutes of downtime. What is a low-cost way to recover from instance or zone failure?
    a: "An Auto Scaling group with minimum, maximum and desired capacity of 1 over subnets in several Availability Zones.\nIt launches a replacement, in another zone if needed. This is recovery, not continuous availability."
    facts: [maintain-one, other-zone]
  - id: ec2-auto-scaling-123
    q: All targets behind a load balancer fail a deep health check, yet users still get responses for a while. Then the EC2 Auto Scaling group terminates instances. Why do the two behave differently?
    a: "The load balancer fails open and keeps sending traffic when all targets are unhealthy.\nThe Auto Scaling group still sees unhealthy instances and starts replacing them, although it may slow the pace."
    trap: true
    facts: [fail-open, no-deep-in-group, throttled-marking]
  - id: ec2-auto-scaling-124
    q: A load balancer must use deep health checks to route around a failing zone, but the EC2 Auto Scaling group must replace only broken instances. How can both work?
    a: "Leave the load balancer checks out of the group.\nLet each instance report its local health, and let a watcher call `SetInstanceHealth` for the broken ones, a few at a time."
    facts: [heartbeat, no-deep-in-group]
---

A health check used for routing and one used for replacement answer different questions. Routing asks whether this instance can serve a request now. Replacement asks whether a new instance would fix the problem. If the answer to the second is no, the check should not drive the Auto Scaling group.

### How it works

1. Decide what the check covers. A local check tests processes and files on the instance. A deep check also calls dependencies.
2. Turn on load balancer health checks in the group when the check is local. EC2 status checks alone miss a crashed application.
3. Keep dependency tests in separate monitoring that alerts people or limits its own actions.
4. If the load balancer needs deep checks to route around a failing zone, keep them out of the group and report local health with `SetInstanceHealth`.

| Check | Detects | Use it for replacement |
|---|---|---|
| EC2 status check | Host, network and boot problems | Always on, but blind to the application |
| Local load balancer check | A crashed or broken application | Yes |
| Deep load balancer check | Also dependency failures | No, use it for routing or alarms |

One instance can use the same mechanism. A group with minimum, maximum and desired capacity of 1 over several zones replaces a failed instance for the price of one, with an interruption while the new one starts.

### Exam cues

- If the question says every instance was replaced during a database outage, think a health check that is too deep, because one shared failure marks all instances unhealthy.
- If the question says the application is down but the instances stay, think load balancer health checks turned on in the group, because EC2 status checks do not see the application.
- If the question says a single instance must heal itself at low cost, think a group of one across several zones, because the group keeps its desired capacity.

### Remember

- Local check: replace. Deep check: route or alert.
- When all targets are unhealthy, a load balancer fails open, while an Auto Scaling group still replaces instances, possibly more slowly.
- A group of one recovers, but is down while the replacement starts.

> **Trap:** The most complete health check is not the safest one. Tested dependencies become reasons to terminate healthy instances.
