---
title: Instance sizing and CPU performance
level: associate
order: 200
facts:
  - id: instance-size
    text: "Each size in an EC2 instance family has its own vCPU count and memory, which grow as the size increases in the per-size specifications."
    source: https://docs.aws.amazon.com/ec2/latest/instancetypes/gp.html#gp_hardware
  - id: processor-architecture
    text: "EC2 instance families offer Intel or AMD processors using x86_64, or AWS Graviton processors using the Arm architecture (arm64)."
    source: https://docs.aws.amazon.com/ec2/latest/instancetypes/gp.html#gp_summary
  - id: fixed-cpu-performance
    text: "AWS recommends fixed-performance EC2 instances for applications that need consistently high CPU utilization; burstable instances use CPU credits to exceed their baseline."
    source: https://docs.aws.amazon.com/ec2/latest/instancetypes/instance-types.html#instance-performance
cards:
  - id: ec2-228
    q: "An Amazon EC2 application needs more CPU and memory while staying in the same instance family. Which instance selection should the developer compare?"
    a: "Larger sizes within that family. Size determines the allocated vCPUs and memory."
    facts: [instance-size]
  - id: ec2-229
    q: "Which processor architectures can a developer choose when selecting an Amazon EC2 instance family?"
    a: "x86_64 with Intel or AMD, or arm64 with AWS Graviton."
    facts: [processor-architecture]
  - id: ec2-230
    q: "An Amazon EC2 application keeps CPU utilization high throughout the day. Should its developer choose fixed-performance or burstable instances?"
    a: "Fixed-performance instances. AWS recommends them for consistently high CPU demand; burstable instances rely on CPU credits above baseline."
    facts: [fixed-cpu-performance]
---
EC2 instance choices include processor architecture, size within a family, and CPU performance behavior. Match the size and performance model to the workload's needs.

### How it works

1. Choose a processor architecture: Intel or AMD with x86_64, or AWS Graviton with Arm (arm64).
2. Compare sizes within the same instance family. Larger sizes provide more vCPUs and memory.
3. For applications that need consistently high CPU utilization, choose fixed-performance instances. Burstable instances use CPU credits to exceed their baseline.

### Exam cues

- If an application needs more vCPUs and memory while staying in the same EC2 family, think about a larger size, because larger family sizes provide more of both.
- If the question asks which processor architectures are available across EC2 families, think x86_64 with Intel or AMD, or arm64 with AWS Graviton, because EC2 families offer those processor options.
- If an application keeps CPU utilization high throughout the day, think fixed-performance instances, because AWS recommends them for consistently high CPU utilization.

### Remember

- Larger sizes within a family provide more vCPUs and memory.
- Intel and AMD use x86_64; AWS Graviton uses arm64.
- Burstable instances use CPU credits to exceed their baseline.

> **Trap:** Burstable instances can exceed their baseline with CPU credits, but AWS recommends fixed-performance instances for applications that need consistently high CPU utilization.
