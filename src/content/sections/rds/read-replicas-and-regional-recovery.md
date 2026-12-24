---
title: Read replicas and Regional recovery
level: associate
order: 20
facts:
  - id: async-reads
    text: RDS read replicas use asynchronous engine replication to offload supported read workloads from
      the source.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html#USER_ReadRepl
  - id: replica-lag
    text: Asynchronous RDS replication can return stale data; ReplicaLag measures delay behind the
      source in seconds for supported engines.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-metrics.html#rds-cw-metrics-instance
  - id: manual-count
    text: RDS DB instance read replicas must be created and removed manually rather than automatically
      scaled with read demand.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html#USER_ReadRepl
  - id: backup-prerequisite
    text: The source of an RDS read replica must have backup retention enabled.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_CreateDBInstanceReadReplica.html
  - id: regional-copy
    text: Supported RDS DB instance read replicas can reside in a different Region from the source.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.XRgn.html#USER_ReadRepl.XRgn
  - id: promote
    text: Promoting an RDS read replica makes it a standalone DB instance and stops its replication
      relationship with the source.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.Promote.html#USER_ReadRepl.Promote
  - id: recovery-steps
    text: For recovery using a read replica, promote it, redirect database traffic to it, and create a
      replacement replica.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.Promote.html#USER_ReadRepl.Promote
  - id: promotion-reboot
    text: Read replica promotion reboots the instance and can take several minutes or longer.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.Promote.html#USER_ReadRepl.Promote
  - id: replica-multi-az
    text: A supported RDS read replica can have its own Multi-AZ standby regardless of the source
      deployment type.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_CreateDBInstanceReadReplica.html#API_CreateDBInstanceReadReplica_RequestParameters
  - id: local-transfer
    text: RDS does not charge for replication data transfer to a read replica within the same Region.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html#USER_ReadRepl
  - id: regional-transfer
    text: Cross-Region read replica transfer charges apply to the initial snapshot and ongoing changes
      leaving the source Region.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.XRgn.html#USER_ReadRepl.XRgn.Costs
  - id: replica-compute
    text: RDS read replicas are billed as standard DB instances for their instance class.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html#USER_ReadRepl
  - id: mysql-packet
    text: RDS for MySQL replication can stop if the replica's max_allowed_packet is smaller than the
      source's; use matching values in their parameter groups to resolve this error.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.Troubleshooting.html#USER_ReadRepl.Troubleshooting
  - id: instance-class-capacity
    text: "The RDS DB instance class determines the compute and memory capacity of the instance."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html
  - id: replica-endpoint
    text: "Each RDS DB instance read replica has its own endpoint. With several replicas, the application decides how to spread the reads among them."
    source: https://aws.amazon.com/rds/faqs/
  - id: cluster-reader-endpoint
    text: "An RDS Multi-AZ DB cluster has a reader endpoint that sends read-only connections to its reader instances."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts-connection-management.html
  - id: replica-transit-encryption
    text: "RDS encrypts the data that moves between a source DB instance and its read replicas, also across Regions."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html
  - id: replica-secure-channel
    text: "For a cross-Region read replica, RDS sets up the secure channel to the source and adds the security configuration that it needs."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html
  - id: replica-chain
    text: "RDS for MySQL, RDS for MariaDB and RDS for PostgreSQL 14.1 or later can create a read replica from another read replica; RDS for Oracle, SQL Server and Db2 cannot."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html
  - id: replica-chain-load
    text: "In a chain of RDS for PostgreSQL read replicas, each replica sends the changes to the next one, which takes that work off the source. A chain has at most three levels."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PostgreSQL.Replication.ReadReplicas.Cascading.html
  - id: sqlserver-cross-region
    text: RDS for SQL Server Enterprise Edition supports read replicas, also in another Region; an encrypted source needs a KMS key of the replica Region.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/SQLServer.ReadReplicas.html
diagrams:
  - id: rds-regional-replica-promotion
    title: Cross-Region replica before and after promotion
    width: 900
    height: 230
    nodes:
      - id: source
        label: Source database
        sub: Region A
        icon: rds
        tone: database
        x: 30
        y: 85
        w: 220
        h: 86
      - id: replica
        label: Read replica
        sub: "Region B: before recovery"
        icon: rds
        tone: database
        x: 340
        y: 85
        w: 220
        h: 86
      - id: writer
        label: Standalone DB
        sub: "Region B: after promotion"
        icon: rds
        tone: database
        x: 650
        y: 85
        w: 220
        h: 86
    edges:
      - from: source
        to: replica
        step: 1
      - from: replica
        to: writer
        step: 2
    steps:
      - Changes flow from the source to the cross-Region replica and can lag.
      - Promotion reboots the replica and ends source replication; redirect application traffic to
        the standalone database.
