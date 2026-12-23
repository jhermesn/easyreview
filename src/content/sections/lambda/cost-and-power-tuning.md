---
title: Lambda cost model, power tuning and break-even
level: professional
order: 980
facts:
  - id: cost-parts
    text: "On-demand Lambda bills requests and duration in GB-seconds, from code start until it returns or terminates; AWS examples in US East use $0.20 per million requests and $0.0000166667 per GB-second."
    source: https://aws.amazon.com/lambda/pricing/
  - id: use-vcpus
    text: "Code may need multithreading or parallel processing to use the extra vCPUs that more memory brings."
    source: https://aws.amazon.com/blogs/compute/understanding-how-aws-lambda-scales-when-subscribed-to-amazon-sqs-queues/
  - id: power-tuning
    text: "AWS Lambda Power Tuning is a tool that uses Step Functions to run a function at different memory settings and measure the performance."
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html
  - id: optimizer-limits
    text: "Compute Optimizer recommends memory only for functions configured with up to 1,792 MB and invoked at least 50 times in the last 14 days."
    source: https://docs.aws.amazon.com/compute-optimizer/latest/ug/requirements.html
  - id: arm64
    text: "arm64 functions can give significantly better price performance than x86_64, but code, dependencies, layers and extensions must be compatible."
    source: https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html
  - id: provisioned-price
    text: "Provisioned concurrency is charged for the amount configured for as long as it is enabled, plus requests and duration; AWS examples use a lower duration rate while it is enabled."
    source: https://aws.amazon.com/lambda/pricing/
  - id: snapstart-price
    text: "SnapStart charges for caching the snapshot and for each restore, except on supported Java managed runtimes."
    source: https://aws.amazon.com/lambda/pricing/
  - id: tiers
    text: "On-demand duration price tiers apply to monthly duration aggregated per architecture and Region, across the accounts of an organization with consolidated billing."
    source: https://aws.amazon.com/lambda/pricing/
  - id: managed-instance-price
    text: "Lambda Managed Instances, aimed at steady high-volume work, charge requests, EC2 instance prices and a management fee instead of per-request duration."
    source: https://aws.amazon.com/lambda/pricing/
  - id: savings-plan-scope
    text: "Compute Savings Plans discount Lambda duration and provisioned concurrency charges, not requests."
    source: https://aws.amazon.com/blogs/aws/savings-plan-update-save-up-to-17-on-your-lambda-workloads/
  - id: nat-processing
    text: "A NAT gateway charges for each hour it is available and for each gigabyte it processes."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html
  - id: fargate-price
    text: "Fargate bills the vCPU, memory and storage of a task for the time it runs, not per request."
    source: https://aws.amazon.com/fargate/pricing/
cards:
  - id: lambda-190
    q: "A team doubles the memory of a CPU-bound Lambda function and its duration halves. How does the duration charge change?"
    a: "It stays **about the same**, and the run is faster. Duration is billed in GB-seconds, so twice the memory for half the time cancels out."
    trap: true
    facts: [cost-parts]
  - id: lambda-191
    q: "A single-threaded Lambda function is raised from 2,048 MB to 8,192 MB and runs no faster. Why?"
    a: "The extra vCPUs are not used. The code needs multithreading or parallel work to benefit, so the higher setting mainly raises cost."
    facts: [use-vcpus, cost-parts]
  - id: lambda-192
    q: "A team needs memory advice for a Lambda function configured with 4,096 MB. Can Compute Optimizer provide it?"
    a: "**No.** It covers functions up to 1,792 MB. Measure with Lambda Power Tuning, which tries several memory settings."
    trap: true
    facts: [optimizer-limits, power-tuning]
  - id: lambda-193
    q: "Before moving a Lambda function to arm64 to cut cost, what should a team check?"
    a: "That the code, native dependencies, layers and extensions work on arm64, then compare performance."
    facts: [arm64]
  - id: lambda-194
    q: "A Lambda API handles 100 requests per second at 200 ms with 1 GB, all month (30 days), in US East. About what is the on-demand bill, ignoring the free tier?"
    a: "About **$916**.\n259.2 million requests: about $52.\n51.84 million GB-seconds: about $864."
    facts: [cost-parts]
  - id: lambda-195
    q: "A team buys a Compute Savings Plan for a Lambda workload made of millions of very short invocations. Which part of the bill stays undiscounted?"
    a: "The **request** charge. The plan discounts duration and provisioned concurrency."
    trap: true
    facts: [savings-plan-scope]
  - id: lambda-196
    q: "A Lambda function has steady, very high traffic and the team wants EC2 pricing without managing servers. What should they cost out?"
    a: "**Lambda Managed Instances**: request charges, EC2 instances (Savings Plans or Reserved Instances apply) and a management fee."
    facts: [managed-instance-price]
  - id: lambda-197
    q: "A Lambda function in a VPC sends large volumes of data to the internet and the bill is far above its duration cost. Which extra charge should be checked?"
    a: "The NAT gateway: it charges per hour and per gigabyte processed."
    facts: [nat-processing]
  - id: lambda-198
    q: "A workload is idle most of the day with short bursts. Why can Lambda on demand cost less than an always-running Fargate task?"
    a: "Lambda bills requests and run time only. Fargate bills the task's vCPU and memory while it runs, with or without requests."
    facts: [cost-parts, fargate-price]
---
Lambda cost comes from how many times the function runs and how much memory it holds for how long. Tuning means finding the memory setting that gives the best price or speed, then checking when another compute model is cheaper.

### How it works

1. Each invocation adds one request charge and memory times duration in GB-seconds.
2. More memory also gives more CPU, so a CPU-bound run can get shorter. Single-threaded code stops gaining once extra vCPUs sit idle.
3. Measure several memory settings and pick the cheapest or fastest.
4. Compare the monthly total with an always-on option.

Worked example, US East, first tier: 100 requests per second at 0.2 s and 1 GB is 259.2 million requests and 51.84 million GB-seconds in 30 days, about $52 plus $864. That is about 20 busy environments on average, so steady load like this deserves a Fargate, EC2 or Managed Instances estimate.

| Option | Pays for | Fits |
|---|---|---|
| On demand | Requests and GB-seconds used | Spiky or low traffic |
| Provisioned concurrency | Configured capacity plus usage | Latency needs at high, steady use |
| SnapStart | Snapshot cache and restores (not for Java) | Cold starts without reserved capacity |
| Managed Instances | Requests, EC2 and a fee | Steady high volume |

A function waiting on a slow API is billed for the wait. A NAT gateway can add to the total.

### Exam cues

- If the question says CPU-bound and cheaper, think test more memory, because shorter runs can offset the higher rate.
- If the question says recommendation above 1,792 MB, think Power Tuning, not Compute Optimizer.
- If the question says discount for steady Lambda use, think Compute Savings Plans, which skip request charges.
- If the question says intermittent load, think Lambda, because idle capacity costs nothing on demand.

### Remember

- GB-seconds = memory in GB times duration in seconds.
- Compute Optimizer: up to 1,792 MB and 50 invocations in 14 days.
- Tiers apply per architecture and Region.
- Savings Plans: duration and provisioned concurrency only.

> **Trap:** More memory does not always cost more. It also does not always help: single-threaded code cannot use additional vCPUs.
