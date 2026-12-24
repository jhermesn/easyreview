---
title: "Replication, snapshots and rollups"
level: associate
order: 35
facts:
  - id: ccr
    text: "Cross-cluster replication copies indexes with their mappings and metadata between OpenSearch Service domains, for disaster recovery or to bring data closer to distant users."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/replication.html
  - id: ccr-passive
    text: "Cross-cluster replication is active-passive: the follower index pulls data from the leader index."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/replication.html
  - id: ccr-writes
    text: "With cross-cluster replication, applications write only to the leader domain but can read from either domain."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/bp.html
  - id: ccr-needs
    text: "Both domains need fine-grained access control and node-to-node encryption, and the replicated indexes must be in hot storage."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/replication.html
  - id: ccr-delete
    text: "Deleting an index on the leader domain does not delete the index on the follower domain."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/replication.html
  - id: remote-reindex
    text: "Remote reindex copies an index into a domain from another OpenSearch Service domain or from a self-managed OpenSearch or Elasticsearch cluster, for example in a migration."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/remote-reindex.html
  - id: snap-auto
    text: "Domains on OpenSearch, or on Elasticsearch 5.3 or later, take hourly automated snapshots and keep them for 14 days at no extra charge; they serve only to recover the cluster."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/managedomains-snapshots.html
  - id: snap-manual
    text: "You start manual snapshots yourself; they go to your own S3 bucket at S3 prices and can restore a domain or move data to another cluster."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/managedomains-snapshots.html
  - id: blue-green
    text: "Many domain changes run as a blue/green deployment: the service copies the domain to a new environment, moves the data and switches over with no data loss and little downtime."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/managedomains-configuration-changes.html
  - id: blue-green-when
    text: "A new instance type, a version upgrade or turning on fine-grained access control usually causes a blue/green deployment; a new access policy or data node count usually does not."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/managedomains-configuration-changes.html
  - id: rollup
    text: "An index rollup job writes a new index with only the chosen fields, aggregated into coarser time buckets, so months or years of history need far less storage."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/rollup.html
  - id: transform
    text: "An index transform job writes a summarized view of an index, grouped and aggregated by the fields you choose, for a different kind of analysis."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/transforms.html
  - id: standby-one-region
    text: "Multi-AZ with Standby spreads a domain over three Availability Zones of a Region. Each zone has a full copy of the data, and one zone is the standby."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/managedomains-multiaz.html#managedomains-za-standby
cards:
  - id: opensearch-064
    q: "A search application on Amazon OpenSearch Service must keep a copy of its indexes in a second Region, always close to the current data. Which feature fits?"
    a: "**Cross-cluster replication** to a domain in the second Region.\nThe follower index pulls changes from the leader. A snapshot is a copy of one moment."
    facts: [ccr, ccr-passive]
  - id: opensearch-065
    q: "With Amazon OpenSearch Service cross-cluster replication, can an application write to the follower index?"
    a: "No. The model is **active-passive**, so only the leader index takes writes.\nThe follower index serves reads near its users."
    trap: true
    facts: [ccr-writes, ccr-passive, ccr]
  - id: opensearch-066
    q: "What must both Amazon OpenSearch Service domains have before cross-cluster replication can start?"
    a: "**Fine-grained access control** and **node-to-node encryption**.\nThe indexes must also be in hot storage, not in UltraWarm or cold storage."
    facts: [ccr-needs]
  - id: opensearch-067
    q: "You want to copy one index once from an old Amazon OpenSearch Service domain into a new one. Which feature does it without ongoing replication?"
    a: "**Remote reindex**.\nThe new domain reads the index from the old one. It also accepts a self-managed cluster as the source."
    facts: [remote-reindex]
  - id: opensearch-068
    q: "A team wants to load an automated snapshot of one Amazon OpenSearch Service domain into another domain. Why does it need a different kind of snapshot?"
    a: "Automated snapshots serve only to recover the cluster.\nTake a **manual snapshot** to your own S3 bucket to move data to another cluster."
    trap: true
    facts: [snap-auto, snap-manual]
  - id: opensearch-069
    q: "What does Amazon OpenSearch Service do when you change the instance type of a running domain?"
    a: "It usually runs a **blue/green deployment**.\nIt builds a new environment, moves the data and switches over with no data loss and little downtime."
    facts: [blue-green, blue-green-when]
  - id: opensearch-070
    q: "Analysts need only hourly averages for metrics older than three months in Amazon OpenSearch Service, and storage cost must fall. What do you set up?"
    a: "An **index rollup** job, and then delete the old detailed indexes.\nThe rollup keeps the chosen fields in coarser time buckets."
    facts: [rollup]
  - id: opensearch-071
    q: "An Amazon OpenSearch Service index has one document per order, and analysts want one summary per customer. Rollup or transform?"
    a: "An **index transform**, grouped by customer.\nA rollup reduces the time detail of old data. A transform builds a new view around any chosen field."
    facts: [transform, rollup]
  - id: opensearch-107
    q: "An OpenSearch Service domain uses Multi-AZ with Standby. Is it protected if the whole Region fails?"
    a: "No. All three Availability Zones are in one Region.\nReplicate the indexes to a domain in another Region with cross-cluster replication, or restore a manual snapshot there."
    trap: true
    facts: [standby-one-region, ccr, snap-manual]
---
An OpenSearch Service domain holds data that you may need to copy, restore or shrink. The service has a separate feature for each of these jobs.

### How it works

1. The service takes automated snapshots of the domain every hour.
2. For a copy that stays current, you connect two domains, and a follower index pulls changes from its leader index.
3. For a copy made once, you use remote reindex or a manual snapshot in your own S3 bucket.
4. For old data that needs less detail, a rollup or transform job writes a smaller summary index on a schedule.
5. When you change the domain itself, the service often builds a new environment, moves the data and switches over.

| Need | Feature |
|---|---|
| Recover the same domain | Automated snapshot |
| Move data or keep your own backup | Manual snapshot in S3 |
| Copy an index on request | Remote reindex |
| Current copy in another domain or Region | Cross-cluster replication |
| Old time-based data with less detail | Index rollup |
| New summary grouped by a field | Index transform |

### Exam cues

- If the question says a current copy of an index in another Region, think cross-cluster replication, because the follower keeps pulling changes from the leader.
- If the question says move data to another domain with a snapshot, think a manual snapshot, because automated snapshots only recover the cluster.
- If the question says copy an index once from an older cluster, think remote reindex, because the new domain reads it directly.
- If the question says keep years of metrics at lower cost with less detail, think index rollup, because it stores aggregates in coarser time buckets.
- If the question says change instance types with little downtime, think the built-in blue/green deployment, because the service moves the data to a new environment before it switches.

### Remember

- Automated snapshots: hourly, kept 14 days, no extra charge.
- Replication is active-passive and needs fine-grained access control and node-to-node encryption.
- A delete on the leader does not reach the follower.
- Multi-AZ with Standby protects against the loss of a zone, not of a Region.

> **Trap:** A rollup writes a new index next to the detailed one. Storage cost falls only after you remove the old detail, for example with an Index State Management policy.
