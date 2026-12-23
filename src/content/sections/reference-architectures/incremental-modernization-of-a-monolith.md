---
title: Strangling a monolith while it keeps running
level: professional
order: 200
facts:
  - id: strangler
    text: The strangler fig pattern replaces a monolith one component at a time, with a proxy that routes each request to the old system or to a new service.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/strangler-fig.html
  - id: vpc-link
    text: An API Gateway private integration uses a VPC link V2 to reach an Application Load Balancer, a Network Load Balancer or AWS Cloud Map services that the same account owns.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-private.html
  - id: ip-targets
    text: Servers in a data center reachable over Direct Connect or Site-to-Site VPN can be registered by address in an IP target group of a load balancer.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html
  - id: weights
    text: An Application Load Balancer listener rule can give each target group a weight, and matching requests are split according to the weights.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-action-types.html
  - id: acl
    text: An anti-corruption layer is an adapter or facade that converts calls from the old model to the new service, so existing callers do not change, and it is removed once all dependents have migrated.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/strangler-fig.html
  - id: own-data
    text: A new microservice should own its data, and keeping it in step with the monolith database gives eventual consistency between two stores, best treated as temporary.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/strangler-fig.html
  - id: cdc
    text: AWS DMS can capture ongoing changes from a source database's logs and replicate them to a target, and this replication is not real time.
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html
  - id: outbox
    text: A transactional outbox writes the business row and the event row in one database transaction, and another process publishes the event, possibly more than once, so consumers should be idempotent.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html
  - id: saga
    text: In an orchestrated saga, a coordinator such as a Step Functions workflow runs the local transactions in order and runs compensating transactions when a step fails.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-orchestration.html
  - id: dlq
    text: EventBridge can send events that it fails to deliver to a target to a dead-letter queue, and some errors, such as missing permissions, get no retry.
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rule-dlq.html
  - id: replay
    text: An EventBridge archive keeps events that can later be replayed to the event bus that first received them, for example to recover from errors.
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-archive.html
  - id: branch
    text: Branch by abstraction suits components deep inside a monolith whose calls cannot be intercepted at its edge, and it needs changes to the existing code.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-decomposing-monoliths/branch-by-abstraction.html#branch-by-abstraction
