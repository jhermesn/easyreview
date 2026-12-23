---
title: Bus topologies across accounts and Regions
level: professional
order: 100
facts:
  - id: topo-org-policy
    text: "A bus resource policy with IAM conditions can grant permissions to an AWS Organizations organization, or filter events to those from a specific rule or account."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-bus-perms.html
  - id: topo-single-bus
    text: "In a single-bus, multi-account design, all publishers send to one core bus and each subscriber forwards what it needs with a rule to a bus in its own account."
    source: https://aws.amazon.com/blogs/mt/event-driven-architecture-using-amazon-eventbridge/
  - id: topo-shared-bus
    text: "The Custom Event Bus relaunched in September 2026 can be shared across an organization, and application teams create their own Subscribers in their own accounts."
    source: https://aws.amazon.com/blogs/compute/building-event-driven-applications-at-scale-with-amazon-eventbridge/
  - id: topo-hop-cost
    text: "In a forwarding design every hop is a separate ingestion, so cost follows the topology, and visibility and governance spread across accounts."
    source: https://aws.amazon.com/blogs/compute/building-event-driven-applications-at-scale-with-amazon-eventbridge/
  - id: topo-no-third-hop
    text: "Events received from another account are not sent on to a third account, and in one account a forwarded event is not forwarded to a third bus."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-account.html
  - id: topo-sender-pays
    text: "Events sent from one account to another are charged to the sending account as custom events, not to the receiver."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-account.html
  - id: topo-loop
    text: "A rule can cause an infinite loop when its actions match it again; write it so that the result does not match the same rule."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-troubleshooting.html#eb-prevent-infinite-loops
  - id: topo-conditions
    text: "The events:source and events:detail-type condition keys restrict which sources and event types a policy allows."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-use-conditions.html
  - id: topo-v2-region
    text: "A Custom Event Bus (event-busv2 ARN) cannot be the target of a rule in a different Region."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-region.html
  - id: topo-direct-targets
    text: "A rule can deliver directly to API Gateway, Kinesis Data Streams, Lambda, SNS or SQS in another account in the same Region, using an execution role and a resource policy on the target."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-service-cross-account.html
  - id: topo-archive
    text: "Each archive takes events from a single source bus and can only be replayed to that bus."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-archive.html
  - id: topo-dlq
    text: "A dead-letter queue is configured on a target of a rule and is a standard SQS queue for events that could not be delivered to it."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rule-dlq.html
cards:
  - id: eventbridge-072
    q: "Every account in an organization must publish order events to one central EventBridge bus, but only with a given source, and without listing account IDs. How is this set on the bus?"
    a: "A resource policy granting the **organization**, with a condition on `events:source` (and `events:detail-type` if needed)."
    facts: [topo-org-policy, topo-conditions]
  - id: eventbridge-074
    q: "An organization wants one EventBridge bus that teams subscribe to from their own accounts, without forwarding rules and buses in each one. What fits?"
    a: "The **Custom Event Bus** (relaunched September 2026), shared across the organization, where each team creates its own Subscriber."
    facts: [topo-shared-bus, topo-hop-cost]
  - id: eventbridge-075
    q: "An EventBridge rule only needs to put events from account A into one SQS queue in account B in the same Region. Is a bus in account B required?"
    a: "**No.** Target the queue directly with an execution role in A and a queue policy in B."
    trap: true
    facts: [topo-direct-targets]
  - id: eventbridge-076
    q: "An EventBridge rule reacts to a state change, and its target makes another change that matches the same rule. What happens and what fixes it?"
    a: "An **infinite loop** with growing charges. Narrow the pattern so the target's own change does not match."
    facts: [topo-loop]
  - id: eventbridge-077
    q: "Teams chain EventBridge buses across accounts and costs grow faster than the number of consumers. Why?"
    a: "Each forwarding hop is a new ingestion. Fewer hops, such as direct forwarding from the origin or one shared bus, reduce it."
    facts: [topo-hop-cost]
  - id: eventbridge-078
    q: "A central EventBridge bus sends events to a bus in another account. Which account pays for those cross-account events?"
    a: "The **sending** account, as custom events. The receiving account is not charged for them."
    facts: [topo-sender-pays]
  - id: eventbridge-079
    q: "A team has archives of an EventBridge central bus and wants to replay them straight into a bus in another account. Is that possible?"
    a: "**No.** An archive replays only to its source bus. Rules on that bus can then forward what is needed."
    trap: true
    facts: [topo-archive]
---
A bus topology decides where events are published, who writes rules, and how many times an event is copied. Fewer copies mean lower cost and a picture you can follow.

### How it works

1. Producers publish to a bus.
2. A resource policy says who may publish, down to organization, source and detail type.
3. Rules or Subscribers select events. In forwarding designs a rule copies them to another bus or target.
4. Each target handles failures with its own retries and dead-letter queue.

| Topology | How events reach consumers | Trade-off |
|---|---|---|
| One core bus, local buses | Publishers send to core, subscribers forward to their own bus | One place to archive and govern, one extra hop |
| Bus per team | Producers or rules copy events between buses | Team autonomy, many policies and hops |
| Shared Custom Event Bus (2026) | Subscribers attach from their accounts | No forwarding; no cross-Region rule target |
| Direct target | Rule delivers to a service in another account | Simplest, no fan-out on the far side |

### Exam cues

- If the question says whole organization can publish, think an organization condition in the bus policy, because one condition covers every account without listing IDs.
- If the question says events stop at the second bus, think no third hop, because a forwarded event is not forwarded again.
- If the question says one queue or function in another account, think a direct target, because a rule can deliver to it without a bus in that account.
- If the question says teams subscribe without forwarding rules, think the shared Custom Event Bus, because each team creates its own Subscriber on the shared bus.
- If the question says runaway invocations, think a rule that matches its own output, because its action can match the same rule again and loop.

### Remember

- Forwarded events are not forwarded again.
- Sender pays for cross-account events.
- Archive: one source bus, replay to the same bus.
- Direct cross-account targets are same-Region.

> **Trap:** A chain A to B to C does not work. Send from A to each destination.
