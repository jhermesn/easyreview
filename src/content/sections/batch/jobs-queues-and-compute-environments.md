---
title: Jobs, queues and compute environments
level: associate
order: 20
facts:
  - id: job-definition
    text: "An AWS Batch job definition says how a job runs: container image, vCPUs and memory, command, environment variables, data volumes and the IAM role of the job. Many of these values can be overridden when the job runs."
    source: https://docs.aws.amazon.com/batch/latest/userguide/job_definitions.html
  - id: job-dependency
    text: "An AWS Batch job can depend on up to 20 other jobs: it runs only after they succeed, and it moves to FAILED if any of them fails."
    source: https://docs.aws.amazon.com/batch/latest/userguide/job_dependencies.html
  - id: queue-priority
    text: "When several AWS Batch job queues share a compute environment, the scheduler evaluates the queue with the higher priority number first. This does not guarantee that every job in that queue starts before jobs in the others."
    source: https://docs.aws.amazon.com/batch/latest/APIReference/API_JobQueueDetail.html
  - id: queue-capacity
    text: "Separate AWS Batch queues can use different capacity, for example On-Demand Instances for high-priority jobs and Spot Instances for low-priority jobs."
    source: https://docs.aws.amazon.com/batch/latest/userguide/job_queues.html
  - id: queue-no-mix
    text: "One AWS Batch job queue cannot mix EC2 and Fargate compute environments."
    source: https://docs.aws.amazon.com/batch/latest/APIReference/API_JobQueueDetail.html
  - id: managed-environment
    text: "In a managed compute environment, AWS Batch manages the capacity and instance types; it can use On-Demand or Spot Instances, Fargate or Fargate Spot, or ECS Managed Instances."
    source: https://docs.aws.amazon.com/batch/latest/userguide/managed_compute_environments.html
  - id: unmanaged-environment
    text: "In an unmanaged compute environment you run your own Amazon ECS container instances or Amazon EKS nodes and AWS Batch only schedules the jobs. Fargate is not supported there."
    source: https://docs.aws.amazon.com/batch/latest/userguide/unmanaged_compute_environments.html
  - id: subnet-access
    text: "EC2 instances in a managed AWS Batch compute environment must reach the Amazon ECS service endpoint, so instances without a public IP address need a NAT gateway."
    source: https://docs.aws.amazon.com/batch/latest/userguide/managed_compute_environments.html
  - id: subnet-endpoints
    text: "Interface VPC endpoints for Amazon ECS give a private path to the ECS service without an internet gateway or a NAT device."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/vpc-endpoints.html
  - id: ec2-over-fargate
    text: "AWS recommends Fargate for most AWS Batch jobs, and EC2 when a job needs a GPU, a custom AMI, more than 32 vCPUs or more than 244 GiB of memory."
    source: https://docs.aws.amazon.com/batch/latest/userguide/when-to-use-fargate.html
  - id: step-functions-sync
    text: "A Step Functions task with the resource batch:submitJob.sync starts an AWS Batch job and holds the workflow until that job ends."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-batch.html
  - id: job-events
    text: "AWS Batch sends job state changes to Amazon EventBridge at least once, so a rule can start a Lambda function or notify an SNS topic without polling Batch."
    source: https://docs.aws.amazon.com/batch/latest/userguide/cloudwatch_event_stream.html
  - id: triggers
    text: "EventBridge Scheduler submits AWS Batch jobs on a cron or rate schedule, and an EventBridge rule submits a job when an event matches, such as an upload to S3."
    source: https://docs.aws.amazon.com/batch/latest/userguide/batch-cwe-target.html
