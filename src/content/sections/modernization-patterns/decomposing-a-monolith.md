---
title: Splitting a monolith into services
level: professional
order: 20
facts:
  - id: modular-first
    text: "A team that starts with a monolith should keep it modular, so it can later grow into SOA or microservices."
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel03-bp01.html
  - id: death-star
    text: "Services that depend so tightly on each other that one failure spreads to all of them are as fragile as a monolith, with more complexity."
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel03-bp01.html
  - id: capability
    text: Decomposing by business capability gives loosely coupled services and teams organized around business value rather than technical features, but needs deep knowledge of the business.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-decomposing-monoliths/decompose-business-capability.html#decompose-business-capability
  - id: subdomain
    text: Decomposing by subdomain uses bounded contexts and suits monoliths with clear module boundaries, which can be repackaged without significant rewrites. It can create too many services.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-decomposing-monoliths/decompose-subdomain.html#decompose-subdomain
  - id: candidates
    text: Services with related business logic and few or no dependencies are good first candidates to extract.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/strangler-fig.html#strangler-fig-issues
  - id: db-per-service
    text: With a database per service, services share no data layer, other services reach data only through APIs, and each can use the store that fits it.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-data-persistence/database-per-service.html#database-per-service
  - id: composition
    text: API composition calls the services that own the data and joins results in memory. It is simple but may not suit complex queries or large datasets, and availability drops as more services join.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-data-persistence/api-composition.html#api-composition
  - id: cqrs
    text: CQRS separates writes from a query database updated by events, which can join data from several services. Reads are typically eventually consistent.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-data-persistence/cqrs-pattern.html#cqrs-pattern
  - id: saga
    text: With a database per service, two-phase commit is not an option. A saga runs local transactions and compensates on failure, and Step Functions can orchestrate it.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-orchestration.html#saga-orchestration-motivation
  - id: outbox
    text: A transactional outbox writes the data change and the event in one transaction, then publishes the event. This avoids a failed dual write, and consumers must handle duplicates.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html#transactional-outbox-motivation
  - id: contracts
    text: Machine-readable API contracts with a versioning strategy let producers deploy at any time while consumers migrate when they are ready.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel03-bp03.html
  - id: lambda-time
    text: A standard Lambda function can run for at most 1,800 seconds (30 minutes).
    source: https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
cards:
  - id: modernization-patterns-011
    q: A team splits a monolith into one service for the user interface, one for business logic and one for data access. Why is this a weak split?
    a: "It follows technical layers, not **business capabilities**.\nServices built around what the business does are loosely coupled and owned by cross-functional teams."
    trap: true
    facts: [capability]
  - id: modernization-patterns-012
    q: A monolith already has well separated modules that match business subdomains. Which decomposition approach avoids large rewrites?
    a: "**Decompose by subdomain**, repackaging the modules as services.\nBounded contexts give the boundaries. Do not create more services than needed."
    facts: [subdomain]
  - id: modernization-patterns-013
    q: A team must pick the first module to extract from a large monolith into a microservice. What makes a good candidate?
    a: "Related business logic with **few or no dependencies**.\nIt decouples with less risk than a central, tangled module."
    facts: [candidates]
  - id: modernization-patterns-014
    q: Newly split microservices still read each other's tables in one shared database. What rule fixes the coupling?
    a: "**Database per service**: each service owns its data and others use its API.\nA schema change then stays inside one service."
    facts: [db-per-service]
  - id: modernization-patterns-015
    q: After splitting into databases per microservice, a screen needs a few records from two services. What is the simplest way to build the response?
    a: "**API composition**: call both services and join in memory.\nFor large or complex queries, use a read model instead."
    facts: [composition]
  - id: modernization-patterns-016
    q: A report must search and aggregate large data owned by several microservices, and slightly stale results are fine. What design fits?
    a: "**CQRS** with a query database fed by events from the services.\nReads are eventually consistent."
    facts: [cqrs, composition]
  - id: modernization-patterns-017
    q: An order spans three microservices with their own databases, and a failure in the third step must undo the first two. What pattern does this?
    a: "A **saga** with compensating transactions, for example orchestrated by Step Functions.\nTwo-phase commit is not an option across these databases."
    facts: [saga]
  - id: modernization-patterns-018
    q: "A producer team wants to deploy its microservice API at any time, while consumer teams move to the new version later. What makes this possible?"
    a: "**Machine-readable API contracts with a versioning strategy**.\nConsumers migrate when they are ready, so releases are not coupled."
    facts: [contracts]
  - id: modernization-patterns-019
    q: A team split a monolith into microservices, yet one failing service takes down many others through tight dependencies. What went wrong?
    a: "The services are **too interdependent**.\nThe system is as fragile as the monolith was, with distributed complexity on top."
    trap: true
    facts: [death-star]
---
Splitting a monolith pays off only if the pieces can change, scale and fail on their own. The hard part is choosing boundaries and dealing with data that used to be joined in one database. A simple model: cut along the business, then give each piece its own data.

### How it works

1. Find boundaries from business capabilities or subdomains.
2. Extract a part with few dependencies first.
3. Move its data to a store it owns, and publish an API contract.
4. Replace cross-service joins with API composition or a read model.
5. Replace cross-service transactions with sagas, and publish events through an outbox.

| Need | Pattern |
|---|---|
| Small join across services | API composition |
| Heavy queries across services | CQRS read model |
| Multi-service business transaction | Saga |
| Reliable event after a write | Transactional outbox |

### Exam cues

- If the question says services must be changed and deployed independently, think database per service and versioned contracts, because shared schemas couple releases.
- If the question says undo earlier steps across services, think saga, because there is no two-phase commit.
- If the question says events are missed after database writes, think outbox, because the dual write is not atomic.
- If the question says long-running work, think containers or a workflow, because a Lambda invocation is limited in time.

### Remember

- Cut by business capability or bounded context.
- A modular monolith is a reasonable starting point for later splitting.
- Cross-service reads are often eventually consistent.
- Lambda: 30 minutes per standard invocation.

> **Trap:** Many services are not the goal. Services that depend tightly on each other fail together, like the monolith they replaced.