diagrams:
  - id: strangler-platform
    title: A proxy moves one route at a time from an on-premises monolith to new services in AWS
    facts: [strangler, vpc-link, ip-targets, weights, acl, own-data, cdc, outbox, saga, dlq, replay]
    width: 1240
    height: 760
    groups:
      - { label: AWS account, x: 190, y: 10, w: 850, h: 740, tone: neutral, icon: group-aws-account }
      - { label: On premises, x: 1050, y: 10, w: 180, h: 440, tone: neutral, icon: group-corporate-data-center }
    nodes:
      - { id: client, label: Clients, x: 20, y: 200, w: 140, h: 86, tone: user, icon: res-users }
      - { id: api, label: API Gateway, sub: the only front door, x: 220, y: 200, w: 180, h: 86, tone: integration, icon: api-gateway }
      - { id: ops, label: Operator, sub: sets the weights, x: 210, y: 50, w: 170, h: 86, tone: user, icon: res-users }
      - { id: alb, label: Load balancer, sub: weighted rules, x: 440, y: 50, w: 180, h: 86, tone: network, icon: res-elastic-load-balancing-application-load-balancer }
      - { id: svc, label: Order service, sub: Fargate, x: 640, y: 200, w: 180, h: 86, tone: compute, icon: fargate }
      - { id: acl, label: Adapter, sub: anti-corruption, x: 850, y: 200, w: 160, h: 86, tone: integration, icon: lambda }
      - { id: mono, label: Monolith, sub: SOAP and old model, x: 1060, y: 50, w: 160, h: 86, tone: neutral, icon: res-server }
      - { id: olddb, label: Old database, x: 1060, y: 340, w: 160, h: 86, tone: neutral, icon: res-database }
      - { id: dms, label: AWS DMS, sub: change capture, x: 860, y: 340, w: 150, h: 86, tone: database, icon: database-migration-service }
      - { id: db, label: Order database, sub: rows and outbox, x: 640, y: 340, w: 180, h: 86, tone: database, icon: aurora }
      - { id: relay, label: Outbox relay, sub: publishes events, x: 640, y: 500, w: 180, h: 86, tone: compute, icon: lambda }
      - { id: bus, label: EventBridge, sub: event bus, x: 440, y: 500, w: 160, h: 86, tone: integration, icon: eventbridge }
      - { id: saga, label: Step Functions, sub: saga, x: 220, y: 340, w: 180, h: 86, tone: integration, icon: step-functions }
      - { id: pay, label: Payment service, sub: Lambda, x: 220, y: 500, w: 180, h: 86, tone: compute, icon: lambda }
      - { id: dead, label: Dead-letter queue, x: 440, y: 650, w: 180, h: 86, tone: integration, icon: res-simple-queue-service-queue }
      - { id: arch, label: Event archive, sub: for replay, x: 220, y: 650, w: 180, h: 86, tone: storage, icon: eventbridge }
    edges:
      - { from: client, to: api, step: 1 }
      - { from: api, to: alb, step: 2 }
      - { from: alb, to: mono, step: 3 }
      - { from: alb, to: svc, step: 4 }
      - { from: svc, to: acl, step: 5 }
      - { from: acl, to: mono, step: 5 }
      - { from: mono, to: olddb, step: 6 }
      - { from: olddb, to: dms, step: 6 }
      - { from: dms, to: db, step: 6 }
      - { from: svc, to: db, step: 7 }
      - { from: db, to: relay, step: 8 }
      - { from: relay, to: bus, step: 8 }
      - { from: bus, to: pay, step: 9 }
      - { from: bus, to: arch, step: 9 }
      - { from: saga, to: pay, step: 10 }
      - { from: saga, to: svc, step: 11, dashed: true }
      - { from: bus, to: dead, step: 12, dashed: true }
      - { from: ops, to: alb, step: 13, dashed: true }
    steps:
      - "Clients keep calling one address, which is now the proxy."
      - "The proxy reaches a load balancer in the VPC through a VPC link."
      - "Routes that are not yet moved go to the monolith, registered by IP address over Direct Connect or a VPN."
      - "A moved route goes to the new service, with a weight that starts small and grows."
      - "When the new service still needs the monolith, an adapter translates between the two models."
      - "While the monolith is the writer of older data, change capture copies it to the new database."
      - "For its own entities the new service is the only writer, and it saves the row and an outbox event together."
      - "The relay reads committed outbox rows and publishes them."
      - "Subscribers react, and an archive keeps the events so they can be replayed."
      - "An operation that spans services runs as a saga that calls each participant in turn."
      - "If a later step fails, the workflow runs compensating actions on the earlier services."
      - "Events that cannot be delivered go to a dead-letter queue."
      - "If the new service misbehaves, the operator sets the weight back to the monolith."
