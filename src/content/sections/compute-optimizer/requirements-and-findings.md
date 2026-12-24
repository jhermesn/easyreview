---
title: Requirements and findings of Compute Optimizer
level: associate
order: 15
facts:
  - id: findings-ec2
    text: "Compute Optimizer classifies an EC2 instance as under-provisioned, over-provisioned or optimized. An optimized instance can still get a suggestion for a newer instance generation."
    source: https://docs.aws.amazon.com/compute-optimizer/latest/ug/view-ec2-recommendations.html#ec2-recommendations-findings
  - id: supported-types
    text: "Compute Optimizer works only for the EC2 instance types on its supported list, so an instance of another type gets no recommendation."
    source: https://docs.aws.amazon.com/compute-optimizer/latest/ug/supported-resources.html#supported-ec2-instances
  - id: ec2-hours
    text: "EC2 instances and Auto Scaling groups need at least 30 hours of CloudWatch metrics from the last 14 days."
    source: https://docs.aws.amazon.com/compute-optimizer/latest/ug/requirements.html#requirements-ec2-instances
  - id: linked-role
    text: "Compute Optimizer reads the CloudWatch metrics of the account through its service-linked role, AWSServiceRoleForComputeOptimizer."
    source: https://docs.aws.amazon.com/compute-optimizer/latest/ug/using-service-linked-roles.html#slr-permissions
  - id: ebs-metrics
    text: "For EBS volumes, Compute Optimizer analyzes read and write bytes and operations per second."
    source: https://docs.aws.amazon.com/compute-optimizer/latest/ug/ebs-metrics-analyzed.html
  - id: ebs-recommendation
    text: "An EBS recommendation covers volume type, size, IOPS and throughput, and gives a performance risk and a monthly price for each option."
    source: https://docs.aws.amazon.com/compute-optimizer/latest/ug/view-ebs-recommendations.html
  - id: lambda-needs
    text: "A Lambda function gets a memory recommendation only if it has at most 1,792 MB of memory and at least 50 invocations in the last 14 days."
    source: https://docs.aws.amazon.com/compute-optimizer/latest/ug/requirements.html#requirements-lambda-functions
  - id: lambda-unavailable
    text: "A Lambda function outside these requirements has the finding Unavailable. The reason is Inconclusive for more than 1,792 MB and Insufficient data for fewer than 50 invocations."
    source: https://docs.aws.amazon.com/compute-optimizer/latest/ug/requirements.html#requirements-lambda-functions
cards:
  - id: compute-optimizer-020
    q: "Compute Optimizer shows no recommendation for one EC2 instance that has run for months with CloudWatch metrics. What should you check?"
    a: "Whether its instance type is on the supported list.\nThe 30 hours of metrics are met, so an unsupported type is the likely cause."
    facts: [supported-types, ec2-hours]
  - id: compute-optimizer-021
    q: "Compute Optimizer marks an EC2 instance as optimized and still lists another instance type. Is that a contradiction?"
    a: "No. Optimized means that the size fits the workload.\nCompute Optimizer can still suggest a newer instance generation."
    trap: true
    facts: [findings-ec2]
  - id: compute-optimizer-022
    q: "A Lambda function with 3,008 MB of memory runs thousands of times a day, and Compute Optimizer reports Unavailable. Why?"
    a: "Memory recommendations cover functions with at most 1,792 MB, so the reason is Inconclusive.\nMore invocations do not change this. Test other memory sizes yourself."
    trap: true
    facts: [lambda-needs, lambda-unavailable]
  - id: compute-optimizer-023
    q: "A Lambda function with 512 MB of memory ran 12 times in the last 14 days. What does Compute Optimizer report?"
    a: "Unavailable, with the reason Insufficient data.\nIt needs at least 50 invocations in the last 14 days."
    facts: [lambda-needs, lambda-unavailable]
  - id: compute-optimizer-024
    q: "An EBS volume has far more provisioned IOPS than it uses. How can Compute Optimizer help?"
    a: "It compares the read and write operations and bytes of the volume with its settings, and suggests a volume type, size, IOPS and throughput with a price for each.\nThe volume needs enough metric data first."
    facts: [ebs-metrics, ebs-recommendation]
  - id: compute-optimizer-025
    q: "How does Compute Optimizer get permission to read CloudWatch metrics?"
    a: "Through its service-linked role, `AWSServiceRoleForComputeOptimizer`.\nYou do not write a policy or install anything for the standard metrics."
    facts: [linked-role]
---

A recommendation appears only when a resource meets the requirements of Compute Optimizer. When one is missing, check the type, the data and the limits before you look for a permission problem.

### How it works

1. After opt-in, Compute Optimizer reads CloudWatch metrics through its service-linked role.
2. It checks that the resource type and size are supported and that enough data exists.
3. It gives each resource a finding and, where possible, a list of options with prices.

| Resource | Needs |
| --- | --- |
| EC2 instance or Auto Scaling group | Supported type, 30 hours of metrics in 14 days |
| Lambda function | At most 1,792 MB, at least 50 invocations in 14 days |

### Exam cues

- If the question says no recommendation for an EC2 instance, think an unsupported type or too little metric data, because both keep it out of the results.
- If the question says no recommendation for a large Lambda function, think the 1,792 MB limit, because functions above it are Inconclusive.
- If the question says reduce the cost of over-provisioned EBS volumes, think Compute Optimizer, because it analyzes IOPS and throughput.

### Remember

- EC2 findings: under-provisioned, over-provisioned, optimized.
- Lambda: 1,792 MB at most and 50 invocations at least.

> **Trap:** Unavailable does not mean that a Lambda function is sized well. It means that Compute Optimizer could not judge it.
