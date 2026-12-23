---
title: Container Insights with enhanced observability and FireLens
level: professional
order: 260
facts:
  - id: ecs-levels
    text: ECS Container Insights with enhanced observability adds task and container level metrics, including restart counts, and service counts such as desired, pending and running tasks.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Container-Insights-enhanced-observability-metrics-ECS.html
  - id: ecs-account
    text: The containerInsights account setting with value enhanced makes new ECS clusters use enhanced observability.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/deploy-container-insights-ECS-cluster.html
  - id: pricing
    text: "December 2026 pricing: enhanced observability is charged per observation on EKS and per metric per month on ECS, while OTel Container Insights for EKS is charged per GB ingested; container logs are billed separately."
    source: https://aws.amazon.com/cloudwatch/pricing/
  - id: eks-metrics
    text: Enhanced Container Insights (Classic) EKS metrics include failed node count, node Ready status, pending and failed pods, container restarts and OOM-killed containers.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Container-Insights-metrics-enhanced-EKS.html
  - id: firelens-routes
    text: FireLens routes ECS container logs through Fluent Bit or Fluentd to AWS services or AWS Partner destinations, and adds cluster, task and task definition metadata by default.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_firelens.html
  - id: firelens-setup
    text: A FireLens task has a log router container, recommended to be essential, application containers using the awsfirelens log driver, and a task role allowed to write to the destinations; the execution role covers cases such as a custom configuration file in S3.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/firelens-taskdef.html
  - id: awslogs
    text: The awslogs log driver sends container log output to CloudWatch Logs.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_awslogs.html
  - id: firelens-custom
    text: An extra FireLens configuration file can add Fluent Bit filters and outputs.
    source: https://aws.amazon.com/blogs/containers/under-the-hood-firelens-for-amazon-ecs-tasks/
  - id: nonblocking
    text: In non-blocking mode container logs wait in an in-memory buffer sized by max-buffer-size; the application keeps running, and logs are lost when the buffer is full.
    source: https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_LogConfiguration.html
  - id: default-mode
    text: Since June 25, 2025 ECS uses non-blocking as the default log driver mode instead of blocking.
    source: https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_LogConfiguration.html
  - id: fs-buffer
    text: Fluent Bit buffers in memory by default and can lose new records at its limit; AWS recommends filesystem buffering for high throughput.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/firelens-docker-buffer-limit.html
  - id: fargate-router
    text: EKS on Fargate runs a built-in Fluent Bit log router that is configured with a ConfigMap named aws-logging in the aws-observability namespace, without a sidecar.
    source: https://docs.aws.amazon.com/eks/latest/userguide/fargate-logging.html
  - id: eks-addon-agents
    text: "The CloudWatch Observability EKS add-on installs the CloudWatch agent and the Fluent Bit agent, and turns on Container Insights and Application Signals by default."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/install-CloudWatch-Observability-EKS-addon.html
