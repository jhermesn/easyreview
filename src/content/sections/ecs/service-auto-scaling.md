---
title: Service auto scaling
level: associate
order: 60
facts:
  - id: ecs-scale-desired
    text: ECS Service Auto Scaling uses Application Auto Scaling to change the desired number of service
      tasks.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-auto-scaling.html
  - id: ecs-scale-cpu-memory
    text: ECS publishes service average CPU and memory metrics for scaling.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-auto-scaling.html
  - id: ecs-scale-minute
    text: ECS sends its scaling metrics to CloudWatch at one-minute intervals.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-auto-scaling.html
  - id: ecs-scale-target
    text: Target tracking chooses a metric target and manages the alarms and task-count adjustments
      automatically.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-autoscaling-targettracking.html
  - id: ecs-scale-step
    text: Step scaling changes task count using configured adjustments based on the size of an alarm
      breach.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-auto-scaling.html
  - id: ecs-scale-scheduled
    text: Scheduled scaling changes service capacity based on a date and time.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-auto-scaling.html
  - id: ecs-scale-predictive
    text: Predictive scaling uses historical load to identify daily or weekly traffic patterns.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-auto-scaling.html
  - id: ecs-scale-queue
    text: SQS worker services can scale using a custom backlog-per-task metric.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-auto-scaling.html
  - id: ecs-scale-zero
    text: A minimum capacity of 0 permits scale to zero; target tracking waits for a demand data point
      before scaling out from zero.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-auto-scaling.html#auto-scaling-concepts
  - id: ecs-scale-cooldown
    text: A cooldown is a wait for a scaling activity to take effect; scale-out can interrupt a scale-in
      cooldown.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-auto-scaling.html
  - id: ecs-scale-missing
    text: Target tracking takes no scaling action when the metric has insufficient data.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-autoscaling-targettracking.html
  - id: ecs-scale-multiple
    text: With multiple target tracking policies, any policy can request scale-out; scale-in requires
      every policy with scale-in enabled to agree.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-autoscaling-targettracking.html
  - id: ecs-scale-alb
    text: ALBRequestCountPerTarget target tracking is unsupported for the blue/green deployment type.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-autoscaling-targettracking.html
  - id: ecs-scale-instances
    text: EC2 cluster auto scaling uses a managed Auto Scaling group capacity provider to change
      instance capacity.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-auto-scaling.html
  - id: alb-requests-metric
    text: "ALBRequestCountPerTarget is a predefined target tracking metric for ECS services behind an Application Load Balancer. It needs a resource label that names the load balancer target group."
    source: https://docs.aws.amazon.com/autoscaling/application/APIReference/API_PredefinedMetricSpecification.html#API_PredefinedMetricSpecification_Contents
  - id: backlog-target
    text: "The target for backlog per task is the delay the application can accept divided by the average time a task takes for one message. With 10 seconds and 0.1 seconds, the target is 100 messages."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-autoscaling-queue.html#service-autoscaling-queue-metric
  - id: backlog-metric-math
    text: "A target tracking policy can compute backlog per task with metric math, dividing ApproximateNumberOfMessagesVisible by RunningTaskCount. The task count metric needs Container Insights."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-autoscaling-queue.html#service-autoscaling-queue-architecture
  - id: metric-inverse
    text: "A target tracking metric must fall when capacity grows: twice the tasks should halve the value."
    source: https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-target-tracking.html
  - id: queue-depth-alone
    text: "The number of messages in an SQS queue does not change in proportion to the ECS tasks that process it, so queue depth alone is a poor metric for target tracking."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-autoscaling-queue.html#service-autoscaling-queue-metric
  - id: waiting-low-cpu
    text: "An application that mostly waits for downstream services, such as a database or another API, tends to use little CPU even when it is busy."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/capacity-autoscaling-best-practice.html#capacity-autoscaling-app-common-waiting
