---
title: Queue metrics and target selection
level: associate
order: 100
facts:
  - id: classic-spillover
    text: Classic Load Balancer SpilloverCount counts requests rejected when its surge queue is full.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-cloudwatch-metrics.html#loadbalancing-metrics-clb
  - id: classic-queue
    text: Classic Load Balancer SurgeQueueLength counts HTTP requests or TCP connections waiting for a healthy instance.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-cloudwatch-metrics.html#loadbalancing-metrics-clb
  - id: classic-backend-errors
    text: Classic Load Balancer BackendConnectionErrors counts failed connections to registered instances, including health check connection errors.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-cloudwatch-metrics.html#loadbalancing-metrics-clb
  - id: active-connections
    text: ALB ActiveConnectionCount counts concurrent TCP connections on both the client and target sides.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-cloudwatch-metrics.html#load-balancer-metric-table
  - id: least-outstanding
    text: The ALB least outstanding requests algorithm selects a target with the fewest requests in progress.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html#modify-routing-algorithm
  - id: check-timeout
    text: ALB HealthCheckTimeoutSeconds sets how long a target can go without responding before the health check fails.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html#health-check-settings
  - id: target-health-counts
    text: ALB HealthyHostCount and UnHealthyHostCount count healthy and unhealthy targets for a load balancer and target group.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-cloudwatch-metrics.html#target-metric-table
  - id: deregistration-counts
    text: Deregistering an ALB target lowers HealthyHostCount without raising UnHealthyHostCount.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-cloudwatch-metrics.html#target-metric-table
  - id: classic-draining
    text: "Classic Load Balancer connection draining lets in-flight requests finish on a deregistering instance for 1 to 3,600 seconds, 300 by default, and then closes the connections. This time limit does not apply to unhealthy instances."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-conn-drain.html
cards:
  - id: elastic-load-balancing-101
    q: Which Classic Load Balancer metrics distinguish a full surge queue from failed connections to instances?
    a: SpilloverCount counts rejected requests when the queue is full. SurgeQueueLength counts waiting requests or connections. BackendConnectionErrors counts failed instance connections, including health check errors.
    facts: [classic-spillover, classic-queue, classic-backend-errors]
  - id: elastic-load-balancing-102
    q: Does ALB ActiveConnectionCount measure the number of distinct users?
    a: No. It counts concurrent TCP connections on both sides of the load balancer.
    facts: [active-connections]
    trap: true
  - id: elastic-load-balancing-110
    q: Which ALB routing algorithm chooses the target with the fewest requests in progress?
    a: Least outstanding requests.
    facts: [least-outstanding]
  - id: elastic-load-balancing-108
    q: What does an Application Load Balancer health check timeout control?
    a: How long a target can go without a response before that check fails.
    facts: [check-timeout]
  - id: elastic-load-balancing-109
    q: Does a drop in ALB HealthyHostCount prove that registered targets became unhealthy?
    a: No. Deregistration can lower HealthyHostCount without raising UnHealthyHostCount. Check both metrics and the registered targets.
    facts: [target-health-counts, deregistration-counts]
    trap: true
  - id: elastic-load-balancing-151
    q: "Instances behind a Classic Load Balancer are removed while they still serve long requests. Which setting lets the requests finish, and what is it called on an Application Load Balancer?"
    a: "Connection draining, with a timeout up to 3,600 seconds.\nOn an Application Load Balancer target group the same job is done by the deregistration delay."
    facts: [classic-draining]
---
Load balancer metrics distinguish waiting work, rejected requests, failed connections, and target health. ALB routing and health check settings control target selection and response deadlines.

### How it works

1. For Classic Load Balancer, use `SurgeQueueLength` to count HTTP requests or TCP connections waiting for a healthy instance. `SpilloverCount` counts requests rejected when the surge queue is full, while `BackendConnectionErrors` counts failed connections to registered instances, including health check connection errors.
2. For ALB, the least outstanding requests algorithm selects the target with the fewest requests in progress. `HealthCheckTimeoutSeconds` sets how long a target can go without responding before a health check fails.
3. Use `HealthyHostCount` and `UnHealthyHostCount` to track target health for an ALB and target group. Deregistering a target lowers the healthy count without raising the unhealthy count.
4. Use `ActiveConnectionCount` for concurrent TCP connections on both the client and target sides of an ALB.

### Exam cues

- If the question says requests are rejected when a Classic Load Balancer queue is full, think `SpilloverCount`, because it counts those rejections.
- If the question says distinguish waiting work from failed instance connections, think `SurgeQueueLength` and `BackendConnectionErrors`, because they measure the queue and connection failures respectively.
- If the question says choose the ALB target with the fewest requests in progress, think least outstanding requests, because it selects by outstanding work.
- If the question says an ALB target does not respond to a health check in time, think `HealthCheckTimeoutSeconds`, because it sets the response deadline.
- If the question says the ALB healthy target count fell, think deregistration as well as target health, because deregistration can lower that count without raising the unhealthy count.

### Remember

- Classic Load Balancer connection draining: 1 to 3,600 seconds, 300 by default.
- Classic Load Balancer `BackendConnectionErrors` includes health check connection errors.
- ALB `ActiveConnectionCount` includes concurrent TCP connections on both sides of the load balancer.
- ALB target deregistration lowers `HealthyHostCount` without raising `UnHealthyHostCount`.

> **Trap:** ALB `ActiveConnectionCount` is not a count of distinct users. It counts concurrent TCP connections on both sides of the load balancer.