cards:
  - id: cloudwatch-220
    q: An ECS organization wants every new cluster to publish task and container metrics in CloudWatch without setting each cluster. What should change?
    a: |-
      Set the `containerInsights` account setting to `enhanced`.
      New clusters then use enhanced observability. Apply it to the account, not only your own user.
    facts: [ecs-account, ecs-levels]
  - id: cloudwatch-221
    q: An ECS service should alarm when fewer tasks run than requested. Which Container Insights values are compared?
    a: |-
      `RunningTaskCount` and `DesiredTaskCount`.
      Enhanced observability publishes both per service, along with pending tasks.
    facts: [ecs-levels]
  - id: cloudwatch-222
    q: Which CloudWatch Container Insights signals show that an EKS cluster cannot place pods or that containers run out of memory?
    a: |-
      Pending pods for placement, and OOM-killed containers for memory.
      Node Ready status and restart counts help locate the cause.
    facts: [eks-metrics]
  - id: cloudwatch-223
    q: An ECS application must send its container logs to Firehose and a partner tool, dropping noisy lines first. Is the awslogs driver enough?
    a: |-
      No. Use FireLens with a Fluent Bit router and a custom configuration.
      `awslogs` sends to CloudWatch Logs; FireLens routes to several destinations with filters.
    facts: [awslogs, firelens-routes, firelens-custom]
  - id: cloudwatch-224
    q: An ECS task with a FireLens sidecar cannot write logs to its Firehose stream. Which IAM role needs the Firehose permission?
    a: |-
      The task role.
      The log router uses it at run time. The execution role serves other needs, such as fetching a configuration file from S3.
    trap: true
    facts: [firelens-setup]
  - id: cloudwatch-225
    q: An ECS payment service must stay responsive when CloudWatch Logs is slow, even if a few log lines are lost. Which log driver mode fits?
    a: |-
      Non-blocking, with a large enough `max-buffer-size`.
      The application keeps running; logs are dropped only when the buffer fills.
    facts: [nonblocking]
  - id: cloudwatch-226
    q: An ECS task definition sets no log delivery mode. Will the application block when log delivery stalls, under the current default?
    a: |-
      No. The default has been non-blocking since June 2025, unless the account setting says otherwise.
      Choose `blocking` explicitly when losing logs is worse than stalling.
    trap: true
    facts: [default-mode, nonblocking]
  - id: cloudwatch-227
    q: A FireLens Fluent Bit router handles bursts and loses records when its memory limit is reached. What reduces the loss?
    a: |-
      Filesystem buffering in a custom Fluent Bit configuration.
      Memory buffering, the default, pauses input at the limit. Filesystem buffering has more room and survives restarts.
    facts: [fs-buffer]
  - id: cloudwatch-228
    q: Pods on EKS Fargate must ship logs. Should the team add a Fluent Bit sidecar or a DaemonSet?
    a: |-
      Neither. Configure the built-in log router with the `aws-logging` ConfigMap in the `aws-observability` namespace.
    trap: true
    facts: [fargate-router]
  - id: cloudwatch-249
    q: "An Amazon EKS team wants CloudWatch metrics and container logs with the fewest installation steps. What should it install?"
    a: "The **CloudWatch Observability EKS add-on**. It installs the CloudWatch agent and Fluent Bit together, and Container Insights is on by default."
    facts: [eks-addon-agents]
---
Containers need two things observed: how much the cluster, services and tasks consume, and what the processes write. Container Insights covers the first; a log driver or log router covers the second.

### How it works

1. Turn on enhanced observability: an account or cluster setting on ECS, the CloudWatch Observability add-on on EKS. The Container Insights section covers the two EKS variants.
2. Alarm on cluster, service and pod or task symptoms.
3. Choose the log path: `awslogs` for CloudWatch Logs only, FireLens to filter or send elsewhere.
4. Decide what happens when the destination is slow: block the application or buffer and risk loss.

| Alarm level | Watch |
|---|---|
| Cluster | failed or not ready nodes, pending pods |
| Service | running below desired, CPU and memory against reservation |
| Pod or task | restarts, OOM kills |

Put a composite alarm or an Application Signals SLO on top, and keep the detail in dashboards.

| Compute | Log router |
|---|---|
| ECS | FireLens container in the task |
| EKS on EC2 | Fluent Bit DaemonSet |
| EKS on Fargate | built-in Fluent Bit router |

### Exam cues

- If the question says route ECS logs to several destinations or filter them, think FireLens, because its Fluent Bit or Fluentd router can filter and send to many outputs.
- If the question says only CloudWatch Logs, think `awslogs`, because nothing else has to run.
- If the question says the app stalls when logging is slow, think non-blocking mode, because logs wait in a memory buffer while the application runs.

### Remember

- ECS default log mode: non-blocking since June 25, 2025.
- Mark the FireLens router essential on purpose: AWS recommends essential.
- Enhanced observability is priced per metric on ECS and per observation on EKS.
- The CloudWatch Observability EKS add-on installs the CloudWatch agent and Fluent Bit.

> **Trap:** EKS on Fargate needs no logging sidecar; a ConfigMap configures the built-in router.
