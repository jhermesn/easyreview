---
title: ECS task runtime details
level: associate
order: 110
facts:
  - id: ecs-diagnose-driver
    text: Custom EC2 AMIs must advertise awslogs through ECS_AVAILABLE_LOGGING_DRIVERS when starting the
      ECS agent.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_awslogs.html
  - id: ecs-diagnose-log-permissions
    text: Container log delivery requires logs:CreateLogStream and logs:PutLogEvents permissions.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_awslogs.html
  - id: ecs-diagnose-exec-endpoint
    text: ECS Exec using interface VPC endpoints requires the Systems Manager ssmmessages endpoint; a
      KMS interface endpoint is also required when using a KMS key for encryption.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-exec.html#ecs-exec-considerations
  - id: ecs-diagnose-exec-timeout
    text: ECS Exec has a fixed 20-minute idle timeout and does not support IPv6-only tasks.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-exec.html#ecs-exec-considerations
  - id: ecs-image-pull-behavior
    text: "On EC2 and external instances, the ECS agent pulls the task image from the registry and caches it. With ECS_IMAGE_PULL_BEHAVIOR set to default, a failed pull falls back to the cached image; with always, the task fails instead."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/pull-behavior.html#pull-behavior
cards:
  - id: ecs-049
    q: An ECS service uses a custom EC2 AMI and cannot place tasks using awslogs. What host
      configuration should be checked?
    a: Advertise awslogs in ECS_AVAILABLE_LOGGING_DRIVERS when starting the ECS agent. Also check log
      delivery permissions.
    facts:
      - ecs-diagnose-driver
      - ecs-diagnose-log-permissions
  - id: ecs-068
    q: A private ECS task uses VPC endpoints and cannot establish an ECS Exec session. Which endpoint
      is required, and what is the session idle timeout?
    a: Provide the ssmmessages interface endpoint. Add a KMS endpoint when using a KMS encryption key.
      ECS Exec has a fixed 20-minute idle timeout.
    facts:
      - ecs-diagnose-exec-endpoint
      - ecs-diagnose-exec-timeout
  - id: ecs-075
    q: "After a force new deployment that reuses the same image tag, some ECS tasks on EC2 container instances still run the previous image. What explains it?"
    a: "The default pull behavior: when the remote pull fails, the agent starts the task from the cached local image. Setting ECS_IMAGE_PULL_BEHAVIOR to always makes the task fail instead, and a new tag per release avoids the ambiguity."
    facts: [ecs-image-pull-behavior]
---
ECS task behavior depends on host logging setup, the connection path for ECS Exec, and how the agent handles image pulls. These details help explain failures that can look like task or application problems.

### How it works

1. On a custom EC2 AMI, advertise `awslogs` in `ECS_AVAILABLE_LOGGING_DRIVERS` when starting the ECS agent. Container log delivery also needs `logs:CreateLogStream` and `logs:PutLogEvents`.
2. For ECS Exec through interface VPC endpoints, provide the Systems Manager `ssmmessages` endpoint. Add a KMS endpoint when using a KMS key for encryption.
3. On EC2 and external instances, the ECS agent pulls and caches task images. With the default pull behavior, a failed pull falls back to the cached image; `always` makes the task fail instead.

### Exam cues

- If a custom EC2 AMI cannot place tasks using `awslogs`, think `ECS_AVAILABLE_LOGGING_DRIVERS`, because the agent must advertise that driver at startup.
- If ECS Exec cannot connect through interface VPC endpoints, think `ssmmessages`, because that endpoint is required; add a KMS endpoint when encryption uses a KMS key.
- If an EC2 task starts an older cached image after a failed pull, think the default pull behavior, because it can fall back to the cached image.

### Remember

- ECS Exec has a fixed 20-minute idle timeout and does not support IPv6-only tasks.
- Container log delivery requires `logs:CreateLogStream` and `logs:PutLogEvents`.
- With `ECS_IMAGE_PULL_BEHAVIOR` set to `always`, a failed image pull fails the task rather than using the cached image.

> **Trap:** Do not assume a failed image pull always stops a task. Under the default behavior, the ECS agent can use the cached image; `always` makes the task fail instead.
