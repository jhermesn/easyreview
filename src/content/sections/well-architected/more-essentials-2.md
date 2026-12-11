---
title: "PLACEHOLDER well-architected/more-essentials-2"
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
    text: Reliability is the ability of a workload to perform its intended function correctly and consistently when expected, including operating and testing it through its total lifecycle.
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
    a: No. It means delivering business value at the lowest price point; the cheapest option can fail other pillars such as reliability.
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
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