cards:
  - id: rds-008
    q: How do RDS DB instance read replicas scale reads, and what happens when one is promoted?
    a: They receive changes asynchronously and can return stale data. Add or remove replicas manually.
      Promotion creates a standalone database and ends replication from the source.
    facts:
      - async-reads
      - replica-lag
      - manual-count
      - promote
  - id: rds-009
    q: An RDS source Region is unavailable and a cross-Region read replica exists. What recovery steps
      and costs should the team expect?
    a: Promote the replica, redirect database traffic, and establish a replacement replica. Asynchronous
      replication can leave recent writes missing. Cross-Region snapshot and change transfer incur
      charges.
    facts:
      - regional-copy
      - recovery-steps
      - replica-lag
      - regional-transfer
  - id: rds-017
    q: An RDS reporting replica must survive an Availability Zone failure without promoting it away from
      its source. What should the team configure?
    a: A Multi-AZ deployment for the supported read replica. Its own standby provides failover support
      independently of the source deployment.
    facts:
      - replica-multi-az
  - id: rds-018
    q: How does RDS read-replica replication pricing differ within one Region and across Regions?
    a: Same-Region replication transfer has no charge. Cross-Region transfer of the initial snapshot and
      ongoing changes is billed. Replica instance charges still apply.
    facts:
      - local-transfer
      - regional-transfer
      - replica-compute
  - id: rds-019
    q: An RDS team has disabled automated backups on a source DB instance and wants a read replica. What
      must change first?
    a: Enable backup retention on the source. The read-replica creation API requires it.
    facts:
      - backup-prerequisite
  - id: rds-020
    q: Does promoting an RDS read replica provide an instant, reversible role change?
    a: No. Promotion reboots the replica and ends its replication relationship with the source. Plan
      traffic redirection and a replacement replica.
    trap: true
    facts:
      - promotion-reboot
      - promote
      - recovery-steps
  - id: rds-039
    q: "A company needs a regional disaster recovery option for an RDS database. How can a cross-Region read replica help?"
    a: "Promote the replica if the source Region is unavailable, then redirect database traffic. Asynchronous replication can leave recent writes missing."
    facts:
      - regional-copy
      - recovery-steps
      - replica-lag
  - id: rds-151
    q: "How can a team give an Amazon RDS DB instance more compute and memory?"
    a: "Choose an instance class with greater compute and memory capacity."
    facts: [instance-class-capacity]
  - id: rds-178
    q: "A team adds three read replicas to an Amazon RDS for PostgreSQL DB instance, but the load on the source does not drop. What is the likely cause?"
    a: "The application still connects to the source. Each read replica has its own endpoint, and the application must send reads there and spread them.\nA shared reader endpoint is a feature of RDS Multi-AZ DB clusters, not of DB instance replicas."
    trap: true
    facts: [replica-endpoint, cluster-reader-endpoint]
  - id: rds-179
    q: "Must a team build a VPN or VPC peering to encrypt replication to a cross-Region Amazon RDS read replica?"
    a: "No. RDS sets up the secure channel and encrypts the data in transit between the source and the replica."
    trap: true
    facts: [replica-transit-encryption, replica-secure-channel]
  - id: rds-180
    q: "An RDS for PostgreSQL source is busy sending changes to many read replicas. How can the team add replicas with less load on it?"
    a: "Create new replicas from an existing replica, in a chain of up to three levels.\nEach level is another asynchronous copy, so the last replica can be further behind the source."
    facts: [replica-chain, replica-chain-load, async-reads]
  - id: rds-195
    q: Can Amazon RDS for SQL Server keep a read replica in another Region for recovery, as MySQL can?
    a: "Yes, with Enterprise Edition.\nFor an encrypted source, name a KMS key of the replica Region."
    facts: [sqlserver-cross-region]
---

A read replica is a database copy used to move read queries away from an RDS source. Supported replicas can also provide a recovery copy in another Region. The RDS read-replica guide explains that replication is asynchronous: the source can commit a write before the replica receives it.

### How it works

1. Enable backup retention on the source, then create a supported read replica. RDS initializes the copy and uses the engine's replication mechanism to send changes.
2. Send reporting or other supported read workloads to the replica. Watch `ReplicaLag`, the delay in seconds behind the source; recent writes might not yet be visible.
3. For Regional recovery, create the replica in another Region before an outage. A supported replica can also have its own Multi-AZ standby, independent of the source's configuration.
4. When recovery requires a new writable database, promote the replica. RDS reboots it and ends replication from the old source. Redirect the application and create a replacement replica.
5. For a MySQL replica stopped by a packet size error, match `max_allowed_packet` in the source and replica parameter groups.

### Exam cues

- If the question says an RDS workload needs more compute and memory, think a larger suitable DB instance class, because the class determines those capacities.

- If the question says reporting queries overload the source, think read replicas, because they move read work to separate database instances.
- If the question says recover in another Region with a running database copy, think cross-Region read replica promotion, because the replica can become standalone. Account for recent writes that have not replicated.
- If the question says the reporting replica also needs AZ failover, think Multi-AZ for that replica, because it can have its own standby.
- If RDS for MySQL replication stops on a packet size error, compare `max_allowed_packet` on source and replica.
- If the question says replicas exist but the source is still busy, think application connection settings, because each replica has its own endpoint.
- If the question says replication itself loads the source, think a replica of a replica, because the replica sends the changes on.

### Remember

- Add and remove RDS DB instance read replicas manually; their count does not autoscale with read demand.
- Promotion can take several minutes or longer and stops replication from the source.
- Same-Region replication transfer is free. Cross-Region initial snapshot transfer and ongoing change transfer are billed.
- Replica instances have their own standard DB instance charges.
- Replication traffic to RDS read replicas is encrypted, also across Regions.

> **Trap:** A cross-Region read replica is not a guarantee that every committed write survives a source outage. Asynchronous replication can leave the recovery copy behind.
