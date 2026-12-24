---
title: Circuit breakers, fallbacks and safe retries
level: associate
order: 35
facts:
  - id: breaker-purpose
    text: "A circuit breaker stops a caller from calling a service that has repeatedly timed out or failed, and it detects when the service works again."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html#circuit-breaker-intent
  - id: breaker-open
    text: "While the circuit is open, calls fail immediately and do not reach the service."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html#high-level-architecture.1c4341c8-9432-5f3c-97c2-baefdbfa9b14
  - id: breaker-recovery
    text: "After an expiration time, calls go through again to check the service. When one succeeds, the circuit closes."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html#circuit-breaker-issues
  - id: backoff-transient
    text: "Transient errors that pass quickly suit the retry with backoff pattern instead."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html#circuit-breaker-motivation
  - id: graceful-degradation
    text: "With graceful degradation, a component keeps doing its main job when a dependency fails, for example with old, alternative or less data. This turns a hard dependency into a soft one."
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp01.html
  - id: record-in-progress
    text: "Powertools for AWS Lambda writes an idempotency record as in progress when work starts and as complete when it ends, so a second concurrent call with the same payload is rejected."
    source: https://docs.aws.amazon.com/powertools/python/latest/utilities/idempotency/
  - id: record-timeout
    text: "The in-progress record carries the time that the invocation had left. If the function times out, a later retry can run the work once that time has passed."
    source: https://docs.aws.amazon.com/powertools/typescript/latest/features/idempotency/#lambda-timeouts
  - id: record-result
    text: "After the work completes, a repeated request with the same payload gets the stored result and the work does not run again."
    source: https://docs.aws.amazon.com/powertools/typescript/latest/features/idempotency/
cards:
  - id: event-processing-patterns-040
    q: "A function calls an external API that has been down for minutes, and every call waits for a timeout. Which pattern stops the waste and finds out when the API is back?"
    a: "A circuit breaker.\nIt opens after repeated failures and fails calls at once. After an expiration time it lets calls through again to test the service."
    facts: [breaker-purpose, breaker-open, breaker-recovery]
  - id: event-processing-patterns-041
    q: "Calls to a dependency fail now and then for a few milliseconds. Is a circuit breaker the first choice?"
    a: "No. Retry with backoff fits short, transient errors.\nA circuit breaker is for a dependency that keeps failing."
    trap: true
    facts: [backoff-transient, breaker-purpose]
  - id: event-processing-patterns-042
    q: "A product page fails when its recommendation service is down. How do you turn that service into a soft dependency?"
    a: "Return the page with cached or default recommendations, or with none.\nThe main function still works. Retrying alone keeps the dependency hard."
    facts: [graceful-degradation]
  - id: event-processing-patterns-043
    q: "Two copies of the same payment event reach a Lambda function at the same time. What does an idempotency record prevent?"
    a: "Both calls doing the work. The first call writes the record as in progress, and the second is rejected while the first still runs.\nA check for completed records only would let both calls run."
    trap: true
    facts: [record-in-progress]
  - id: event-processing-patterns-044
    q: "A Lambda function times out after it wrote an in-progress idempotency record. Does the record block every retry?"
    a: "No. In Powertools the record holds the remaining invocation time.\nAfter that time, a retry can take over and run the work."
    trap: true
    facts: [record-timeout]
  - id: event-processing-patterns-045
    q: "A client sends the same completed request again because it never saw the response. What should an idempotent function return?"
    a: "The stored result of the first run, without running the work again.\nReturning an error would make the client believe that the work failed."
    facts: [record-result]
---

A distributed application must expect that a service it calls fails, and that a caller repeats a request. Three patterns answer different parts of the problem.

### How it works

1. Retry short errors with backoff.
2. If failures continue, open a circuit breaker, so callers stop waiting for a service that is down.
3. While the circuit is open, return a degraded answer if the main function allows it.
4. Make the work idempotent, so that a repeated request does not repeat the effect.

| Problem | Pattern |
| --- | --- |
| Short, random errors | Retry with backoff |
| A dependency that stays down | Circuit breaker |
| A part of the answer is missing | Graceful degradation |
| The same request arrives twice | Idempotency record |

### Exam cues

- If the question says stop calling a service that keeps failing and detect its recovery, think circuit breaker, because it fails fast and tests the service again.
- If the question says keep serving users when an optional service is down, think graceful degradation, because the main function does not need that service.
- If the question says duplicates arrive while the first request still runs, think a record with an in-progress state, because a completed record does not exist yet.

### Remember

- Open circuit: calls fail at once. Closed circuit: calls pass.
- An idempotency record has an in-progress state and a completed state with the result.

> **Trap:** More retries do not help a dependency that is down. They add load and make callers wait.
