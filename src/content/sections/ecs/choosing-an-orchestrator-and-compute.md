---
title: ECS, EKS or Lambda, and which compute runs them
level: professional
order: 150
facts:
  - id: orch-ecs
    text: AWS guidance suggests ECS when you want less to operate and do not want to manage a Kubernetes control plane.
    source: https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-container-service.html
  - id: orch-eks
    text: AWS guidance suggests EKS when you need the Kubernetes API and ecosystem, portability to other environments, or already use Kubernetes skills and tools.
    source: https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-container-service.html
  - id: orch-ecs-charge
    text: There is no additional charge for ECS orchestration; you pay for the resources used.
    source: https://aws.amazon.com/ecs/pricing/
  - id: orch-eks-charge
    text: EKS charges a fee per cluster hour, higher for Kubernetes versions in extended support.
    source: https://aws.amazon.com/eks/pricing/
  - id: orch-fargate-limits
    text: Fargate does not support GPUs or privileged containers, and each task or pod is isolated by a virtualization boundary.
    source: https://aws.amazon.com/fargate/faqs/
  - id: orch-fargate-daemon
    text: ECS tasks on Fargate do not support the DAEMON scheduling strategy.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
  - id: orch-managed-instances
    text: ECS Managed Instances offer specialized instance types such as GPU ones, with AWS managing the instances.
    source: https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-container-service.html
  - id: orch-auto-mode
    text: EKS Auto Mode manages compute, networking, load balancing, DNS, block storage and GPU support, for a fee on top of EC2 instance charges.
    source: https://aws.amazon.com/eks/pricing/
  - id: orch-node-ami
    text: EKS managed node groups can use a launch template with a custom AMI.
    source: https://docs.aws.amazon.com/eks/latest/userguide/managed-node-groups.html
  - id: orch-hybrid
    text: EKS Hybrid Nodes need a reliable connection to AWS and are not a fit for disconnected environments, where AWS suggests EKS Anywhere.
    source: https://docs.aws.amazon.com/eks/latest/userguide/hybrid-nodes-overview.html
  - id: orch-lambda-limit
    text: "Since November 2026, an on-demand Lambda Event Function can run for up to 30 minutes (1,800 seconds), double the earlier 15-minute limit."
    source: https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-30-minute-ondemand-event-functions/
  - id: orch-spot
    text: Fargate Spot runs interruption-tolerant ECS tasks on spare capacity at a discount.
    source: https://aws.amazon.com/fargate/faqs/
  - id: orch-ec2-billing
    text: "ECS on EC2 has no extra charge: you pay for the instances and other resources that you create, so an instance costs the same when no task uses it."
    source: https://aws.amazon.com/ecs/pricing/
  - id: orch-fargate-billing
    text: "Fargate charges for the vCPU, memory and storage that a task requests, from the image pull until the task ends, with a minimum of one minute."
    source: https://aws.amazon.com/ecs/pricing/
  - id: orch-variable-load
    text: "AWS suggests Fargate for variable or unpredictable ECS workloads, and EC2 instances for specific instance types, capacity reservations, privileged capabilities or custom AMIs."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-configuration.html#ecs-configuration-capacity
cards:
  - id: ecs-130
    q: A team runs only on AWS, has no Kubernetes experience and wants the least operational work to run long-lived containers. ECS or EKS?
    a: |-
      ECS, usually with Fargate.
      It is the AWS-native option with less to operate.
    facts: [orch-ecs, orch-ecs-charge]
  - id: ecs-131
    q: A workload depends on Kubernetes operators and must stay portable to on-premises clusters. Which AWS container service fits?
    a: |-
      EKS.
      It offers the standard Kubernetes API and ecosystem, with a per-cluster fee.
    facts: [orch-eks, orch-eks-charge]
  - id: ecs-132
    q: An ECS workload needs a GPU and the team does not want to patch hosts. Is Fargate the answer?
    a: |-
      No. Fargate has no GPU support.
      Use ECS Managed Instances.
    trap: true
    facts: [orch-fargate-limits, orch-managed-instances]
  - id: ecs-133
    q: A monitoring agent must run once on every host of an ECS service fleet. Can the fleet be Fargate with a daemon service?
    a: |-
      No. Fargate does not support the daemon strategy.
      There are no hosts to place it on; run the agent beside the app in each task.
    trap: true
    facts: [orch-fargate-daemon]
  - id: ecs-134
    q: An EKS team wants AWS to manage nodes, load balancing and block storage. Which option fits?
    a: |-
      EKS Auto Mode.
      It costs a fee on top of the EC2 instances.
    facts: [orch-auto-mode]
  - id: ecs-145
    q: "An Amazon ECS cluster runs on EC2 instances that sit mostly empty between short bursts of tasks. How would Fargate change the bill?"
    a: "With EC2, the instances are billed while they run, with or without tasks.\nWith Fargate, the bill covers the resources that each task requests, only while the task runs."
    facts: [orch-ec2-billing, orch-fargate-billing, orch-variable-load]
  - id: ecs-146
    q: "A large Amazon ECS fleet runs at a steady high load, needs a specific instance type and has a team that can patch hosts. Fargate or EC2 capacity?"
    a: "EC2 capacity. It allows specific instance types and capacity reservations, and packed instances leave little idle cost.\nFargate suits variable load and teams that want no host work."
    trap: true
    facts: [orch-variable-load, orch-ec2-billing]
---
Two choices are separate: who schedules the containers, and who owns the machines under them. Decide the first by the API you need, then the second by how much host control the workload demands.

### How it works

1. Short event-driven work can stay a Lambda function if it fits the runtime limit.
2. For containers, pick ECS for lower operational work on AWS, or EKS when the Kubernetes API, tooling or portability is required.
3. Pick compute: Fargate for no hosts, managed capacity for instance choice without host operations, or EC2 for full control.
4. Use Spot capacity only for work that survives interruption.

| Compute | Fits when | Does not fit |
|---|---|---|
| Fargate | No hosts to run, isolation per task or pod | GPU, privileged containers, daemon services |
| ECS Managed Instances | ECS needs GPU or specific instance types | Full control of the host |
| EKS Auto Mode | Kubernetes with managed nodes and add-ons | A fee on top of EC2 is unwanted |
| EC2 or managed node groups | Custom AMI or host access | Least operations |

### Exam cues

- If the question says least operational overhead on AWS, think ECS with Fargate, because there is no control plane fee and no host to manage.
- If the question says Kubernetes manifests, operators or portability, think EKS, because it keeps the Kubernetes API.
- If the question says no connectivity to AWS, think EKS Anywhere, because Hybrid Nodes need the connection.
- If the question says steady, large and price sensitive with host skills in the team, think ECS on EC2, because you can fill the instances and reserve capacity.
- If the question says bursty, periodic or small tasks, think Fargate, because an idle host costs money and an absent task does not.

### Remember

- ECS orchestration has no extra charge; EKS charges per cluster.
- Fargate has no GPU or privileged mode.
- Managed node groups can use a custom AMI.
- ECS on EC2 bills instances; Fargate bills the resources that tasks request.

> **Trap:** Containers alone do not call for Kubernetes. Choose it when its API, tooling or portability is needed.
