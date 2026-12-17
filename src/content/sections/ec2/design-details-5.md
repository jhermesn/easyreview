---
title: "PLACEHOLDER ec2/design-details-5"
level: associate
order: 200
facts:
  - id: instance-size
    text: "Within an EC2 instance family, larger sizes provide more virtual CPUs (vCPUs) and memory."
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
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
