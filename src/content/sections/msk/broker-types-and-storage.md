---
title: "Broker types and storage"
level: associate
order: 30
facts:
  - id: broker-choice
    text: "Standard brokers expose EBS storage management and more Kafka configuration choices; Express brokers let MSK manage storage and more broker settings."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/broker-instance-types.html
  - id: express-performance
    text: "Express storage expands automatically; AWS describes up to three times the throughput per broker and up to twenty times faster scaling compared with Standard brokers, depending on size."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-broker-types-express.html
  - id: storage-growth
    text: "Standard storage autoscaling uses a target disk utilization and a maximum capacity; a storage scaling action can occur only once per six hours and volumes cannot shrink."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-autoexpand.html
  - id: disk-alarm
    text: "AWS recommends a KafkaDataLogsDiskUsed alarm and action when disk utilization reaches 85 percent, such as expanding storage or reducing retention."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/bestpractices.html
  - id: disk-full
    text: "On supported Kafka versions, a Standard broker at 90 percent data disk use stops accepting produce and replication traffic; a partition rejects writes if all its in-sync replicas are on such brokers."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/cluster-alerts.html
  - id: tiering
    text: "Standard broker tiered storage keeps older data in a lower-cost tier without more brokers; it is set per topic, needs DELETE cleanup (no compaction) and cannot be re-enabled once disabled."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-tiered-storage.html
  - id: retention-layers
    text: "For tiered topics, local.retention.ms controls movement out of local storage and retention.ms controls removal from the cluster."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-default-configuration.html
  - id: partition-sizing
    text: "Standard partition recommendations depend on broker size and count leader and follower replicas; an overloaded cluster above the update maximum is blocked from configuration updates, smaller broker sizes and SCRAM secret associations."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/bestpractices.html
  - id: partition-recovery
    text: "Each partition needs its own leader election and replication after a broker fails or is maintained, so higher partition counts lengthen recovery."
    source: https://aws.amazon.com/blogs/big-data/amazon-msk-service-101-how-many-partitions-does-an-amazon-msk-topic-need/
  - id: reassignment
    text: "After adding Standard brokers, existing partitions can be moved to them with kafka-reassign-partitions.sh."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/bestpractices.html
  - id: capacity-choice
    text: "MSK Serverless suits applications needing capacity that scales up and down automatically."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/serverless.html
  - id: graviton
    text: "M7g and M8g brokers run on AWS Graviton processors, which AWS describes as offering better price performance."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/broker-instance-sizes.html
  - id: broker-count
    text: "You add brokers to an MSK cluster with the operation that raises the broker count, in a multiple of the number of Availability Zones; rebalancing the partitions is a separate step."
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-update-broker-count.html
cards:
  - id: msk-014
    q: "An Amazon MSK workload needs Kafka storage to expand without volume sizing. Which Provisioned broker type fits?"
    a: "Express brokers. MSK manages their storage and it expands automatically."
    facts: ["broker-choice", "express-performance"]
  - id: msk-015
    q: "An Amazon MSK Standard storage policy just expanded a volume. Can it expand again an hour later or shrink at night?"
    a: "Neither. Storage scaling actions are at least six hours apart and MSK volumes cannot shrink."
    facts: ["storage-growth"]
    trap: true
  - id: msk-016
    q: "Which metric should warn that Amazon MSK Standard broker storage needs attention, and what action threshold does AWS recommend?"
    a: "KafkaDataLogsDiskUsed, with action at 85 percent. Expand storage or reduce retained data."
    facts: ["disk-alarm"]
  - id: msk-017
    q: "Amazon MSK Standard needs a longer replay history without more brokers. Which storage feature fits?"
    a: "Tiered storage. Older data moves to a lower-cost storage tier."
    facts: ["tiering"]
  - id: msk-018
    q: "Which Amazon MSK tiered-topic settings distinguish local residence from total data lifetime?"
    a: "local.retention.ms controls local residence; retention.ms controls removal from the cluster."
    facts: ["retention-layers"]
  - id: msk-019
    q: "Can an Amazon MSK topic combine tiered storage with log compaction?"
    a: "No. Tiered topics must use DELETE cleanup."
    facts: ["tiering"]
    trap: true
  - id: msk-020
    q: "Amazon MSK counts 1,000 leader partitions and additional follower replicas on a broker. Can sizing ignore the followers?"
    a: "No. Standard partition recommendations count both leaders and followers."
    facts: ["partition-sizing"]
    trap: true
  - id: msk-021
    q: "New Amazon MSK Standard brokers have been added. What moves existing partitions onto them?"
    a: "Partition reassignment with kafka-reassign-partitions.sh."
    facts: ["reassignment"]
  - id: msk-022
    q: "An overloaded Amazon MSK Standard cluster exceeds the partition maximum for updates. Can it still downsize brokers?"
    a: "No. MSK blocks smaller broker sizes and certain other updates in that condition."
    facts: ["partition-sizing"]
    trap: true
  - id: msk-063
    q: "On a supported Kafka version, an Amazon MSK Standard broker reaches 90 percent data disk use. What happens to new produce requests sent to it?"
    a: "The broker stops accepting them and leadership moves to other in-sync replicas.\nWrites fail if every in-sync replica is on a protected broker."
    facts: ["disk-full"]
  - id: msk-083
    q: "A Provisioned Amazon MSK Standard cluster has a storage scaling policy, and its brokers now run out of CPU. Will the policy add brokers?"
    a: "No. The policy only grows storage.\n**Raise the broker count** yourself and reassign partitions, or choose a larger broker size."
    trap: true
    facts: [broker-count, storage-growth, reassignment]
---
Amazon MSK Provisioned separates broker compute from storage choices. Standard offers more configuration control; Express removes volume sizing. For Standard brokers, retention and partition placement also affect capacity planning.

### How it works

1. Choose the capacity model and the amount of configuration control needed.

| Option | Fits when | Operational consideration |
| --- | --- | --- |
| Standard Provisioned | Kafka settings and storage need explicit control | Size EBS and monitor disk usage |
| Express Provisioned | Managed storage and faster scaling matter | More settings are managed by MSK |
| Serverless | Capacity must scale up and down automatically | Broker sizing is managed by the service |

2. For Standard storage autoscaling, set target utilization and a maximum capacity. Leave room for the six-hour interval between expansion actions.
3. Use tiered storage for a longer history. Local retention governs the broker tier; total retention governs deletion from the cluster.
4. Size partitions including follower replicas. Too many partitions can block updates and lengthen recovery. Reassign existing partitions when expanding Standard broker capacity.

### Exam cues

- If the question says retain older Kafka data without more brokers, think tiered storage, because the lower-cost tier holds older records.
- If the question says no volume sizing, think Express, because MSK manages its storage.
- If the question says Standard scale-out left existing placement unchanged, think partition reassignment, because it moves partitions to the added brokers.
- If the question says broker CPU is high on a Provisioned cluster, think a manual change of broker count or size, because the scaling policy only expands storage.

### Remember

- Standard storage grows but cannot shrink; scaling actions are at least six hours apart.
- Act on `KafkaDataLogsDiskUsed` at 85 percent. Disk-full protection starts at 90 percent on supported versions.
- Express offers up to three times the throughput and twenty times faster scaling, depending on size.
- Tiered storage requires DELETE cleanup and cannot be re-enabled on a topic after disabling it.
- Graviton brokers (M7g, M8g) offer better price performance.

> **Trap:** Adding compute and extending retention solve different problems. Tiered storage extends history; it does not remove partition sizing requirements.