cards:
  - id: ecs-012
    q: How can an ECS service scale its task count automatically?
    a: Use Application Auto Scaling with target tracking, step, scheduled, predictive, or SQS
      backlog-per-task scaling. A minimum capacity of 0 permits scale to zero.
    facts:
      - ecs-scale-desired
      - ecs-scale-target
      - ecs-scale-step
      - ecs-scale-scheduled
      - ecs-scale-predictive
      - ecs-scale-queue
      - ecs-scale-zero
  - id: ecs-041
    q: An ECS worker service processes SQS messages with variable backlog. What scaling metric fits?
    a: Use a custom backlog-per-task metric so capacity responds to queued work per worker.
    facts:
      - ecs-scale-queue
  - id: ecs-042
    q: An ECS service has CPU and memory target tracking policies. CPU requires scale-out but memory
      does not. What happens?
    a: The service can scale out when either policy requests it. Scale-in requires agreement from all
      target tracking policies with scale-in enabled.
    facts:
      - ecs-scale-multiple
  - id: ecs-043
    q: An ECS target tracking metric has insufficient data. Will ECS interpret that as low load and
      remove tasks?
    a: No. Target tracking takes no scaling action for insufficient metric data.
    trap: true
    facts:
      - ecs-scale-missing
  - id: ecs-156
    q: "An ECS service behind an Application Load Balancer should keep about 500 requests per minute for each task. Which scaling metric fits?"
    a: "Target tracking on `ALBRequestCountPerTarget` with a target of 500.\nCPU or memory may stay flat while requests grow, so they do not keep a request rate per task."
    facts: [alb-requests-metric, ecs-scale-target]
  - id: ecs-157
    q: "ECS workers take 2 seconds per SQS message, and a message may wait at most 60 seconds. What is the target for backlog per task?"
    a: "30 messages: the acceptable delay divided by the processing time.\nThe metric is visible messages divided by running tasks, which metric math can compute in the policy."
    facts: [backlog-target, backlog-metric-math]
  - id: ecs-158
    q: "An ECS worker service uses target tracking on the total number of visible SQS messages and scales badly. Why?"
    a: "The total does not fall in proportion when tasks are added, so it does not describe the load of one task.\nTrack backlog per task."
    trap: true
    facts: [metric-inverse, queue-depth-alone, backlog-target]
---

ECS Service Auto Scaling adjusts how many tasks a service should run as demand changes. Application Auto Scaling manages this task count; EC2 instance capacity is managed separately through capacity providers.

### How it works

1. Set service minimum and maximum capacity, the allowed task-count bounds, and choose a scaling policy.
2. For target tracking, select a metric and target. Application Auto Scaling manages alarms and changes capacity to approach that target. ECS publishes CPU and memory metrics every minute.
3. For queue workers, measure backlog per task, the queued work divided across workers. Use a custom SQS metric to scale with that work.
4. Allow a cooldown, a wait for a prior change to take effect. Scale-out can interrupt a scale-in cooldown when demand rises.

| Policy | Trigger |
| --- | --- |
| Target tracking | Keep a metric near a target |
| Step scaling | Apply an adjustment based on an alarm breach |
| Scheduled | Change capacity at a specified date and time |
| Predictive | Anticipate recurring patterns from historical load |
5. For requests from an Application Load Balancer, track `ALBRequestCountPerTarget`.

### Exam cues

- If the question says an ECS service should maintain average CPU near a target, think target tracking, because it manages the alarms and adjustments.
- If the question says SQS worker demand depends on queued work, think backlog per task, because it relates outstanding work to workers.
- If the question says one of several target tracking policies requests scale-out, think scale-out can proceed, because any policy can request it.
- If the question says keep a number of requests per task, think `ALBRequestCountPerTarget`, because it measures requests and not resource use.
- If the question says workers show low CPU while a queue grows, think backlog per task, because tasks that wait for another system do not use much CPU.

### Remember

- Minimum capacity 0 permits scale to zero; scaling out from zero needs a demand data point.
- Target tracking does nothing with insufficient metric data.
- With multiple target tracking policies, any may request scale-out; all enabled scale-in policies must agree to scale in.
- `ALBRequestCountPerTarget` target tracking is unsupported for blue/green deployments.
- Backlog target = acceptable delay divided by processing time per message.
- Low CPU does not mean idle when tasks wait for other services.

> **Trap:** Increasing desired task count does not itself add EC2 hosts. A managed capacity provider scales the instances.
