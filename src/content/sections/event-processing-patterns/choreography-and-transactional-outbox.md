---
title: Choreography, orchestration and the transactional outbox
level: professional
order: 60
facts:
  - id: flow-choreography
    text: "Saga choreography uses event subscriptions, keeps participants loosely coupled and has no central controller; it suits a few participants and gets harder to manage and observe as they grow."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-choreography.html
  - id: flow-orchestration
    text: "Saga orchestration uses a central coordinator that knows the steps and runs compensations; the coordinator can be a single point of failure."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-orchestration.html
  - id: flow-step-functions
    text: "With Step Functions, orchestration logic is separated from application code, with built-in retry and error handling."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-integrating-microservices/orchestration.html
  - id: flow-dual-write
    text: "A dual write, such as a database update and a notification, can leave systems inconsistent if either one fails."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html
  - id: flow-outbox
    text: "The outbox table is updated in the same database transaction as the business table, so both commit or both roll back, and another service reads it and publishes."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html
  - id: flow-duplicates
    text: "The relay might send duplicate messages, so consumers should be idempotent by tracking processed messages."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html
  - id: flow-order
    text: "Events should be sent in the order of the database updates, for example using timestamps and sequence numbers, with the aggregate ID as the SQS FIFO message group."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html
  - id: flow-cdc-streams
    text: "DynamoDB Streams provides change data capture, so an event processing service can publish item changes without a separate outbox table."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html
  - id: flow-pipes
    text: "EventBridge Pipes keeps the order of DynamoDB stream records, at the partition key level when batches per shard are increased."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-pipes-dynamodb.html
  - id: flow-dms
    text: "AWS DMS change data capture replicates ongoing changes from a source database, is not real time and has no latency SLA."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html
  - id: flow-trace
    text: "A PutEvents entry can carry an AWS X-Ray trace header in TraceHeader."
    source: https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_PutEventsRequestEntry.html
diagrams:
  - id: outbox-relay
    title: Transactional outbox relay
    width: 800
    height: 360
    nodes:
      - { id: service, label: Order service, x: 30, y: 60, w: 150, h: 72, tone: compute, icon: lambda }
      - { id: db, label: Tables + outbox, x: 230, y: 60, w: 150, h: 72, tone: database, icon: rds }
      - { id: relay, label: Relay, x: 430, y: 60, w: 150, h: 72, tone: compute, icon: lambda }
      - { id: queue, label: Amazon SQS, x: 630, y: 60, w: 150, h: 72, tone: integration, icon: simple-queue-service }
      - { id: consumer, label: Consumer, x: 630, y: 240, w: 150, h: 72, tone: compute, icon: lambda }
    edges:
      - { from: service, to: db, step: 1 }
      - { from: db, to: relay, step: 2 }
      - { from: relay, to: queue, step: 3 }
      - { from: queue, to: consumer, step: 4 }
    steps:
      - The service writes the business row and the event row in one transaction.
      - The relay reads committed outbox rows.
      - It publishes them in order, possibly more than once.
      - The consumer processes each event idempotently.
    facts: [flow-outbox, flow-order, flow-duplicates]
cards:
  - id: event-processing-patterns-030
    q: "A service commits an order to a database and then publishes an event. It sometimes crashes between the two. What pattern closes the gap?"
    a: "A **transactional outbox**: write the order and the event row in one transaction, then relay the row to the broker."
    facts: [flow-dual-write, flow-outbox]
  - id: event-processing-patterns-031
    q: "A team wraps the database write and the SQS send in one try block and retries on error. Is the dual write solved?"
    a: "**No.** Either call can still succeed while the other fails. Make the event part of the database transaction."
    trap: true
    facts: [flow-dual-write, flow-outbox]
  - id: event-processing-patterns-032
    q: "An outbox relay publishes order events to SQS and the database changes are correct. Can consumers assume each event arrives once?"
    a: "**No.** The relay can send duplicates, so consumers track what they processed."
    trap: true
    facts: [flow-duplicates]
  - id: event-processing-patterns-033
    q: "An outbox relay must keep the events of each order in sequence in SQS FIFO. What should the message group ID be?"
    a: "The **order (aggregate) ID**, with events sent in the order of the updates."
    facts: [flow-order]
  - id: event-processing-patterns-034
    q: "A DynamoDB application wants to publish item changes reliably without maintaining a second table. What can a relay read?"
    a: "DynamoDB Streams, which captures item changes. A pipe or function publishes them."
    facts: [flow-cdc-streams, flow-pipes]
  - id: event-processing-patterns-036
    q: "Three independent services complete a transaction and a central controller is not wanted. Choreography or orchestration?"
    a: "**Choreography** with events: loose coupling and no central failure point. It fits few participants."
    facts: [flow-choreography]
  - id: event-processing-patterns-037
    q: "A process has many steps with compensations, and operators need to see where each run stands. Which style and AWS service fit?"
    a: "**Orchestration** with Step Functions: one coordinator holds the sequence. Choreography is harder to observe as participants grow."
    facts: [flow-orchestration, flow-step-functions, flow-choreography]
---
In choreography each service reacts to events. In orchestration one workflow calls each step. Either way, a service that changes data and announces it must not let the two drift apart.

### How it works

1. The service writes its business data and an outbox row in one transaction.
2. A relay reads committed rows or a change stream.
3. It publishes to a queue or bus, in order, at least once.
4. Consumers ignore events they already handled.

| Relay source | Fits | Note |
|---|---|---|
| Outbox table polled by a service | Relational database | You control order and cleanup |
| DynamoDB Streams with Pipes or a function | DynamoDB | No second table |
| DMS change data capture | Existing database | No latency guarantee |

| Style | Strength | Weakness |
|---|---|---|
| Choreography | Loose coupling, no central controller | Harder to follow as services grow |
| Orchestration | Clear sequence and compensation | Central coordinator |

### Exam cues

- If the question says the database and the message disagree, think transactional outbox, because the event row commits or rolls back with the data.
- If the question says duplicate events after an outbox, think idempotent consumers, because the relay might send a message twice.
- If the question says visibility of each step and rollback, think Step Functions orchestration, because a central coordinator knows the steps and runs compensations.
- If the question says independent teams and few steps, think choreography, because it needs no central controller and suits a few participants.

### Remember

- One transaction for data and event.
- Relay delivery can repeat.
- Order per aggregate, not globally.
- Trace header can travel in `PutEvents`.

> **Trap:** Retrying the publish call does not fix a dual write. A crash between the two writes still loses the event.
