---
title: "Resilience and cross-account design"
level: professional
order: 70
facts:
  - id: replica-layout
    text: "AWS recommends three Availability Zones, replication factor at least 3 and min.insync.replicas at most replication factor minus 1; three replicas with a minimum of 2 keep a topic available when one replica is offline."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/bestpractices.html
  - id: producer-acks
    text: "With acks=all, min.insync.replicas specifies the minimum replica acknowledgements needed for a successful write; insufficient replicas cause a producer exception."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-default-configuration.html
  - id: client-headroom
    text: "Clients should list a broker from every Availability Zone, and broker CPU User plus System should stay below 60 percent to absorb failures and patching."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/bestpractices.html
  - id: async
    text: "MSK Replicator asynchronously copies data, consumer group offsets, topic configurations and ACLs between MSK clusters in the same or different Regions."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-replicator.html
  - id: same-account
    text: "MSK Replicator needs both MSK clusters in the same account; cross-account MSK-to-MSK replication uses Apache MirrorMaker 2.0."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/migration.html
  - id: migration
    text: "With MSK Replicator migrations, producers and consumers can move in any order because consumer offsets are synchronized."
    source: https://aws.amazon.com/msk/faqs/
  - id: active-passive
    text: "For active-passive, AWS recommends identical topic names and the same consumer group ID in both clusters; offset translation is approximate, so some records may be read again."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-replicator-bidirectional-offset-sync.html
  - id: active-active
    text: "For active-active, AWS recommends prefixed topic names: each Region writes its local topic and prefixes prevent replication loops."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-replicator-active-active.html
  - id: private-connectivity
    text: "MSK multi-VPC private connectivity uses PrivateLink, allows overlapping IP ranges and uses a cluster policy to authorize cross-account connectivity."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/aws-access-mult-vpc.html
  - id: connectivity-limits
    text: "MSK multi-VPC private connectivity works within one Region, requires IAM, TLS or SASL/SCRAM authentication and matching subnet counts and Availability Zone IDs."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/aws-access-mult-vpc.html
  - id: peering
    text: "VPC peering cannot connect VPCs with overlapping CIDRs, while PrivateLink exposes one service instead of the whole VPC."
    source: https://aws.amazon.com/blogs/big-data/connect-kafka-client-applications-securely-to-your-amazon-msk-cluster-from-different-vpcs-and-aws-accounts/
  - id: rack-awareness
    text: "Kafka consumers can reduce cross-AZ traffic by reading a nearby replica; configure client.rack and the broker RackAwareReplicaSelector to enable this behavior."
    source: https://aws.amazon.com/blogs/big-data/reduce-network-traffic-costs-of-your-amazon-msk-consumers-with-rack-awareness/
cards:
  - id: msk-047
    q: "An Amazon MSK topic has replication factor 3 and min.insync.replicas=3. Why can a rolling broker update interrupt writes?"
    a: "All three replicas are required. Set the minimum to 2 for three-way replication to tolerate one offline replica."
    facts: ["replica-layout"]
    trap: true
  - id: msk-048
    q: "An Amazon MSK producer must fail a write when fewer than two replicas acknowledge it. Which paired settings fit?"
    a: "acks=all and min.insync.replicas=2. The producer receives an exception if the required replicas do not acknowledge."
    facts: ["producer-acks"]
  - id: msk-051
    q: "Can Amazon MSK Replicator directly replicate between two MSK clusters owned by different AWS accounts?"
    a: "No. MSK-to-MSK replication requires both clusters in the same account."
    facts: ["same-account"]
    trap: true
  - id: msk-052
    q: "Two accounts need private client access to one Amazon MSK cluster, but their VPC CIDRs overlap. Which feature fits?"
    a: "Multi-VPC private connectivity through PrivateLink, authorized by a cluster policy. It supports overlapping ranges."
    facts: ["private-connectivity"]
  - id: msk-054
    q: "A Kafka migration to Amazon MSK uses MSK Replicator. Must all consumers move before any producer?"
    a: "No. Producers and consumers can move in any order, because Replicator synchronizes consumer offsets."
    facts: ["migration"]
    trap: true
  - id: msk-055
    q: "Amazon MSK consumers incur cross-AZ charges while a replica is local. Which paired settings enable nearby replica reads?"
    a: "Set client.rack on consumers and RackAwareReplicaSelector through replica.selector.class on brokers."
    facts: ["rack-awareness"]
  - id: msk-074
    q: "Consumers fail over to a standby Amazon MSK cluster in an active-passive design. What keeps them near their position, and can records repeat?"
    a: "Use the same consumer group ID with offset sync. Some records can be read again, so process them idempotently."
    facts: ["active-passive"]
  - id: msk-075
    q: "Two Amazon MSK clusters in different Regions both take writes and replicate to each other. Which topic naming does AWS recommend?"
    a: "Prefixed topic names. Each Region writes its local topic and the prefix avoids loops."
    facts: ["active-active"]
  - id: msk-076
    q: "An Amazon MSK cluster must serve clients in another account whose VPC CIDR overlaps the cluster's. Will VPC peering work?"
    a: "No. Use multi-VPC private connectivity (PrivateLink). Peering cannot join overlapping ranges."
    facts: ["peering", "private-connectivity"]
    trap: true
