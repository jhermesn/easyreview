---
title: Sagas and compensating transactions
level: professional
order: 120
facts:
  - id: saga-what
    text: A saga is a sequence of local transactions, and when one fails, compensating transactions revert the changes made by the earlier ones.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-patterns.html
  - id: forward-backward
    text: A saga can recover forward by retrying after a platform failure, or backward by compensating after an application failure such as an invalid payment.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-patterns.html
  - id: orchestration
    text: In saga orchestration a central coordinator runs the steps and compensations; AWS shows it with a Step Functions Standard workflow that ends in a Fail state after compensating.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-orchestration.html
  - id: idempotent
    text: Saga participants need to be idempotent so that repeated execution after a failure is safe.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-orchestration.html
  - id: eventual-isolation
    text: A saga gives eventual consistency and no transaction isolation, so concurrent work can read stale data; semantic locking is the recommended countermeasure.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-orchestration.html
  - id: choreography
    text: In saga choreography participants react to each other's events, which suits a few participants and becomes hard to track as more are added.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-choreography.html
  - id: dual-write
    text: A choreography participant must update its database and publish an event together, and the transactional outbox pattern addresses that dual write.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-choreography.html
  - id: catch-all
    text: States.ALL must appear alone in a catcher and does not catch States.DataLimitExceeded or runtime errors; the data limit error can be caught by naming it.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html
  - id: retry-then-catch
    text: An error uses the state's retriers first, and its catchers when retries are exhausted or none are defined.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-map-distributed.html#map-state-distributed-additional-fields
  - id: failed-metric
    text: The ExecutionsFailed CloudWatch metric counts failed Step Functions executions and can drive an alarm.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/procedure-cw-metrics.html#cloudwatch-step-functions-execution-metrics
  - id: dlq
    text: "Failed requests can be routed to a dead-letter queue for later retry, with each failure logged."
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp01.html
  - id: ddb-transaction
    text: A DynamoDB TransactWriteItems call applies up to 100 writes all or nothing, on items in one or more tables in the same account and Region.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html
cards:
  - id: step-functions-075
    q: A Step Functions workflow books through three services, each with its own database. The third step fails for a business reason. What makes the data consistent again?
    a: "**Compensating transactions** for the earlier steps, run in reverse order.\nNothing rolls back by itself, because each step already committed."
    facts: [saga-what, forward-backward, orchestration]
  - id: step-functions-076
    q: In a Step Functions saga, one step fails with a temporary service error. Should the workflow compensate at once?
    a: "**No**, retry first.\nUse `Retry` for transient errors and let `Catch` start compensation when retries run out or the failure is a business one."
    facts: [forward-backward, retry-then-catch]
    trap: true
  - id: step-functions-077
    q: A Step Functions saga may run a compensation twice after a crash or retry. What must the compensation be?
    a: "**Idempotent**.\nFor example, a refund keyed by the order ID must not pay out twice."
    facts: [idempotent]
  - id: step-functions-078
    q: While a Step Functions saga is still running, other users can see its half-finished records. Does the saga isolate them, and what helps?
    a: "**No.** A saga has no isolation.\nUse a semantic lock, such as marking the record as pending until the saga ends."
    facts: [eventual-isolation]
    trap: true
  - id: step-functions-079
    q: Several items in tables of one account and Region must change together or not at all, all in DynamoDB. Is a Step Functions saga needed?
    a: "**No**, use `TransactWriteItems`.\nIt is atomic for up to 100 writes.\nA saga is for changes that one transaction cannot cover."
    facts: [ddb-transaction]
    trap: true
  - id: step-functions-080
    q: Two services must coordinate a small saga with no central coordinator. Which saga variant fits, and what risk comes with updating a database and publishing an event?
    a: "**Choreography** with events.\nThe risk is the dual write, addressed with a transactional outbox.\nPick orchestration as participants grow."
    facts: [choreography, dual-write]
  - id: step-functions-081
    q: A compensation in a Step Functions saga still fails after its retries. What should the design do?
    a: "**Park the failed work for a later retry and alert people.**\nUse a dead-letter queue, log the error, and alarm on failed executions."
    facts: [dlq, failed-metric]
  - id: step-functions-082
    q: A Step Functions saga uses a States.ALL catcher to start compensation. Which failures can still get past it?
    a: "**`States.DataLimitExceeded` and runtime errors.**\nCatch data limit errors by name, and keep payloads small."
    facts: [catch-all]
diagrams:
  - id: saga-compensation
    title: Orchestrated saga with a compensation path
    width: 800
    height: 420
    nodes:
      - { id: order, label: Create order, x: 40, y: 80, w: 150, h: 72, tone: compute, icon: lambda }
      - { id: stock, label: Reserve stock, x: 320, y: 80, w: 150, h: 72, tone: compute, icon: lambda }
      - { id: pay, label: Take payment, x: 600, y: 80, w: 150, h: 72, tone: compute, icon: lambda }
      - { id: cancel, label: Cancel order, x: 320, y: 280, w: 150, h: 72, tone: compute, icon: lambda }
      - { id: release, label: Release stock, x: 600, y: 280, w: 150, h: 72, tone: compute, icon: lambda }
      - { id: fail, label: Fail state, x: 40, y: 280, w: 150, h: 72, tone: integration, icon: step-functions }
    edges:
      - { from: order, to: stock, step: 1 }
      - { from: stock, to: pay, step: 2 }
      - { from: pay, to: release, step: 3, dashed: true }
      - { from: release, to: cancel, step: 4, dashed: true }
      - { from: cancel, to: fail, step: 5, dashed: true }
    steps:
      - "The order is created as pending, then stock is reserved."
      - "Payment is attempted."
      - "Payment fails for a business reason, and the catcher starts compensation with the last finished step."
      - "Compensation continues backwards and cancels the order."
      - "The execution ends in a Fail state."
    facts: [saga-what, orchestration, forward-backward]
---
A saga keeps data consistent when one business action spans several data stores and no single transaction can cover them. Each step commits on its own, and each has a second action that undoes its business effect.

### How it works

1. A Step Functions Task state runs each local transaction in order.
2. `Retry` handles transient errors on the task.
3. `Catch` sends a failed step to the compensation of the last finished step.
4. Compensations run backwards, one for each committed step.
5. The workflow ends in a `Fail` state.

| | Orchestration | Choreography |
| --- | --- | --- |
| Control | One coordinator | Events between services |
| Fits | Many participants, flow seen in one place | Few participants |
| Weak point | Coordinator is central | Hard to trace and time out |

### Exam cues

- If the question says several services with separate databases must all succeed or be undone, think saga, because no shared transaction exists.
- If it says visible flow with central error handling, think orchestration with Step Functions.
- If it says all data is in DynamoDB in one account and Region, think a transaction, because it is atomic and far simpler.

### Remember

- Compensations are new actions, not a database rollback.
- Make participants and compensations idempotent.
- `TransactWriteItems`: up to 100 writes, one account and Region.

> **Trap:** A saga gives eventual consistency, not isolation. Readers can see the middle of it.
