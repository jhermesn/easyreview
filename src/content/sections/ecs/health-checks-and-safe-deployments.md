---
title: Container health checks and failed deployments
level: associate
order: 35
facts:
  - id: health-command
    text: "A container health check in the task definition is a command that runs inside the container. Exit code 0 means healthy; after the configured retries fail, the container is UNHEALTHY."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/healthcheck.html
  - id: replace-unhealthy
    text: "When an essential container of a service task fails its health check, the service replaces the task. ECS does not use a health check that exists only in the container image."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/healthcheck.html
  - id: restart-policy
    text: "A container restart policy restarts a container that exits, without replacing the task. It is off by default."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/container-restart-policy.html
  - id: grace-period
    text: "healthCheckGracePeriodSeconds on the service tells the scheduler to ignore failed load balancer and container health checks for a time after a task starts. The default is 0."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service_definition_parameters.html#sd-networkconfiguration
  - id: grace-slow-start
    text: "Without a long enough grace period, the scheduler can stop a slow task as unhealthy before it is ready."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service_definition_parameters.html#sd-networkconfiguration
  - id: breaker-count
    text: "The ECS deployment circuit breaker marks a deployment as failed after too many task failures and can roll back to the last completed deployment. The threshold can be a fixed number of failures (type COUNT)."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html
  - id: breaker-reset
    text: "By default, a healthy task sets the failure count of the circuit breaker back to 0. With resetOnHealthyTask set to false, all failures add up."
    source: https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_DeploymentCircuitBreaker.html#ECS-Type-DeploymentCircuitBreaker-resetOnHealthyTask
  - id: deployment-alarms
    text: "ECS can also fail a deployment when a chosen CloudWatch alarm goes to ALARM, and roll it back if that option is on."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-alarm-failure.html
  - id: native-blue-green
    text: "In the blue/green deployment of ECS, an optional test listener sends test traffic to the new green version before production traffic moves."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/alb-resources-for-blue-green.html#alb-listeners
  - id: bake-time
    text: "After production traffic moves to green, ECS keeps both versions running for the bake time, so a rollback stays easy until it ends."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-blue-green.html#blue-green-deployment-terms
cards:
  - id: ecs-160
    q: "A container in an ECS service still runs, but its process no longer answers. A container restart policy is on and nothing happens. What is missing?"
    a: "A container health check in the task definition.\nThe restart policy reacts only when the container exits. A failed health check marks the container UNHEALTHY, and the service replaces the task."
    trap: true
    facts: [restart-policy, health-command, replace-unhealthy]
  - id: ecs-161
    q: "New tasks of an ECS service need three minutes to load data, and the service keeps replacing them as unhealthy. What fixes it?"
    a: "Set `healthCheckGracePeriodSeconds` on the service above the start time.\nThe scheduler then ignores failed checks during that period. The default is 0."
    facts: [grace-period, grace-slow-start]
  - id: ecs-162
    q: "A developer sets a health check grace period on an ECS service that has no health check and expects ECS to detect hung containers. Does it work?"
    a: "No. The grace period only delays the effect of checks that exist.\nAdd a health check command to the container definition or a load balancer check."
    trap: true
    facts: [grace-period, health-command]
  - id: ecs-163
    q: "An image has a Docker `HEALTHCHECK`, but ECS shows the container health as UNKNOWN. Why?"
    a: "ECS uses only the health check in the task definition.\nAdd the command there. It must exist inside the image."
    trap: true
    facts: [replace-unhealthy, health-command]
  - id: ecs-164
    q: "An ECS deployment starts some healthy tasks between failures and never trips the circuit breaker. How can it fail after five task failures in total?"
    a: "Set `resetOnHealthyTask` to false and a threshold of type `COUNT` with value 5.\nBy default each healthy task sets the count back to 0."
    facts: [breaker-count, breaker-reset]
  - id: ecs-165
    q: "New ECS tasks pass every health check, but the error rate of the application rises during the deployment. What rolls it back by itself?"
    a: "Deployment alarms with rollback on.\nThe circuit breaker counts task failures, so it does not react to a metric. A CloudWatch alarm does."
    trap: true
    facts: [deployment-alarms, breaker-count]
  - id: ecs-166
    q: "An ECS service must be tested in its new version before users reach it, and must be easy to roll back for 20 minutes after the switch. What fits?"
    a: "Blue/green deployment with a test listener and a bake time of 20 minutes.\nA rolling deployment sends production traffic to new tasks as they become healthy."
    facts: [native-blue-green, bake-time]
---

Amazon ECS can replace failed tasks and stop bad deployments, but each setting reacts to a different signal. Match the setting to what went wrong.

### How it works

1. A container health check or a load balancer check decides whether a running task is healthy.
2. The service replaces unhealthy tasks once the grace period is over.
3. During a deployment, the circuit breaker counts task failures, and deployment alarms watch metrics.
4. If either one fails the deployment and rollback is on, ECS goes back to the last completed deployment.

| Signal | Setting |
| --- | --- |
| Container exits | Container restart policy |
| Process runs but does not answer | Container health check |
| Task starts slowly | Health check grace period |
| New tasks keep failing | Deployment circuit breaker |
| Metric gets worse in a deployment | Deployment alarms |

### Exam cues

- If the question says the container runs but hangs, think a container health check, because a restart policy waits for an exit.
- If the question says tasks are replaced before they finish starting, think the health check grace period, because the scheduler ignores failed checks during that time.
- If the question says stop a deployment on errors or latency, think deployment alarms, because the circuit breaker looks only at tasks.
- If the question says test the new version before users see it, think blue/green with a test listener.

### Remember

- `healthCheckGracePeriodSeconds` defaults to 0.
- Restart policies are off by default.
- `resetOnHealthyTask` defaults to true.

> **Trap:** The grace period does not create a health check. It only delays the effect of the checks you configured.