diagrams:
  - id: regional-replication
    title: Replicate within one account across Regions
    width: 800
    height: 180
    groups:
      - { label: Source Region, x: 15, y: 10, w: 300, h: 155, tone: mgmt, icon: group-region }
      - { label: Target Region, x: 485, y: 10, w: 300, h: 155, tone: mgmt, icon: group-region }
    nodes:
      - { id: source, label: Source MSK, x: 65, y: 60, w: 200, h: 72, tone: integration, icon: managed-streaming-for-apache-kafka }
      - { id: target, label: Target MSK, x: 535, y: 60, w: 200, h: 72, tone: integration, icon: managed-streaming-for-apache-kafka }
    edges:
      - { from: source, to: target, step: 1 }
    steps:
      - MSK Replicator asynchronously copies records and group offsets; the two MSK clusters share an AWS account.
    facts: [async, same-account]
---
Amazon MSK resilience combines replica placement, producer acknowledgements and clients that can reach surviving brokers. Regional data replication and cross-account client connectivity solve separate parts of the design.

### How it works

1. Spread replicas across three Availability Zones. With three replicas, a minimum of two in-sync replicas and `acks=all`, writes require the configured replica acknowledgements while tolerating one unavailable replica.
2. Give clients bootstrap addresses across AZs and leave broker CPU headroom for maintenance or failure.
3. Choose the appropriate boundary mechanism.

| Requirement | Mechanism | Boundary |
| --- | --- | --- |
| Copy data and offsets across Regions | MSK Replicator | MSK source and target share an account |
| Let another account access one cluster privately | Multi-VPC private connectivity | Same Region, with a cluster policy |
| Reduce consumer traffic across AZs | Nearby replica reads | Configure broker selector and client rack |

4. For multi-VPC connectivity, match subnet counts and AZ IDs. Overlapping address ranges are supported.
5. For disaster recovery choose a topology: active-passive keeps identical topic names and group IDs; active-active uses prefixed topics.
6. For migration, Replicator synchronizes offsets, so producers and consumers can move in any order.

### Exam cues

- If the question says writes fail during patching, think minimum in-sync replicas, because requiring every replica removes tolerance for an offline broker.
- If the question says overlapping CIDRs across accounts, think PrivateLink multi-VPC connectivity, because it avoids the requirement for distinct address ranges.
- If the question says regional disaster recovery, think Replicator, because it copies records and offsets across Regions asynchronously.

### Remember

- Three replicas with a minimum of two tolerate one offline replica.
- Keep `CPU User + CPU System` below 60 percent.
- MSK-to-MSK Replicator clusters must share an account.
- Multi-VPC private connectivity is within one Region and requires authentication.
- Cross-account MSK replication uses MirrorMaker 2.0.
- VPC peering needs non-overlapping CIDRs.

> **Trap:** Cross-account client access does not make cross-account MSK-to-MSK replication supported. Connectivity permissions and replication account restrictions are separate.
