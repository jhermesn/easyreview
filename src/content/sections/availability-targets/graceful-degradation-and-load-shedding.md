---
title: Bulkheads, load shedding, timeouts and retry budgets
level: professional
order: 60
facts:
  - id: soft-deps
    text: Graceful degradation turns hard dependencies into soft ones, so components keep their core function by serving stale data, alternate data or none.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp01.html
  - id: levers
    text: Emergency levers are known, tested ways to disable, throttle or change the behavior of components, to protect business-critical functions under unexpected demand.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp07.html
  - id: throttle
    text: "API Gateway applies token bucket throttling and returns 429 when a limit is exceeded, and AWS WAF rate-based rules can limit the requests from each IP address."
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp02.html
  - id: stale-work
    text: In a queue backlog, drop messages that no longer matter to the client, or move older or excess traffic to a spillover queue so new work goes first.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp04.html
  - id: mixed-queue
    text: Combining too many types of work request in one queue can make backlogs worse.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp04.html
  - id: max-concurrency
    text: Maximum concurrency on an SQS event source mapping limits how many function instances that queue can invoke, so one queue cannot take all of a function's concurrency.
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-scaling.html#events-sqs-max-concurrency
  - id: timeouts
    text: Set both a connection timeout and a request timeout on calls across processes and do not rely on defaults. Too high wastes resources, and too low causes extra retries.
    source: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_mitigate_interaction_failure_client_timeouts.html
  - id: retries
    text: Retry idempotent calls with exponential backoff, jitter and a maximum count, at only one level of the stack, or compounded retries can cause a retry storm.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp03.html
  - id: retry-quota
    text: AWS SDK standard retry mode has a retry quota, a token bucket that stops further retries when its tokens run out and never delays the first request.
    source: https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html
  - id: target-limit
    text: Target Optimizer on an Application Load Balancer target group enforces a maximum number of concurrent requests per target, using an agent, and is enabled at target group creation.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html
  - id: warmup
    text: A new Auto Scaling instance can be given a warmup time after reaching InService before its usage counts in the group's scaling metrics.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-default-instance-warmup.html
cards:
  - id: availability-targets-035
    q: A product page on AWS fails completely whenever its recommendation service is down. How should the page be designed?
    a: "Make recommendations a **soft dependency**: show cached or default content, or hide the block.\nThe core function keeps working."
    facts: [soft-deps]
  - id: availability-targets-036
    q: During an unexpected surge, an operations team on AWS needs a safe, fast way to turn off non-critical features. What should exist beforehand?
    a: "**Emergency levers**: tested mechanisms to disable or throttle parts.\nThe critical functions keep their capacity."
    facts: [levers]
  - id: availability-targets-037
    q: A few callers send far more requests than others to an API on Amazon API Gateway and degrade it for everyone. What rejects the excess early?
    a: "**Throttling**: usage plan or API limits that return 429, or AWS WAF rate limiting.\nAccepted requests are protected from the overload."
    facts: [throttle]
  - id: availability-targets-038
    q: After an outage, an Amazon SQS consumer works through hours of requests whose clients have long given up, while new requests wait. What helps?
    a: "**Discard stale messages** by age, or send old ones to a spillover queue.\nNew work then gets processed first."
    facts: [stale-work]
  - id: availability-targets-039
    q: One AWS Lambda function reads from an Amazon SQS queue for reports and another for payments, and the report queue uses all the function's concurrency. What fixes it?
    a: "Set **maximum concurrency** on the report queue's event source mapping.\nThat queue can then invoke only that many instances."
    facts: [max-concurrency, mixed-queue]
  - id: availability-targets-040
    q: A service on AWS calls a slow dependency using the library's default timeouts, and threads pile up. What should be configured?
    a: "Explicit **connection and request timeouts** based on the service's needs.\nDefaults can be far too long. Too short causes needless retries."
    facts: [timeouts]
  - id: availability-targets-041
    q: A client, a middle service and a database driver on AWS each retry three times, and a brief database fault becomes an overload. What is the fix?
    a: "Retry at **one layer only**, with backoff, jitter and a maximum.\nRetries at several layers multiply into a storm."
    trap: true
    facts: [retries]
  - id: availability-targets-042
    q: An application using an AWS SDK in standard retry mode stops retrying during a wide service disruption, though attempts remain. Why?
    a: "The **retry quota** ran out of tokens.\nIt limits retry traffic. First requests are never delayed by it."
    facts: [retry-quota]
  - id: availability-targets-043
    q: Each Amazon EC2 target behind an Application Load Balancer can safely handle only a fixed number of concurrent requests. What enforces this at the load balancer?
    a: "**Target Optimizer** on the target group.\nIt needs an agent on targets and is enabled when the group is created."
    facts: [target-limit]
  - id: availability-targets-044
    q: A team says Amazon EC2 Auto Scaling alone will protect a service from a sudden spike, so no throttling is needed. What is wrong?
    a: "New instances take **time** to start and warm up before they help.\nThrottle or shed excess load while capacity arrives."
    trap: true
    facts: [warmup, throttle]
---
Failures spread when a slow or broken part is allowed to use everything around it. These controls limit the damage: degrade, reject early, separate, time out and retry with care. A simple model: give up a little on purpose to keep the core working.

### How it works

1. Decide which dependencies the core function really needs and give the others a fallback.
2. Reject excess requests at the entry point before they consume resources.
3. Separate work by type or tenant so one backlog cannot use all capacity.
4. Time out every remote call, and retry in one place with backoff and jitter.
5. Drop or set aside work that no one is waiting for.

| Problem | Control |
|---|---|
| Optional dependency is down | Soft dependency with fallback |
| Too many requests | Throttling, WAF rate limiting |
| One queue starves others | Maximum concurrency per mapping, separate queues |
| Retry storm | One retry layer, jitter, retry quota |
| Stale backlog | Discard by age or spillover queue |

### Exam cues

- If the question says keep the core working when a dependency fails, think graceful degradation, because a hard dependency becomes soft.
- If the question says clients overload the service, think throttling with 429, because early rejection protects accepted work.
- If the question says retries make the outage worse, think backoff with jitter and a single retry layer, because retries at several layers multiply into a retry storm.
- If the question says one queue consumes all Lambda concurrency, think maximum concurrency on the event source mapping, because it limits how many function instances that queue can invoke.

### Remember

- Set connection and request timeouts yourself.
- Retry only idempotent calls.
- Scaling needs time, so keep a way to shed load.

> **Trap:** Adding retries at every layer looks like extra resilience. It multiplies load exactly when the dependency is weakest.
