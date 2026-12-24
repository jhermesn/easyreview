---
title: "EC2 Auto Scaling basics"
level: foundational
order: 5
facts:
  - id: instance-count-scaling
    text: EC2 Auto Scaling changes group capacity by launching or terminating EC2 instances.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/auto-scaling-groups.html
  - id: asg
    text: "Amazon EC2 Auto Scaling keeps the right number of EC2 instances for the load, in collections called Auto Scaling groups with a minimum, desired and maximum size; scaling policies change the count within those limits."
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html#what-is-amazon-ec2-auto-scaling
  - id: capacity
    text: An Auto Scaling group attempts to maintain desired capacity even without scaling policies; manual desired-capacity changes must stay within its minimum and maximum size limits.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-capacity-limits.html#asg-capacity-limits
  - id: unexpected-loss
    text: An Auto Scaling group launches replacement instances after unexpected termination to maintain desired capacity.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-capacity-limits.html#asg-capacity-limits
  - id: regional-group
    text: "An EC2 Auto Scaling group spans one AWS Region and can use multiple Availability Zones within that Region."
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/auto-scaling-benefits.html#auto-scaling-benefits
  - id: capacity-reservations
    text: "EC2 Auto Scaling can launch group instances into matching EC2 Capacity Reservations."
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/use-ec2-capacity-reservations.html#how-to-use-capacity-reservations
  - id: target-tracking-basic
    text: "Target tracking keeps a metric, such as average CPU, near a value you choose, as a thermostat keeps a temperature."
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html
  - id: predictive-basic
    text: "Predictive scaling studies past load to find daily or weekly patterns, and it adds capacity before the expected load arrives."
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-predictive-scaling.html
  - id: predictive-cpu
    text: "A predictive scaling policy has a metric and a target utilization, for example average CPU."
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-create-policy.html#create-a-predictive-scaling-policy-in-the-console
cards:
  - id: ec2-auto-scaling-109
    q: What resource does EC2 Auto Scaling add or remove when it scales a group?
    a: EC2 instances. It changes group capacity by launching or terminating instances.
    facts: [instance-count-scaling]
  - id: ec2-auto-scaling-084
    q: "Traffic to a web app doubles every evening. How can the number of EC2 instances follow the load automatically?"
    a: "Amazon EC2 Auto Scaling, with an Auto Scaling group and a scaling policy."
    facts: [asg]
  - id: ec2-auto-scaling-085
    q: "What three sizes does an EC2 Auto Scaling group define?"
    a: "Minimum, desired and maximum number of instances."
    facts: [asg]
  - id: ec2-auto-scaling-029
    q: An EC2 Auto Scaling group must keep a fixed fleet size without demand-based scaling. Which setting defines that size?
    a: Desired capacity. The group maintains it and replaces unexpectedly terminated instances.
    facts:
      - capacity
      - unexpected-loss
  - id: ec2-auto-scaling-092
    q: "Can one EC2 Auto Scaling group span Availability Zones in different AWS Regions?"
    a: "No. A group can span multiple Availability Zones within one Region."
    facts: [regional-group]
  - id: ec2-auto-scaling-093
    q: "How can an EC2 Auto Scaling group use reserved compute capacity?"
    a: "Launch matching instances into EC2 Capacity Reservations."
    facts: [capacity-reservations]
  - id: ec2-auto-scaling-134
    q: "An application on EC2 has high load every weekday morning. Which EC2 Auto Scaling option adds instances before the load arrives?"
    a: "Predictive scaling. It learns daily and weekly patterns from past data.\nTarget tracking reacts only after the metric changes."
    facts: [predictive-basic, target-tracking-basic]
  - id: ec2-auto-scaling-135
    q: "An EC2 Auto Scaling group should hold average CPU use at about 50 percent. Which policy type fits?"
    a: "Target tracking.\nIt adds instances above the target and removes them below it, like a thermostat."
    facts: [target-tracking-basic]
revised:
  - date: 2026-12-17
    note: "Capacity notes now state that scaling policies are optional and manual changes respect group limits."
    cards: []
---
Amazon EC2 Auto Scaling adds and removes EC2 instances so capacity matches demand, which supports elasticity and availability.

### How it works

1. Create an Auto Scaling group with minimum, desired and maximum sizes.
2. Change desired capacity manually or use optional scaling policies to adjust it as load changes. Both operate within the minimum and maximum sizes.
3. The group replaces instances to keep the count.

### Exam cues

- If the question says change EC2 fleet capacity, think EC2 Auto Scaling, because it launches or terminates instances instead of attaching a volume to a running instance.
- If the question says an Auto Scaling group should use reserved EC2 capacity, think Capacity Reservations, because matching group instances can launch into them.
- If the question says an EC2 Auto Scaling group must survive an Availability Zone failure, think multiple zones in one Region, because a group can span those zones.
- If the question says match the number of EC2 instances to demand, think EC2 Auto Scaling.
- If the question says keep a metric at a value, think target tracking; if it says a repeating daily pattern, think predictive scaling, because it acts before the load.

### Remember

- Group sizes: minimum, desired, maximum. Desired capacity stays within those limits.
- Scaling policies are optional; without them or scheduled changes, the group maintains its desired capacity.
- Target tracking reacts. Predictive scaling prepares.

> **Trap:** Auto Scaling changes how many instances run (horizontal scaling); it does not resize one instance.
