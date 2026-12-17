---
title: "Compute Optimizer basics"
level: foundational
order: 5
facts:
  - id: rightsizing
    text: "AWS Compute Optimizer analyzes the configuration and utilization of AWS resources to recommend rightsizing and to find idle resources."
    source: https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html#what-is-compute-optimizer
  - id: resource-coverage
    text: "Compute Optimizer recommendations cover resources such as EC2 instances and Auto Scaling groups, Lambda functions and EBS volumes; its supported list does not include EFS file systems or S3 buckets."
    source: https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html
cards:
  - id: compute-optimizer-009
    q: "A company suspects many EC2 instances are oversized. Which service recommends better sizes from usage data?"
    a: "AWS Compute Optimizer."
    facts: [rightsizing]
  - id: compute-optimizer-010
    q: "Can AWS Compute Optimizer recommend configurations for EC2, Auto Scaling groups, EBS and Lambda, or for EFS and S3?"
    a: "It supports EC2, EC2 Auto Scaling groups, EBS and Lambda among other resources. EFS and S3 are outside its supported resource list."
    facts: [resource-coverage]
---
AWS Compute Optimizer recommends resource sizes based on how resources are actually used.

### How it works

1. Opt in to Compute Optimizer.
2. It analyzes utilization metrics.
3. It recommends rightsizing and flags idle resources.

### Exam cues

- If the question says Compute Optimizer resource coverage, think EC2, Auto Scaling groups, EBS and Lambda among others, because EFS and S3 are not listed as supported resources.
- If the question says rightsizing recommendations, think Compute Optimizer.

### Remember

- Rightsizing and idle resources.

> **Trap:** Compute Optimizer recommends; it does not resize resources by itself.