cards:
  - id: batch-007
    q: "Urgent and low-priority AWS Batch jobs share one compute environment. How can the urgent jobs be considered first?"
    a: "Use two job queues and give the urgent one the higher priority number.\nThe scheduler evaluates that queue first, although this does not guarantee the exact order of every job."
    facts: [queue-priority]
  - id: batch-008
    q: "An AWS Batch job must run only if two earlier jobs succeed. Does this need a separate workflow service?"
    a: "No. Name the two job IDs as dependencies when you submit the job.\nBatch runs it after both succeed, and marks it FAILED if either one fails."
    trap: true
    facts: [job-dependency]
  - id: batch-009
    q: "Jobs in AWS Batch must run on ECS container instances that the operations team builds and controls. Which compute environment type fits?"
    a: "An unmanaged compute environment. The team launches and maintains the instances, and Batch only schedules the jobs.\nIn a managed environment, Batch controls the capacity."
    facts: [unmanaged-environment, managed-environment]
  - id: batch-010
    q: "A managed AWS Batch compute environment launches EC2 instances in private subnets, and the jobs never start. Which network path should be checked?"
    a: "The path from the instances to the Amazon ECS service endpoint.\nInstances without a public IP address need a NAT gateway or interface VPC endpoints for ECS."
    trap: true
    facts: [subnet-access, subnet-endpoints]
  - id: batch-011
    q: "A Step Functions workflow must submit an AWS Batch job and continue only when the job ends. What is the simplest design?"
    a: "Use the `batch:submitJob.sync` integration. The task state waits for the job to complete, so the workflow needs no polling loop."
    facts: [step-functions-sync]
  - id: batch-012
    q: "A team wants an alert whenever an AWS Batch job fails, without polling the service. What should it use?"
    a: "An EventBridge rule on Batch job state changes, with an SNS topic or a Lambda function as the target.\nDelivery is at least once, so the target can receive duplicates."
    facts: [job-events]
  - id: batch-013
    q: "Which AWS Batch jobs should run on EC2 capacity instead of Fargate?"
    a: "Jobs that need a GPU, a custom AMI, more than 32 vCPUs or more than 244 GiB of memory.\nAWS recommends Fargate for most other jobs."
    facts: [ec2-over-fargate]
  - id: batch-014
    q: "Where do you set the container image, the vCPUs, the memory and the IAM role of an AWS Batch job?"
    a: "In the job definition. Many of its values can be overridden for a single run, so similar jobs can share one definition."
    facts: [job-definition]
  - id: batch-015
    q: "An AWS Batch job must run every night, and another must run when a file arrives in Amazon S3. What starts each one?"
    a: "EventBridge Scheduler for the nightly job, and an EventBridge rule that matches the upload event for the other."
    facts: [triggers]
---
An AWS Batch workload has three parts: a job definition that says what to run, a job queue that holds the work, and a compute environment that supplies the capacity. Most design choices are about which part to change.

### How it works

1. A job definition sets the container image, vCPUs, memory, volumes and IAM role. A submission can override many of these values.
2. You submit a job to a queue. It can list other jobs that must succeed first.
3. The scheduler looks at the queues that share a compute environment, the highest priority number first.
4. The compute environment runs the container. Batch supplies the capacity in a managed environment; you supply it in an unmanaged one.
5. Batch reports every state change to Amazon EventBridge.

| Need | Choice |
|---|---|
| Least operations | Managed environment on Fargate |
| GPU, custom AMI or very large jobs | Managed environment on EC2 |
| Instances or nodes that your team controls | Unmanaged environment on ECS or EKS |
| Cheap capacity for work that can wait | A separate queue on Spot capacity |

### Exam cues

- If the question says urgent jobs wait behind routine ones, think a second queue with a higher priority, because the scheduler evaluates it first.
- If the question says one job must follow others, think job dependencies, because Batch holds the job until they succeed.
- If the question says the workflow also calls other services and must wait for the job, think Step Functions with `batch:submitJob.sync`, because the task holds the workflow until the job ends.
- If the question says react to a finished or failed job, think an EventBridge rule, because it removes polling.
- If the question says the instances sit in private subnets and jobs do not start, think NAT or VPC endpoints, because the instances must reach the ECS service.
- If the question says start a Batch job on a schedule or an event, think EventBridge, because Batch jobs can be its targets.

### Remember

- A job can depend on up to 20 jobs.
- A higher priority number means a higher priority.
- One queue cannot mix EC2 and Fargate compute environments.
- Fargate works only in managed compute environments.

> **Trap:** An unmanaged environment does not reduce operations. It gives you control of the instances, and also the work of running them.
