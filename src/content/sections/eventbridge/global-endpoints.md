---
title: EventBridge global endpoints and Regional failover
level: professional
order: 90
facts:
  - id: ge-failover
    text: "A global endpoint has a Route 53 health check; when it reports unhealthy, custom events are routed within minutes to an event bus in the secondary Region, and back when it is healthy."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-global-endpoints.html
  - id: ge-buses
    text: "With custom buses, global endpoints need a bus with the same name, in the same account, in each Region."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-global-endpoints.html
  - id: ge-putevents
    text: "With an AWS SDK, PutEvents calls to a global endpoint include the endpointId and EventBusName, are signed with Signature Version 4A and need the AWS Common Runtime library."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-global-endpoints.html
  - id: ge-alarm
    text: "The health check monitors a CloudWatch alarm on IngestionToInvocationStartLatency in the primary Region; the suggested threshold is over 30 seconds for 5 minutes."
    source: https://aws.amazon.com/blogs/compute/introducing-global-endpoints-for-amazon-eventbridge/
  - id: ge-replication
    text: "Event replication uses managed rules to send all custom events to the buses in both Regions, and the secondary Region processes them asynchronously."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-global-endpoints.html
  - id: ge-recovery
    text: "Automatic recovery to the primary Region requires event replication; without it the Route 53 health check must be reset to healthy by hand."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-global-endpoints.html
  - id: ge-role
    text: "Replication is enabled by default on a new global endpoint and then needs an IAM role ARN; it can be set to DISABLED."
    source: https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_CreateEndpoint.html
  - id: ge-rto-rpo
    text: "With the recommended alarm configuration, AWS expects RTO and RPO of 360 seconds, at most 420 seconds."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-global-endpoints.html
  - id: ge-stuck
    text: "Events that were not replicated and are stuck in the primary Region stay unprocessed until the service or Region recovers."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-global-endpoints.html
  - id: ge-idempotent
    text: "Consumers should be idempotent and use an immutable unique identifier, because event IDs can change across API calls and events can be processed in both Regions."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-ge-best-practices.html
  - id: ge-healthcheck-scope
    text: "AWS advises against subscriber metrics in the health check, because one failing subscriber could move the publisher to the secondary Region."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-ge-best-practices.html
  - id: ge-stacksets
    text: "CloudFormation StackSets creates, updates and deletes stacks across accounts and Regions in one operation."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/what-is-cfnstacksets.html
cards:
  - id: eventbridge-064
    q: "A producer of custom events must keep publishing to Amazon EventBridge if its Region has a service disruption, without changing where it sends during the failure. What fits?"
    a: "A **global endpoint** with a secondary Region. A Route 53 health check reroutes custom events within minutes."
    facts: [ge-failover]
  - id: eventbridge-065
    q: "An application starts sending PutEvents to an EventBridge global endpoint with an AWS SDK and gets an exception about a missing library. What is needed?"
    a: "Install the **AWS Common Runtime (CRT)** library. Global endpoint requests are signed with SigV4A. Also pass `endpointId` and `EventBusName`."
    facts: [ge-putevents]
  - id: eventbridge-066
    q: "Which signal should drive the Route 53 health check of an EventBridge global endpoint, and why not a consumer's error metric?"
    a: "A CloudWatch alarm on `IngestionToInvocationStartLatency` in the primary Region. A single failing subscriber should not move all publishers."
    facts: [ge-alarm, ge-healthcheck-scope]
  - id: eventbridge-067
    q: "An EventBridge global endpoint has event replication disabled. The primary Region recovers after a failover. Do events return there by themselves?"
    a: "**No.** Without replication the health check must be reset to healthy by hand."
    trap: true
    facts: [ge-recovery]
  - id: eventbridge-068
    q: "A team creates an EventBridge global endpoint through the API and leaves replication at its default. What must the request include?"
    a: "An IAM role ARN. Replication is enabled by default and uses that role."
    facts: [ge-role, ge-replication]
  - id: eventbridge-069
    q: "An EventBridge global endpoint replicates events and both Regions have the same rules. A payment handler charges twice. What should change?"
    a: "Make the handler **idempotent** on an identifier inside the event. Both Regions can process an event, and EventBridge event IDs can differ."
    trap: true
    facts: [ge-replication, ge-idempotent]
  - id: eventbridge-070
    q: "A workload needs zero data loss on Regional failure and relies on an EventBridge global endpoint. Does the endpoint meet that?"
    a: "**No.** AWS expects an RPO of about 360 seconds, and unreplicated events wait in the failed Region until it recovers."
    trap: true
    facts: [ge-rto-rpo, ge-stuck]
  - id: eventbridge-071
    q: "A custom EventBridge bus is added to a global endpoint. What must exist in the secondary Region?"
    a: "A custom bus with the **same name** in the **same account**. The rules and targets there must be deployed too, for example with StackSets."
    facts: [ge-buses, ge-stacksets]
---
A global endpoint is one publishing address in front of event buses in two Regions. When the primary looks unhealthy, custom events go to the secondary.

### How it works

1. Create same-named buses in two Regions of one account.
2. Deploy the rules and targets in both, for example with StackSets.
3. Create the endpoint with a Route 53 health check and, by default, event replication with a role.
4. Producers call `PutEvents` with the endpoint id, signed with SigV4A.
5. A latency alarm turns the health check unhealthy and events move to the secondary.

| Replication | Behavior |
|---|---|
| On | Events reach both Regions, automatic return to the primary |
| Off | Secondary gets events only after failover, manual reset |

### Exam cues

- If the question says fail over event ingestion with managed health checks, think global endpoint, because a Route 53 health check moves custom events to the secondary Region.
- If the question says events processed twice after enabling replication, think idempotent consumers, because replication sends events to the buses in both Regions.
- If the question says events do not return to the primary, think missing replication, because automatic recovery requires it.
- If the question says SDK exception when publishing to the endpoint, think the CRT library for SigV4A, because calls to the endpoint are signed with Signature Version 4A.

### Remember

- RTO and RPO: 360 seconds expected, 420 maximum.
- Replication is on by default and needs a role.
- Same bus name and account in both Regions.
- Alarm metric: `IngestionToInvocationStartLatency`.

> **Trap:** A global endpoint moves custom event ingestion. It does not copy your rules and targets to the second Region.
