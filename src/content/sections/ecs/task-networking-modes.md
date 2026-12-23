---
title: Task network modes on EC2
level: associate
order: 25
facts:
  - id: mode-setting
    text: "The network mode in the task definition decides how an Amazon ECS task on an EC2 instance connects to the network. AWS recommends awsvpc unless there is a specific need for another mode."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-networking.html
  - id: mode-awsvpc
    text: "In awsvpc mode each ECS task gets its own elastic network interface with a private IP address and its own security groups, on EC2 as well as on Fargate."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-networking-awsvpc.html
  - id: mode-monitoring
    text: "Because the network interface belongs to one task in awsvpc mode, VPC Flow Logs can show the traffic of that task."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-networking-awsvpc.html
  - id: mode-bridge
    text: "In bridge mode, the default on Linux when no mode is set, a virtual network inside the EC2 instance maps host ports to container ports. Leaving out the host port gives a dynamic port, so copies of a task can share an instance."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/networking-networkmode-bridge.html
  - id: mode-bridge-rules
    text: "With bridge mode and dynamic ports it is hard to write security group rules that let one service talk only to one other service, because the services have no fixed ports."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/networking-networkmode-bridge.html
  - id: mode-host
    text: "In host mode the container ports map straight to the network interface of the EC2 instance. Ports cannot be dynamic, so two copies of the same task cannot run on one instance."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-networking.html
  - id: mode-target-type
    text: "A load balanced ECS service whose tasks use awsvpc mode needs a target group of type ip, not instance, because the target is a network interface and not an EC2 instance."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/alb.html
  - id: mode-instance-target
    text: "With dynamic host ports, an Application Load Balancer registers a container as an EC2 instance ID and port, so it can reach several copies on one instance."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/alb.html
  - id: mode-eni-limit
    text: "Each awsvpc task uses one of the network interfaces that the EC2 instance type allows. The awsvpcTrunking account setting raises that limit on supported instance types."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-networking-awsvpc.html
  - id: mode-internet
    text: "Awsvpc tasks on EC2 Linux instances get no public IP address, so they need a private subnet with a NAT gateway to reach the internet; a public subnet does not give them access."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-networking-awsvpc.html
cards:
  - id: ecs-137
    q: "Several Amazon ECS services share the same EC2 instances, and only one of them may reach a database. Which network mode lets a security group enforce this?"
    a: "awsvpc. Each task has its own network interface and security groups, so the database can allow only the group of that service.\nIn bridge and host modes the traffic uses the network interface of the instance."
    facts: [mode-awsvpc, mode-bridge, mode-host]
  - id: ecs-138
    q: "An Amazon ECS service on EC2 moves from bridge to awsvpc mode, and its load balancer cannot register the tasks in the old instance target group. What must change?"
    a: "Use a target group of type ip. A task in awsvpc mode is reached through its own network interface, not through the instance.\nThis applies on EC2 and not only on Fargate."
    trap: true
    facts: [mode-target-type, mode-awsvpc]
  - id: ecs-139
    q: "Amazon ECS tasks in awsvpc mode do not fit on EC2 instances that still have free CPU and memory. What is the likely limit, and how can it be raised?"
    a: "The number of network interfaces per instance, because each task uses one.\nTurn on the `awsvpcTrunking` account setting with a supported instance type."
    trap: true
    facts: [mode-eni-limit]
  - id: ecs-140
    q: "Amazon ECS tasks on EC2 use awsvpc mode in a public subnet and cannot reach the internet. Why?"
    a: "Their network interfaces get no public IP address on EC2 Linux instances.\nPlace the tasks in a private subnet with a route to a NAT gateway."
    trap: true
    facts: [mode-internet]
  - id: ecs-141
    q: "How do the bridge and host network modes of Amazon ECS differ when several copies of one task must run on the same EC2 instance?"
    a: "Bridge mode can give each copy a dynamic host port, so the copies can share an instance.\nHost mode uses fixed ports of the instance, so only one copy fits."
    facts: [mode-bridge, mode-host]
---
The network mode decides whether a task has a network identity of its own or borrows the one of its EC2 instance. Fargate always uses `awsvpc`; on EC2 it is a choice.

### How it works

1. Set the network mode in the task definition.
2. With `awsvpc`, choose subnets and security groups for the task. ECS creates a network interface for it and attaches the interface to the instance.
3. With `bridge` or `host`, the traffic of the containers enters and leaves through the interface of the instance.

| Mode | Network interface | Several copies on one instance | Load balancer target type |
|---|---|---|---|
| `awsvpc` | One per task, with its own security groups | Yes, up to the interface limit | ip |
| `bridge` | The interface of the instance | Yes, with dynamic host ports | instance |
| `host` | The interface of the instance | No, the ports are fixed | instance |

### Exam cues

- If the question says different security groups for services on the same instances, think `awsvpc`, because the groups attach to the task.
- If the question says monitor the network traffic of single tasks, think `awsvpc` with VPC Flow Logs, because each task has its own interface.
- If the question says several copies per instance behind an Application Load Balancer in bridge mode, think dynamic host ports, because no two copies then compete for one host port.
- If the question says instances have free memory but accept no more `awsvpc` tasks, think interface limits and trunking, because each task uses one network interface of the instance.

### Remember

- `awsvpc` needs a target group of type ip on every launch type.
- Bridge is the default mode on Linux when the task definition sets none.
- `awsvpc` tasks on EC2 have no public IP address; use a NAT gateway for internet access.

> **Trap:** Security groups of the instance cannot separate two services that run on it in bridge or host mode. Use `awsvpc` for rules per task.
