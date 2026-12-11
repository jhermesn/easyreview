---
title: "Design principles, cost and recovery"
level: foundational
order: 40
facts:
  - id: game-days
    text: Game days simulate events in production on a regular schedule to find improvements and build experience in handling events.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/design-principles.html#design-principles
  - id: general-principles
    text: The general design principles are to stop guessing capacity needs, test systems at production scale, automate with architectural experimentation in mind, consider evolutionary architectures, drive architectures using data, and improve through game days.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/design-principles.html#design-principles
  - id: cost-optimization
    text: Cost optimization is the ability to run systems that deliver business value at the lowest price point.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/definitions.html#definitions
  - id: loose-coupling
    text: The reliability pillar recommends loosely coupled dependencies, such as queues, streams and workflows, ideally asynchronous; a monolithic workload is an anti-pattern.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel04-bp02.html#rel04-bp02
  - id: reliability-principles
    text: "Reliability pillar design principles: automatically recover from failure, test recovery procedures, scale horizontally to increase aggregate workload availability, stop guessing capacity, and manage change through automation."
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel-design-principles.html#rel-design-principles
  - id: reliability
    text: Reliability means a workload does what it is meant to do, correctly and consistently, whenever it is expected to, and covers operating and testing it across its whole lifecycle.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/definitions.html#definitions
  - id: replace-failed-resource
    text: A stateless failed component can be replaced instead of repaired as part of Well-Architected reliability practices.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel11-bp03.html
cards:
  - id: well-architected-008
    q: Which AWS Well-Architected general design principle says to simulate production events regularly to find weaknesses?
    a: Improve through game days.
    facts: [game-days, general-principles]
  - id: well-architected-009
    q: Is cost optimization in the AWS Well-Architected Framework about spending as little as possible?
    a: No. It means delivering business value at the lowest price point.
    trap: true
    facts: [cost-optimization]
  - id: well-architected-017
    q: A monolithic application fails completely when one component fails. Which Well-Architected recommendation addresses this?
    a: Loosely coupled dependencies (reliability pillar), for example with Amazon SQS queues between components.
    facts: [loose-coupling]
  - id: well-architected-019
    q: A company runs its Amazon RDS database in multiple Availability Zones so it fails over automatically. Which Well-Architected pillar does this serve?
    a: "Reliability: automatically recover from failure and remove single points of failure."
    facts: [reliability-principles, reliability]
  - id: well-architected-025
    q: "Which AWS Well-Architected pillar recommends scaling horizontally to improve workload availability?"
    a: "The reliability pillar recommends horizontal scaling to increase availability."
    facts: [reliability-principles]
  - id: well-architected-029
    q: How can an AWS Well-Architected workload recover a failed stateless component?
    a: Replace the component instead of repairing it in place.
    facts: [replace-failed-resource]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [well-architected-009]
---
This section covers the general design principles of the AWS Well-Architected Framework, what cost optimization means, and the reliability pillar's habits for surviving failure. The idea: good design avoids guessing, tests often, and treats failure as normal.

### How it works

1. Apply the general design principles: stop guessing capacity needs, test systems at production scale, automate with experimentation in mind, consider evolutionary architectures, drive architectures using data, and improve through game days.
2. Run game days: simulate events in production on a regular schedule to find improvements and build experience in handling events.
3. For cost optimization, aim to run systems that deliver business value at the lowest price point.
4. For reliability, use loosely coupled dependencies such as queues, streams and workflows, ideally asynchronous. A monolithic workload is an anti-pattern.
5. Follow the reliability design principles: automatically recover from failure, test recovery procedures, scale horizontally to increase aggregate workload availability, stop guessing capacity, and manage change through automation.
6. When a stateless component fails, replace it instead of repairing it.

Reliability means a workload does what it is meant to do, correctly and consistently, whenever it is expected to, and covers operating and testing it across its whole lifecycle.

### Exam cues

- If the question says simulate production events regularly to find weaknesses, think game days, because that is a general design principle.
- If the question says lowest price point for the business value delivered, think cost optimization, because it is about value, not the smallest bill.
- If the question says one failed component brings down a monolith, think loosely coupled dependencies under reliability, because the pillar recommends them and treats a monolith as an anti-pattern.
- If the question says automatic failover or recovery, think reliability, because it recovers automatically from failure.
- If the question says scale horizontally for availability, think reliability, because its design principles recommend horizontal scaling for aggregate availability.
- If the question says a stateless component failed, think replacing it, because reliability practices allow replacement instead of repair.

### Remember

- Six general design principles; the last is improve through game days.
- Cost optimization means business value at the lowest price point.
- Reliability favors loose coupling, ideally asynchronous.
- Reliability principles: recover automatically, test recovery, scale horizontally, stop guessing capacity, automate change.
- Replace a failed stateless component instead of repairing it.

> **Trap:** Cost optimization is about delivering business value at the lowest price point, not simply spending as little as possible.
