---
title: Sizing containers for data and batch jobs
level: associate
order: 160
facts:
  - id: size-fargate-combos
    text: Fargate Linux tasks use fixed CPU and memory combinations, up to 32 vCPU with 244 GB.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/fargate-tasks-services.html
  - id: size-hard-soft
    text: "In a task definition, container memory is a hard limit that stops the container when exceeded, and memoryReservation is a soft limit it can burst above; memoryReservation isn't supported for Windows containers."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html
  - id: size-exit-137
    text: Exit code 137 means the container received a SIGKILL signal.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/docker-diags.html
  - id: size-ephemeral
    text: Fargate Linux tasks on platform 1.4.0 or later get 20 GiB of ephemeral storage and can be configured up to 200 GiB.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/fargate-task-storage.html
  - id: size-ebs
    text: At most one Amazon EBS volume can be attached to each ECS task.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ebs-volumes.html
  - id: size-optimizer
    text: Compute Optimizer recommends CPU and memory sizes for ECS services on Fargate.
    source: https://docs.aws.amazon.com/compute-optimizer/latest/ug/view-ecs-recommendations.html
  - id: size-gpu
    text: Fargate does not support GPUs.
    source: https://aws.amazon.com/fargate/faqs/
  - id: size-graviton
    text: AWS states that Graviton on Fargate costs 20 percent less than x86 with up to 40 percent better price performance.
    source: https://aws.amazon.com/fargate/pricing/
  - id: size-spot
    text: Fargate Spot runs interruption-tolerant ECS tasks on spare capacity at a discount.
    source: https://aws.amazon.com/fargate/faqs/
  - id: size-array
    text: An AWS Batch array job runs many child jobs, each with its own index.
    source: https://docs.aws.amazon.com/batch/latest/userguide/array_jobs.html
  - id: size-k8s
    text: On Kubernetes, requests drive pod scheduling, a container over its CPU limit is throttled and one over its memory limit is OOM killed.
    source: https://docs.aws.amazon.com/eks/latest/best-practices/pod-security.html
cards:
  - id: ecs-154
    q: An ECS container running a data join stops with exit code 137. What should be checked first?
    a: |-
      Whether it hit its memory limit, using the stopped reason and memory metrics.
      The code itself only says the container was killed with SIGKILL.
    facts: [size-exit-137, size-hard-soft]
  - id: ecs-155
    q: In an ECS task definition, a container should be guaranteed some memory but may use more when available. Which setting gives the floor?
    a: |-
      `memoryReservation`, the soft limit.
      `memory` is the hard ceiling.
    facts: [size-hard-soft]
  - id: ecs-149
    q: An ECS task on Fargate needs about 150 GiB of temporary disk for a sort. Is Fargate ruled out?
    a: |-
      No. Configure ephemeral storage, which goes up to 200 GiB.
      The default is only 20 GiB.
    trap: true
    facts: [size-ephemeral]
  - id: ecs-150
    q: An ECS service on Fargate is oversized and the team wants a data-based size suggestion. Which service gives it?
    a: AWS Compute Optimizer, which recommends CPU and memory sizes for ECS services on Fargate.
    facts: [size-optimizer]
  - id: ecs-151
    q: A containerized model needs a GPU for its batch scoring. Can the task run on Fargate?
    a: |-
      No. Fargate does not support GPUs.
      Use EC2-backed or managed instance capacity with GPUs.
    facts: [size-gpu]
  - id: ecs-152
    q: The same containerized processing step must run over a thousand input partitions with AWS Batch. What fits?
    a: |-
      An array job.
      Each child job gets its own index to pick its partition.
    facts: [size-array]
  - id: ecs-153
    q: A pod on Amazon EKS slows down under load but is not restarted. Its CPU usage is flat at the limit. What is happening?
    a: |-
      CPU throttling at the limit.
      Exceeding a CPU limit throttles; exceeding a memory limit kills.
    facts: [size-k8s]
---
A job that transforms data fails in two common ways: it runs out of memory, or it pays for capacity it does not use. Size from measurement, then choose where it runs.

### How it works

1. Estimate from a test run with realistic input, then watch CPU and memory metrics.
2. On Fargate, pick a supported CPU and memory combination. On EC2, the host size bounds the task.
3. Set container memory limits and reservations; a kill at the limit needs more memory or less data per task.
4. Set temporary storage for spill files, and use a volume or file system for data that must outlive the task.
5. Split large work into partitions and make each one restartable.

| Need | Fits | Watch for |
|---|---|---|
| Standard sizes, no hosts | Fargate | Fixed pairs, no GPU |
| GPU or special hardware | EC2 or managed instances | Capacity planning or management fee |
| Many independent partitions | AWS Batch array job | Each child must be restartable |
| Data larger than one machine comfortably holds | A distributed engine | More than a bigger task |

### Exam cues

- If the question says exit code 137, think memory limit first and confirm it, because the code only shows a forced kill.
- If the question says lower cost for restartable jobs, think Fargate Spot, because it suits interruption-tolerant tasks.
- If the question says same image, cheaper processor, think Graviton with an Arm build, because AWS prices it lower.

### Remember

- Fargate tops out at 32 vCPU and 244 GB.
- Ephemeral storage: 20 GiB default, up to 200 GiB.
- Kubernetes: CPU over limit is throttled, memory over limit is killed.

> **Trap:** Raising CPU does not fix a memory kill. Fix the memory limit or the data per task.
