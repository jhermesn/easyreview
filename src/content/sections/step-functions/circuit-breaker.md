---
title: Circuit breaker for a failing dependency
level: professional
order: 140
facts:
  - id: breaker-purpose
    text: A circuit breaker stops a caller from retrying a dependency that has repeatedly failed or timed out, and detects when it works again.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html
  - id: retry-fit
    text: Retry with backoff handles transient errors, and failures that last longer call for a circuit breaker because repeated calls add load.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html
  - id: states
    text: A circuit is closed when calls flow, open when calls are skipped and half-open when a probe tests recovery after the recovery timeout; a failed probe reopens it.
    source: https://docs.aws.amazon.com/powertools/python/latest/utilities/circuit_breaker/
  - id: sfn-design
    text: The AWS sample reads the circuit status from DynamoDB, fails fast when an unexpired record exists, and otherwise calls with backoff retries and records an expiry time on failure.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html
  - id: ttl-delay
    text: DynamoDB TTL typically removes expired items within a few days, so reads must filter out items that have expired but are still there.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TTL.html
  - id: conditional-write
    text: A DynamoDB condition expression lets a write succeed only when the condition about the existing item is true.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html
  - id: what-counts
    text: Not every error means the dependency is unhealthy; a 400 is the caller's fault and a 503 is not, so the breaker should count only some exceptions.
    source: https://docs.aws.amazon.com/powertools/python/latest/utilities/circuit_breaker/
  - id: fallbacks
    text: While the circuit is open an application can serve cached or default data, or put writes on a queue to process later.
    source: https://aws.amazon.com/blogs/database/building-resilient-applications-design-patterns-for-handling-database-outages/
  - id: transitions-metric
    text: Powertools for AWS Lambda (Python) has a circuit breaker that shares state through DynamoDB and can emit metrics when the circuit changes state.
    source: https://docs.aws.amazon.com/powertools/python/latest/utilities/circuit_breaker/
  - id: ecs-breaker
    text: The ECS deployment circuit breaker detects a deployment whose tasks do not reach steady state and can roll it back.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html
  - id: service-connect
    text: ECS Service Connect uses passive health checks based on outlier detection to route ongoing traffic.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect-concepts.html
  - id: api-destination-rate
    text: An EventBridge API destination can limit the requests per second sent to its HTTP endpoint.
    source: https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_CreateApiDestination.html
cards:
  - id: step-functions-091
    q: A Step Functions task calls a dependency that stays down for long periods, and retries with backoff keep piling on calls. Which pattern should be added?
    a: "A **circuit breaker**.\nAfter repeated failures it fails fast and tests again later.\nKeep the retries for short faults."
    facts: [breaker-purpose, retry-fit]
  - id: step-functions-092
    q: A circuit breaker's recovery timeout has passed while the circuit is open. Should all traffic return to the dependency at once?
    a: "**No**. It goes **half-open** and sends a probe.\nSuccess closes the circuit and failure reopens it."
    facts: [states]
    trap: true
  - id: step-functions-093
    q: Every Step Functions execution must see the same circuit state for a payment service. Where should the state live and how is it checked?
    a: "In a **shared DynamoDB item with an expiry time**.\nEach execution reads it first and fails fast while it is unexpired.\nMemory in one function is not shared."
    facts: [sfn-design]
  - id: step-functions-094
    q: A circuit breaker treats a DynamoDB item as open while it exists and relies on TTL to delete it. Why can the circuit stay open too long?
    a: "**TTL deletion is not immediate** and typically takes up to a few days.\nCompare the expiry time on read instead of testing only for the item."
    facts: [ttl-delay]
    trap: true
  - id: step-functions-095
    q: Many callers try to update the same circuit breaker item in DynamoDB at once. How do you stop one from overwriting a newer state?
    a: "Use a **conditional write**.\nIt applies only if the stored item still meets your condition."
    facts: [conditional-write]
  - id: step-functions-096
    q: A circuit breaker opens a payment dependency because clients keep sending invalid card numbers. What is wrong?
    a: "**Validation errors are being counted as failures.**\nCount only errors that show an unhealthy dependency, such as timeouts and 503 responses."
    facts: [what-counts]
  - id: step-functions-097
    q: An order system's database circuit is open, but new orders must not be lost. Which fallback fits writes, and which fits catalog reads?
    a: "**Queue the writes** for later and serve **cached data** for reads."
    facts: [fallbacks]
  - id: step-functions-098
    q: "Can the Amazon ECS deployment circuit breaker stop a running service from calling a failing third-party API?"
    a: "**No**. It judges **deployments** and can roll them back.\nA runtime breaker for calls belongs in your workflow, code or proxy."
    trap: true
    facts: [ecs-breaker]
diagrams:
  - id: breaker-states
    title: Circuit breaker states
    width: 800
    height: 420
    nodes:
      - { id: closed, label: Closed, sub: calls pass, x: 40, y: 60, w: 180, h: 70, tone: compute }
      - { id: open, label: Open, sub: fail fast or fallback, x: 560, y: 60, w: 180, h: 70, tone: security }
      - { id: half, label: Half-open, sub: probe call, x: 300, y: 290, w: 180, h: 70, tone: integration }
    edges:
      - { from: closed, to: open, step: 1 }
      - { from: open, to: half, step: 2 }
      - { from: half, to: closed, step: 3 }
    steps:
      - "Failures reach the threshold and the circuit opens."
      - "The recovery timeout passes and a probe is allowed."
      - "A successful probe closes the circuit. A failed probe sends it back to open."
    facts: [states]
---
A circuit breaker protects a caller and a sick dependency from each other. After enough failures, calls stop for a while instead of waiting for more timeouts. Think of it as a switch with memory shared by all callers.

### How it works

1. **Closed:** calls pass and failures are counted.
2. **Open:** calls fail at once or take a fallback path.
3. **Half-open:** after the recovery timeout, a probe tests the dependency.
4. Success closes the circuit. Failure opens it again.

In Step Functions this is a read of the state in DynamoDB, a `Choice`, the call with `Retry`, a `Catch` that writes the open state with an expiry time, and a fallback branch.

| Mechanism | What it really does |
| --- | --- |
| Retry with backoff | Rides out short faults |
| Circuit breaker | Stops calls during long faults |
| EventBridge API destination rate limit | Caps the request rate |
| Service Connect outlier detection | Routes traffic away from failing endpoints |
| ECS deployment circuit breaker | Rolls back a failed deployment |

### Exam cues

- If the question says stop calling a failing service and recover automatically, think circuit breaker, because retries alone add load.
- If it says all instances must agree, think shared state in DynamoDB.
- If it says brief throttling, think retry with backoff, because a breaker is more than the problem needs.
- If it says keep serving users, think a tested fallback such as cache or a queue.

Set the failure threshold and the open period for each dependency. Alarm when a circuit opens, so that the breaker does not hide an outage.

### Remember

- States: closed, open, half-open.
- Count dependency faults, not caller mistakes.
- TTL cleans up items. It does not time the open period exactly.

> **Trap:** The ECS deployment circuit breaker shares the name only. It is a rollback feature for releases.
