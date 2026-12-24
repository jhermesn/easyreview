---
title: Shards, sizing and access control
level: associate
order: 40
facts:
  - id: shard-count-fixed
    text: "The number of primary shards of an existing OpenSearch index cannot easily be changed, so decide it before indexing; reindexing is how you resize shards that grow too large."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/bp-sharding.html
  - id: replica-setting
    text: "Each replica is a full copy of the primary shards, and number_of_replicas can be updated on an existing index."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/bp-storage.html
  - id: split-clone
    text: "OpenSearch Service domains support the _split and _clone index APIs, after the source index is first made read-only."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/supported-operations.html
  - id: shard-size
    text: "Aim for shards of 10 to 30 GiB when search latency matters and 30 to 50 GiB for write-heavy logs; very large shards hamper recovery, and too many small ones waste CPU and memory."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/bp-sharding.html
  - id: storage-formula
    text: "Minimum storage is about source data x (1 + replicas) x 1.45, which covers indexing overhead and space reserved by Linux and OpenSearch Service."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/bp-storage.html
  - id: fgac-levels
    text: "The domain access policy accepts or rejects requests at the edge; fine-grained access control then authenticates IAM or internal users and applies roles with index, document and field permissions."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/fgac.html
  - id: fgac-prereqs
    text: "Fine-grained access control requires HTTPS for all traffic, encryption at rest and node-to-node encryption, and it cannot be disabled once enabled."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/fgac.html
  - id: ism-actions
    text: "An ISM policy can also make an index read-only, lower its replica count and send a notification when an index reaches a state, such as before deletion."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/ism.html
  - id: shard-formula
    text: "The approximate number of primary shards is (source data + room to grow) x 1.1 / target shard size."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/bp-sharding.html
  - id: kms-at-rest
    text: "Encryption of data at rest uses KMS keys and covers all indexes, OpenSearch logs, swap files and automated snapshots; it does not cover manual snapshots or logs published to CloudWatch."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/encryption-at-rest.html
  - id: ism-template
    text: The ism_template field of an ISM policy attaches the policy automatically to each new index whose name matches its pattern.
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/ism.html
cards:
  - id: opensearch-022
    q: "An existing Amazon OpenSearch Service index has too few primary shards. Can you raise the number with a settings update?"
    a: "No. The primary count is set for the index. Write the data to a new index, for example by reindexing or with `_split`.\nReplicas are different: `number_of_replicas` can be updated."
    trap: true
    facts: [shard-count-fixed, split-clone, replica-setting]
  - id: opensearch-023
    q: "What shard size should you aim for in an Amazon OpenSearch Service log analytics index with heavy writes?"
    a: "About **30 to 50 GiB**.\nFor workloads where search latency matters most, aim for 10 to 30 GiB."
    facts: [shard-size]
  - id: opensearch-024
    q: "An Amazon OpenSearch Service domain has thousands of tiny shards and runs short of memory. Does adding more shards help?"
    a: "No. Each shard uses CPU and memory, so use fewer, larger shards.\nVery large shards have the opposite risk: slow and difficult recovery."
    trap: true
    facts: [shard-size]
  - id: opensearch-025
    q: "You must store 100 GiB of source data in an Amazon OpenSearch Service domain with one replica. About how much hot storage is the minimum?"
    a: "About **290 GiB**: 100 x 2 x 1.45.\nThe factor covers index overhead and reserved space."
    facts: [storage-formula]
  - id: opensearch-029
    q: "Two teams share one Amazon OpenSearch Service domain, and each must see only some documents and fields of an index. Is a domain access policy enough?"
    a: "No. Use **fine-grained access control**.\nIts roles set document and field permissions; the domain policy only allows or denies requests at the edge."
    trap: true
    facts: [fgac-levels]
  - id: opensearch-030
    q: "What must be in place to enable fine-grained access control on an Amazon OpenSearch Service domain?"
    a: "HTTPS for all traffic, encryption at rest and node-to-node encryption.\nOnce enabled, it cannot be disabled."
    facts: [fgac-prereqs]
  - id: opensearch-061
    q: "An index in Amazon OpenSearch Service will hold 270 GiB of source data with growth included, and the target shard size is 30 GiB. About how many primary shards does it need?"
    a: "About **10**: 270 x 1.1 / 30 = 9.9.\nThe factor 1.1 covers the indexing overhead."
    facts: [shard-formula]
  - id: opensearch-062
    q: "An Amazon OpenSearch Service domain encrypts data at rest with a KMS key. Are its manual snapshots in your S3 bucket covered by that setting?"
    a: "No. The setting covers indexes, logs, swap files and **automated** snapshots.\nUse server-side encryption on the bucket for manual snapshots."
    trap: true
    facts: [kms-at-rest]
  - id: opensearch-063
    q: "Older indexes in Amazon OpenSearch Service get no more writes and can be loaded again if lost. How can their disk use shrink automatically after a week?"
    a: "An **ISM policy** that lowers the replica count at that age.\nFewer copies save space but give less protection against a node failure."
    facts: [ism-actions, replica-setting]
  - id: opensearch-105
    q: "A new log index is created every day in Amazon OpenSearch Service. How does each one get the right Index State Management policy without a manual step?"
    a: "Set the **`ism_template`** field in the policy with an index pattern.\n- Matching new indexes get the policy when they are created."
    facts: [ism-template]
---
An OpenSearch index is cut into shards spread across data nodes. Shard count and size drive performance, replicas and overhead drive storage, and fine-grained access control decides who sees what inside an index.

### How it works

1. Choose the primary shard count before indexing. Replicas, which are copies of the primaries, can be changed later.
2. Size storage from the source data, the replicas and the overhead.
3. An Index State Management (ISM) policy can set an aging index read-only, lower its replica count or send a notification.
4. A request passes the network and the domain access policy, then fine-grained access control checks its roles.

### Exam cues

- If the question says change the number of primary shards, think a new index, because the count of an existing index cannot easily change.
- If the question says many small shards and memory pressure, think fewer, larger shards.
- If the question says restrict documents or fields, think fine-grained access control, because a domain policy does not look inside an index.
- If the question says encrypt an OpenSearch Service domain at rest with a key you control, think KMS encryption at rest, because it covers the indexes, the logs and the automated snapshots.

### Remember

- Shards: 10 to 30 GiB for search latency, 30 to 50 GiB for logs.
- `ism_template` attaches a policy to new indexes by name pattern.
- Minimum storage: source x (1 + replicas) x 1.45.
- Fine-grained access control needs HTTPS and both encryptions.
- Primary shards: (source + growth) x 1.1 / shard size.

> **Trap:** A domain access policy that allows a request does not decide which documents or fields come back. That is the job of fine-grained access control roles.
