---
title: Migration design and fallback
level: professional
order: 70
facts:
  - id: assessment-scope
    text: "DMS premigration assessment runs evaluate task-specific compatibility, including data types, supported objects, index configuration and mappings, before a new or modified task runs."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.AssessmentReport.html
  - id: rehearsal-throughput
    text: "AWS recommends a small test migration and, when needed, a full-scale rehearsal to benchmark full load and ongoing replication over the actual network."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_BestPractices.html
  - id: instance-memory-disk
    text: "DMS replication processing happens mainly in memory, while large transactions, cached changes and logs can consume disk storage."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html
  - id: ongoing-multiaz
    text: "AWS recommends Multi-AZ replication instances for ongoing replication for availability and failover, with a possible performance cost."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_BestPractices.html
  - id: task-transaction-boundary
    text: "Split a migration into multiple tasks only for table sets without shared transactions; consistency is maintained within a task and each task independently reads source changes."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_BestPractices.html
  - id: schema-object-gap
    text: "DMS ongoing replication does not propagate secondary objects such as indexes, users, privileges or stored procedures; heterogeneous schemas need conversion separately."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_BestPractices.html
  - id: reverse-start-boundary
    text: "For a DMS bidirectional pair, complete the forward full load, capture the new database start time or CDC position before application writes, then create the reverse CDC-only task from that point."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html
  - id: loopback-limits
    text: "Both DMS tasks in a bidirectional pair need loopback prevention; it covers DML, not DDL, and requires BatchApplyEnabled=false."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html
  - id: no-conflict-resolution
    text: "DMS bidirectional replication provides no conflict detection or resolution and suits operationally separated writes; AWS points to data validation on both tasks to detect inconsistencies."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html
  - id: bulk-then-cdc
    text: "After applying an external bulk dump, a CDC-only task can start from a carefully chosen supported native log position; DMS captures transactions starting after that point."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html
  - id: network-path
    text: "DMS migration networking can connect an on-premises source to RDS over VPN; network bandwidth must not become the ongoing replication bottleneck."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_BestPractices.html
  - id: sequence-reset
    text: "DMS does not migrate PostgreSQL target sequences during ongoing replication; after replication from the source stops, set the next value of each target sequence."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.PostgreSQL.html
  - id: full-load-outage
    text: "A full-load-only DMS task just copies the existing data, so AWS suggests it when you can afford an outage long enough for the copy. Full load plus CDC also captures changes on the source during the load."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Introduction.Components.html
  - id: subnet-group
    text: "A DMS replication instance is placed through a replication subnet group, which must include at least two subnets in separate Availability Zones of one VPC."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.VPC.html#CHAP_ReplicationInstance.VPC.Subnets
  - id: private-instance
    text: "Use a private DMS replication instance when the source and target networks are connected to its VPC by VPN, Direct Connect or VPC peering. A public one reaches the endpoints through its public IP address or that of a NAT gateway."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.PublicPrivate.html
