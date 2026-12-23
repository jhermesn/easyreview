---
title: Moving to Graviton as a cost decision
level: professional
order: 240
facts:
  - id: good-candidate
    text: AWS names Linux or BSD workloads built from open-source components or code you control as good Graviton candidates. Interpreted and JIT languages should run as-is or with minor changes; compiled languages must be built for arm64.
    source: https://aws.amazon.com/ec2/graviton/getting-started/
  - id: inventory
    text: Before moving, check arm64 support in the operating system, container images, libraries, build tools and production agents. The open-source Porting Advisor for Graviton reports missing or outdated libraries and code that may need changes.
    source: https://aws.amazon.com/ec2/graviton/getting-started/
  - id: compare
    text: Graviton vCPUs are physical cores, so AWS recommends loading both the x86 and the Graviton instance fully to find the sustainable maximum before latency or errors exceed limits.
    source: https://aws.amazon.com/ec2/graviton/getting-started/
  - id: rollout
    text: One Auto Scaling group can run Graviton and x86 instances through launch template overrides, and AWS suggests a canary or blue/green deployment that sends part of the traffic to Graviton first.
    source: https://aws.amazon.com/ec2/graviton/getting-started/
  - id: ecs
    text: ECS 64-bit ARM tasks run on Fargate or EC2 with Linux only, and Fargate needs platform version 1.4.0 or later.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-arm64.html
  - id: lambda
    text: A Lambda function moves to arm64 cleanly when you control the code and every dependency has an arm64 version; layers and extensions must be checked, and container image functions need a new image.
    source: https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html
  - id: manifest
    text: A Docker manifest list in ECR groups images for different architectures, and an ECS task definition or EKS pod spec can reference it like any other image.
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/docker-push-multi-architecture-image.html
  - id: eks
    text: EKS clusters can mix amd64 and arm64 and Karpenter can allow both; AWS recommends keeping each workload on one architecture unless capacity of that one is unavailable.
    source: https://docs.aws.amazon.com/eks/latest/best-practices/cost-opt-compute.html
  - id: rds-modify
    text: Changing an RDS DB instance class causes downtime, and happens in the next maintenance window unless you apply it immediately.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ModifyInstance.Settings.html
  - id: aurora-mixed
    text: Aurora Replicas do not have to use the same DB instance class as the primary instance.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Managing.Performance.html
  - id: savings-plans
    text: Compute Savings Plans apply regardless of instance family, while EC2 Instance Savings Plans are tied to one instance family in one Region.
    source: https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html
  - id: inferentia
    text: AWS Inferentia chips are AWS-designed accelerators for deep learning and generative AI inference.
    source: https://aws.amazon.com/ai/machine-learning/inferentia/
cards:
  - id: ec2-250
    q: A team compares an x86 and a Graviton EC2 instance type to lower cost. Is picking the lower hourly price enough?
    a: "No. Load both to their sustainable maximum under your latency and error limits.\nThen compare what each unit of work costs."
    trap: true
    facts: [compare]
  - id: ec2-251
    q: A company has Java services on Linux and a licensed x86-only binary whose vendor offers no arm64 build. Which should move to Graviton first?
    a: "The Java services.\nInterpreted and JIT code usually runs with little change. A closed binary without an arm64 build cannot be recompiled by you."
    facts: [good-candidate, inventory]
  - id: ec2-252
    q: Before moving a C++ service and its monitoring agent to Graviton EC2 instances, how can the team find code and libraries that need work?
    a: "Inventory the stack for arm64 support and run Porting Advisor for Graviton on the source.\nAgents and build tools count, not only the application."
    facts: [inventory]
  - id: ec2-253
    q: An ECS service must run the same image tag on x86 and Graviton capacity while tasks move gradually. What should be pushed to ECR?
    a: "A multi-architecture manifest list.\nThe task definition references it like any ECR image."
    facts: [manifest]
  - id: ec2-254
    q: A team wants to run Windows containers on ECS with Graviton capacity to save money. Is that possible?
    a: "No. ECS 64-bit ARM workloads are Linux only."
    trap: true
    facts: [ecs]
  - id: ec2-255
    q: A Lambda function deployed as a container image must move to arm64 to save cost. Is changing the architecture setting enough?
    a: "No. It needs a new image built for arm64.\nEvery dependency in that image must have an arm64 version too."
    facts: [lambda]
  - id: ec2-256
    q: A team holds an EC2 Instance Savings Plan for an x86 family and moves the fleet to a Graviton family. Does the plan follow?
    a: "No. It is tied to one family in one Region.\nA Compute Savings Plan would apply to the new family."
    trap: true
    facts: [savings-plans]
  - id: ec2-257
    q: A team must change an RDS DB instance to a Graviton instance class with no surprise during business hours. How should it schedule the change?
    a: "Leave apply immediately off so it runs in the maintenance window, and expect downtime."
    facts: [rds-modify]
  - id: ec2-258
    q: An Aurora cluster should try a Graviton class without first changing the writer. Is a mixed cluster possible?
    a: "Yes. Add a Graviton Aurora Replica.\nReplicas need not use the primary's instance class. Test it with read traffic first."
    facts: [aurora-mixed]
  - id: ec2-259
    q: An EC2 fleet must shift to Graviton while limiting the effect of an architecture problem. What rollout fits?
    a: "A canary or blue/green deployment that sends part of the traffic to Graviton.\nOne Auto Scaling group can hold both architectures through launch template overrides."
    facts: [rollout]
---
Graviton is AWS's Arm (arm64) processor family. Moving to it can lower cost, but the saving is real only if the software runs on arm64 and does the same work for less money. Treat it as a port with a price test, not as a change of instance type.

### How it works

1. Inventory the operating system, images, libraries, build tools and agents for arm64 support.
2. Build for arm64, as a multi-architecture image when both must run.
3. Load test x86 and Graviton to their sustainable maximum.
4. Send a share of traffic to Graviton, then move the rest.

| Workload | Effort | Check |
|---|---|---|
| Interpreted or JIT code on Linux | Low | Native dependencies |
| Lambda | Low to medium | Layers, extensions, images |
| RDS or Aurora | Low code change | Downtime for the class change |
| Compiled code | Medium | Rebuild and test |
| Closed binary without arm64 build | Blocked | Ask the vendor |

### Exam cues

- If the question says one tag must run on both architectures, think manifest list, because the same reference serves both.
- If the question says discounts must survive the move, think Compute Savings Plans, because they ignore instance family.
- If the question says deep learning inference that needs an accelerator, think Inferentia, because it is an accelerator built for inference and Graviton is a CPU.

### Remember

- ECS on arm64 is Linux only; Fargate needs platform version 1.4.0 or later.
- Changing an RDS instance class causes downtime.
- Aurora Replicas may use a different class from the writer.
- EC2 Instance Savings Plans stay with their family.

> **Trap:** A cheaper instance is not a cheaper workload. Measure cost per unit of work at the same latency and error limits.
