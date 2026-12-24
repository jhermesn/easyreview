---
title: Custom Event Bus retention, ordering and retries
level: professional
order: 105
facts:
  - id: retention
    text: "A Custom Event Bus retains every event for 1 to 365 days, a period set on the bus, without a separate archive."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-what-is.html
  - id: replay
    text: "There is no replay API: a new subscriber with a POINT_IN_TIME starting position reads retained events from the earliest one or from a timestamp inside the retention window."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-replay.html
  - id: fifo
    text: "A subscriber is unordered or FIFO. FIFO keeps the publish order inside an event group, which the publisher sets on each event."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-ordering.html
  - id: fifo-block
    text: "In a FIFO subscriber one failed delivery holds up every event group, not only its own."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-ordering.html
  - id: one-target
    text: "A subscriber delivers to exactly one target, so fan-out takes one subscriber per target."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-subscribers.html
  - id: retry
    text: "Subscribers retry a failed delivery for 5 attempts or 300 seconds by default, whichever ends first; both can be raised, to 185 attempts and 24 hours."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-retry.html
  - id: no-dlq
    text: "Without a dead-letter queue on the subscriber, an event that uses up its retries is dropped."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-retry.html
  - id: share-region
    text: "An account that uses a shared Custom Event Bus publishes and subscribes in the Region of the bus, and needs permission both on the bus and in its own identity policies."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-sharing.html
  - id: unshare
    text: "Ending the share stops new publishing and new subscribers, but existing subscribers keep delivering until the owner revokes them with RevokeResource."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-sharing.html
  - id: formats
    text: "PutEvents publishes JSON events, and PutRawEvents accepts any format, including Avro and Protobuf."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-what-is.html
  - id: side-by-side
    text: "Classic buses stay available, and a Classic rule can target a Custom Event Bus in the same Region, so consumers can move one at a time."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-migrate.html
cards:
  - id: eventbridge-103
    q: "A consumer added today to an EventBridge Custom Event Bus must also process last week's events. What is needed?"
    a: "A subscriber with a **point-in-time starting position**, if the bus retention covers that week.\nNo archive or replay job is involved."
    facts: [retention, replay]
  - id: eventbridge-104
    q: "A consumer of an EventBridge Custom Event Bus must receive the events of each order in sequence. What is configured, and by whom?"
    a: "The publisher sets an **event group** per order, and the consumer creates a **FIFO subscriber**."
    facts: [fifo]
  - id: eventbridge-105
    q: "A FIFO subscriber on an EventBridge Custom Event Bus fails to deliver one event for one customer. Do events of other customers keep flowing?"
    a: "**No.** The failed delivery holds up every event group of that subscriber.\nA shorter retry window with a dead-letter queue limits the wait."
    trap: true
    facts: [fifo-block, retry]
  - id: eventbridge-106
    q: "A design moves from an EventBridge Classic bus to a Custom Event Bus and keeps the default retry settings. Its target goes down for an hour. What happens to the events?"
    a: "Retries stop after **5 attempts or 300 seconds**. The events go to the dead-letter queue, or are dropped if there is none.\nRaise the limits for longer outages."
    trap: true
    facts: [retry, no-dlq]
  - id: eventbridge-107
    q: "An owner stops sharing an EventBridge Custom Event Bus with another account, yet that account still receives events. What is missing?"
    a: "The existing subscribers must be **revoked** with `RevokeResource`.\nEnding the share only blocks new publishing and new subscribers."
    trap: true
    facts: [unshare]
  - id: eventbridge-108
    q: "Devices send Avro events that must reach EventBridge subscribers without conversion to JSON. Which bus and API fit?"
    a: "A **Custom Event Bus** with `PutRawEvents`.\n`PutEvents` takes JSON only."
    facts: [formats]
  - id: eventbridge-109
    q: "A company wants to move many consumers from an EventBridge Classic bus to a Custom Event Bus without one big cutover. How?"
    a: "Run both. A **Classic rule can target the new bus** in the same Region while consumers move one at a time."
    facts: [side-by-side]
---
The Custom Event Bus, relaunched in September 2026, is a bus that keeps its events. One team runs it, and other accounts attach their own subscribers. The older kind is now called Custom Event Bus - Classic.

### How it works

1. The owner creates the bus and sets how long it retains events.
2. The owner shares it, usually through AWS Resource Access Manager (AWS RAM).
3. Producers publish. They can put an event in a group when order matters.
4. Each consumer creates a subscriber with filters, one target and a starting position.
5. A failed delivery is retried, then goes to the subscriber's dead-letter queue.

| Need | Classic bus | Custom Event Bus |
|---|---|---|
| Routing | Rule with targets | Subscriber with one target |
| Keep events | Add an archive | Retention on the bus |
| Replay | Replay the archive | Starting position of a subscriber |
| Order | Not available | FIFO subscriber per event group |
| Default retries | 24 hours, 185 attempts | 300 seconds, 5 attempts |

### Exam cues

- If the question says a new consumer needs past events, think a point-in-time subscriber, because the bus already retains them.
- If the question says ordered events with EventBridge, think a FIFO subscriber, because Classic rules do not keep order.
- If the question says events in Avro or Protobuf, think `PutRawEvents`, because `PutEvents` takes JSON.

### Remember

- Retention: 1 to 365 days, set on the bus.
- One subscriber, one target.
- A shared bus and its subscribers are in the same Region.
- Default retries end after 5 minutes.

> **Trap:** Ending a share does not stop the subscribers that already exist. Revoke them.