cards:
  - id: dms-049
    q: "Before an AWS DMS migration is scheduled, how can a team estimate whether the network and task design meet its throughput needs?"
    a: "Rehearse the migration and benchmark full load and CDC over the intended network. Run premigration assessments for compatibility as well."
    facts: [rehearsal-throughput, assessment-scope]
  - id: dms-050
    q: "Two AWS DMS tables participate in the same transactions. Should they be split into separate tasks just to add parallelism?"
    a: "No. Keep them together because transactional consistency is maintained within a task."
    facts: [task-transaction-boundary]
    trap: true
  - id: dms-051
    q: "An AWS DMS replication instance handles large transactions and cached changes. Which resources need sizing beyond CPU?"
    a: "Memory for processing and disk capacity for transaction buffering, cached changes and logs."
    facts: [instance-memory-disk]
  - id: dms-052
    q: "An AWS DMS migration needs a reverse CDC path after moving writes to the new database. When must its start position be captured?"
    a: "Before applications begin modifying the new database, after its forward full load completes. Start reverse CDC from that supported position or time."
    facts: [reverse-start-boundary]
  - id: dms-053
    q: "Does AWS DMS loopback prevention resolve conflicting writes to the same row at both databases?"
    a: "No. It suppresses echoed DML changes. DMS supplies no conflict detection or resolution."
    facts: [loopback-limits, no-conflict-resolution]
    trap: true
  - id: dms-054
    q: "Can an AWS DMS bidirectional pair combine loopback prevention with batch apply?"
    a: "No. Set BatchApplyEnabled to false for tasks using loopback prevention."
    facts: [loopback-limits]
    trap: true
  - id: dms-055
    q: "A native bulk dump is already loaded into a target. How can AWS DMS apply later changes without loading all data again?"
    a: "Use CDC only from a supported native position aligned with the bulk copy. Choose the boundary carefully to avoid missing transactions."
    facts: [bulk-then-cdc]
  - id: dms-056
    q: "How should an AWS DMS bidirectional design check for inconsistent data?"
    a: "Enable data validation on both replication tasks. Loopback prevention does not detect conflicts."
    facts: [no-conflict-resolution]
  - id: dms-069
    q: "An AWS DMS migration into PostgreSQL has replicated all rows. What must be done with target sequences after replication stops?"
    a: "Set the next value of each sequence. DMS copies the data but does not migrate sequences during ongoing replication."
    facts: [sequence-reset]
    trap: true
  - id: dms-079
    q: "A database can be offline for one weekend, and copying it takes six hours. Which AWS DMS migration type is enough, and what must happen to source writes?"
    a: "**Full load only**. Stop writes to the source first, because this task copies existing data and does not replicate later changes.\nUse full load plus CDC when the source must stay open."
    facts: [full-load-outage]
  - id: dms-080
    q: "Creation of an AWS DMS replication instance fails because its VPC has only one subnet. What is required?"
    a: "A **replication subnet group** with at least two subnets in different Availability Zones of the same VPC."
    facts: [subnet-group]
  - id: dms-081
    q: "The source is on premises over Direct Connect and the target is in a peered VPC. Does the AWS DMS replication instance need a public IP address?"
    a: "No. A **private** replication instance reaches both over the connected networks. A public one is for endpoints reached over public addresses."
    trap: true
    facts: [private-instance]
---
AWS Database Migration Service migration design must account for transaction boundaries, processing resources and the path back after writes move. Rehearse both load and replication before scheduling the move.

### How it works

1. Run premigration assessments for task compatibility, then benchmark representative full load and CDC. Include the real network path and conversion work for a different engine.
2. Size memory for processing and disk for buffered transactions, cached changes and logs. For ongoing replication, choose Multi-AZ when failover support is needed, allowing for its performance cost.
3. Split independent table sets into tasks while keeping shared transactions together. Each additional task reads source changes independently and can add source load.
4. If a bulk copy came from another tool, align a CDC-only start position with that copy. A guessed boundary can omit transactions.
5. Before applications write to the new database, capture its supported CDC start point for the reverse task. Configure loopback prevention on both directions, disable batch apply and filter DDL in one direction to prevent echoes.
6. Keep writes operationally separated and validate both directions. DMS has no conflict resolver to repair concurrent updates to the same data.

7. At cutover to a PostgreSQL target, set the next value of each sequence after replication stops, before new inserts arrive.

| Design concern | Decision |
| --- | --- |
| Tables share transactions | Keep them in one task. |
| Large transactions or cached changes | Budget memory and disk. |
| Reverse replication | Capture its start boundary before new application writes. |
| Bidirectional tasks | Configure loopback prevention and validation in both directions. |

### Exam cues

- If the question says compatibility before task execution, think premigration assessment, because it checks task-specific requirements.
- If the question says rollback after new writes, think reverse CDC prepared at the write boundary, because the original forward task only moves data toward the new database.
- If the question says simultaneous updates to the same row at both ends, reject DMS as a conflict resolver, because bidirectional replication does not provide one.

### Remember

- Only independent transaction groups belong in separate tasks.
- Loopback prevention covers DML, not DDL; filter DDL in one direction.
- Tasks with loopback prevention require `BatchApplyEnabled=false`.
- DMS does not migrate PostgreSQL sequences during ongoing replication.
- Multi-AZ improves availability but can affect replication performance.
- Replication subnet group: two subnets or more, in separate Availability Zones.
- Full load only fits when source writes can stop for the whole copy.

> **Trap:** Two replication directions do not provide a lossless fallback guarantee. Start boundaries, retained logs and separated writes still determine whether changes can be recovered without conflicts.