cards:
  - id: reference-architectures-370
    q: "A monolith runs in a data center connected to AWS with Direct Connect. An Amazon API Gateway HTTP API must front it so that routes can move to AWS one by one. How does the API reach it?"
    a: "Through a **VPC link** to a load balancer in a VPC whose **IP target group** holds the monolith servers.\n- The load balancer can be an ALB or NLB in the same account."
    facts: [vpc-link, ip-targets, strangler]
  - id: reference-architectures-371
    q: "A new service replaces the order feature of a monolith behind an Application Load Balancer. The team wants a small share of requests first and a fast way back. What is configured?"
    a: "A listener rule with **weighted target groups**: the monolith and the new service.\n- Raise the new weight step by step.\n- Rolling back is changing the weights."
    facts: [weights, strangler]
  - id: reference-architectures-372
    q: "A new microservice has a clean data model, but must call a monolith that only speaks an old SOAP model. Where does the translation belong?"
    a: "In an **anti-corruption layer** between them.\n- The new model stays clean.\n- The layer is removed once nothing depends on the old one."
    facts: [acl]
  - id: reference-architectures-373
    q: "During a migration, a new service needs a copy of tables that the on-premises monolith still writes, without changing the monolith code. What fits?"
    a: "**AWS DMS ongoing replication** (CDC) from the database logs.\n- It lags behind the source, so reads are eventually consistent."
    facts: [cdc]
  - id: reference-architectures-374
    q: "A team proposes that both the monolith and the new order service write orders during the migration, with replication in both directions. What is the safer rule?"
    a: "**One writer per entity**: the service that owns the data writes it, and the other side gets copies.\n- Two synchronized stores are only eventually consistent, so keep that phase short."
    trap: true
    facts: [own-data]
  - id: reference-architectures-375
    q: "A new order service writes its own database and publishes events to Amazon EventBridge, which delivers them to other services. Which parts keep an event from being lost between the write and the consumer?"
    a: "A **transactional outbox** before the bus and a **dead-letter queue** after it.\n- The outbox stores row and event in one transaction, then publishes.\n- The dead-letter queue keeps events that EventBridge could not deliver.\n- Consumers are idempotent, because the outbox can publish twice."
    facts: [outbox, dlq]
  - id: reference-architectures-376
    q: "Placing an order touches three new services with separate databases, and a failed payment must release the stock already reserved. What coordinates this in AWS?"
    a: "An orchestrated **saga** in AWS Step Functions.\n- It runs the local transactions in order.\n- On failure it runs the compensating ones."
    facts: [saga]
  - id: reference-architectures-377
    q: "A subscriber of an Amazon EventBridge bus had a bug for a day and processed events wrongly. The bus has an archive. How is that day recovered?"
    a: "**Replay** the archived events of that period to the bus after the fix.\n- Make the subscriber idempotent, so repeats do no harm."
    facts: [replay, outbox]
  - id: reference-architectures-378
    q: "A rule on an Amazon EventBridge bus targets a function, but the rule lacks permission to invoke it. Will retries deliver the events after a while, and where can they be kept?"
    a: "No. A missing permission gets **no retry** until it is fixed.\n- Configure a **dead-letter queue** on the target to keep the failed events."
    trap: true
    facts: [dlq]
  - id: reference-architectures-379
    q: "A tax calculation is called only from inside a monolith, so no proxy can intercept it. Which pattern moves it out?"
    a: "**Branch by abstraction**.\n- Put an interface in the code, build the new implementation and switch to it.\n- It needs changes to the monolith."
    facts: [branch]
---
A large application cannot stop while it is rewritten. A proxy takes its place as the front door, and one route at a time moves to a new service with its own data. Events and adapters hold the two worlds together until the monolith has nothing left to do.

### How it works

1. A proxy receives all calls and still sends them to the monolith.
2. One route moves to a new service, with a weight that can be turned back.
3. An adapter translates when the new and old models meet.
4. The new service owns its data. Older data flows over with change capture.
5. New events leave through an outbox, and long operations run as sagas.
6. Failed deliveries are kept, and archived events can be replayed.

| Choice | Option | When it fits |
|---|---|---|
| Extraction | Strangler fig | Calls can be intercepted at the edge |
| Extraction | Branch by abstraction | Component deep inside the code |
| Integration | Synchronous call through an adapter | The answer is needed now |
| Integration | Event from an outbox | Others only need to know it happened |
| Data copy | DMS change capture | Old code cannot be changed to publish events |

### Exam cues

- If the question says move gradually with no big cutover, think strangler fig with a proxy.
- If the question says send a small share of traffic to the new service, think weighted target groups.
- If the question says old protocol or model must not leak into new code, think anti-corruption layer.
- If the question says data saved but event lost, think transactional outbox.
- If the question says undo across services, think saga with compensation.

### Remember

- A VPC link reaches load balancers and Cloud Map services of the same account.
- An outbox can publish twice, so consumers are idempotent.
- DMS change capture is not real time.

> **Trap:** Moving the route is easy to reverse, moving the data is not. Before sending writes to the new service, decide who owns each entity and how rollback gets the new writes back.
