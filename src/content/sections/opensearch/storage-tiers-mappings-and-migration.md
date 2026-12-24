---
title: Storage tiers, mappings and migration
level: associate
order: 15
facts:
  - id: tier-hot
    text: "Hot storage in OpenSearch Service is the instance store or Amazon EBS volume of each data node; it gives the fastest indexing and search."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/ultrawarm.html
  - id: tier-ultrawarm
    text: "UltraWarm nodes keep read-only indexes in Amazon S3 with a cache. The indexes stay searchable through the same APIs and Dashboards, at a much lower cost per GiB than hot storage."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/ultrawarm.html
  - id: tier-masters
    text: "UltraWarm needs dedicated master nodes and does not work with T2 or T3 data nodes."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/ultrawarm.html
  - id: tier-cold
    text: "Cold storage has the lowest storage cost for old indexes and no compute attached. To query a cold index, you first attach it to UltraWarm nodes again, so cold storage needs warm storage on the same domain."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/cold-storage.html
  - id: tier-ism
    text: "An Index State Management (ISM) policy can move an index from hot to UltraWarm to cold storage by age and delete it at the end."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/ism.html
  - id: tier-writable
    text: "The multi-tier architecture of OpenSearch 3.3 and later, on OpenSearch optimized instances, has a warm tier that accepts writes, but it does not support cold storage."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/multi-tier-storage.html
  - id: map-dynamic
    text: "With dynamic mapping, OpenSearch gives a new field a type from the first value that it receives, so documents with new fields can be indexed without a schema change."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/configure-client-docdb.html
  - id: map-static
    text: "Static mappings, set when the index is created, make indexing and queries more efficient than dynamic mappings."
    source: https://docs.aws.amazon.com/wellarchitected/latest/amazon-opensearch-service-lens/aosperf04-bp02.html
  - id: load-logstash
    text: "Logstash OSS can load data into an OpenSearch Service domain with the logstash-output-opensearch plugin, which supports basic authentication and IAM credentials."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/managedomains-logstash.html
  - id: move-snapshot
    text: "To migrate a self-managed OpenSearch or legacy Elasticsearch cluster, take an index snapshot, put it in Amazon S3 and restore it on an OpenSearch Service domain."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/migration.html
  - id: move-dms-target
    text: "AWS DMS can use OpenSearch Service as a target, for example to add search over data from a relational database."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Elasticsearch.html
  - id: move-dms-source
    text: "The AWS DMS list of source endpoints for data migration does not include Elasticsearch or OpenSearch."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Introduction.Sources.html
  - id: data-streams
    text: "A data stream suits append-only time-based data: it writes to its latest backing index, searches all of them, and an ISM policy can automate rollover."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/data-streams.html
cards:
  - id: opensearch-049
    q: "Logs in Amazon OpenSearch Service are searched daily for one week and only now and then for the next three months. How can the older logs cost less and stay searchable?"
    a: "Move the older indexes to UltraWarm. They become read-only, stay searchable and cost much less per GiB than hot storage.\nCold storage is cheaper, but its indexes cannot be queried in place."
    facts: [tier-ultrawarm, tier-cold]
  - id: opensearch-050
    q: "An auditor needs to search logs that sit in the cold storage of an Amazon OpenSearch Service domain. Can the query run right away?"
    a: "No. The cold index must first be attached to UltraWarm nodes, and then it can be queried.\nThis is why cold storage needs warm storage on the same domain."
    trap: true
    facts: [tier-cold]
  - id: opensearch-051
    q: "How can Amazon OpenSearch Service move log indexes to cheaper storage as they age, and delete them at the end, without a script?"
    a: "Attach an Index State Management (ISM) policy. Its states can move an index from hot to warm to cold by age and then delete it."
    facts: [tier-ism]
  - id: opensearch-052
    q: "A small Amazon OpenSearch Service domain has T3 data nodes and no dedicated master nodes. What must change before it can use UltraWarm?"
    a: "Add dedicated master nodes and move the data nodes off the T3 family.\nCold storage has the same needs, because it requires warm storage on the domain."
    facts: [tier-masters, tier-cold]
  - id: opensearch-053
    q: "A company moves a self-managed Elasticsearch cluster to Amazon OpenSearch Service. Is AWS DMS the tool for the existing indexes?"
    a: "No. DMS supports OpenSearch Service as a target, but its source list has no Elasticsearch.\nTake an index snapshot, store it in S3 and restore it on the new domain."
    trap: true
    facts: [move-snapshot, move-dms-source, move-dms-target]
  - id: opensearch-054
    q: "JSON events get new fields often and must be searchable in Amazon OpenSearch Service without a schema change. Which feature helps, and what is the cost?"
    a: "Dynamic mapping, which gives each new field a type from the first value received.\nStatic mappings are more efficient, so use them for the fields that you know."
    facts: [map-dynamic, map-static]
  - id: opensearch-055
    q: "A company already ships logs with Logstash and wants to replace its own cluster with Amazon OpenSearch Service. Must it replace Logstash too?"
    a: "No. Logstash OSS with the `logstash-output-opensearch` plugin can write to the domain, with basic authentication or IAM credentials."
    facts: [load-logstash]
  - id: opensearch-027
    q: "Old indexes in an Amazon OpenSearch Service domain are needed only for rare audits, and no compute should be paid for them meanwhile. Which tier fits?"
    a: "**Cold storage**.\nIt has no compute attached. Attach the data to UltraWarm nodes when you need to query it."
    facts: [tier-cold]
---
An OpenSearch Service domain can keep new indexes on fast storage and old ones on cheaper tiers. The same planning covers how fields get their types and how data from an older cluster arrives.

### How it works

1. New documents go to an index in hot storage. The mapping gives each field a type, either set in advance or taken from the first value.
2. An Index State Management policy moves the index as it ages. For append-only logs, a data stream with such a policy also automates rollover to a new backing index.
3. UltraWarm serves searches from Amazon S3 through a cache. A cold index waits detached until someone needs it.
4. An existing cluster arrives as an index snapshot in S3 that the new domain restores.

| Tier | Writes | Search | Fits |
|---|---|---|---|
| Hot | Yes | Fastest | Current data |
| UltraWarm | Read-only | Yes, same APIs | Older logs that are still searched |
| Cold | No | After it is attached to UltraWarm | Rare research, compliance copies |
| Multi-tier warm (OpenSearch 3.3 and later) | Yes | Yes | Warm data that still changes |

### Exam cues

- If the question says older logs must stay searchable at a lower cost, think UltraWarm, because cold indexes cannot be queried in place.
- If the question says lowest cost for logs that are almost never searched, think cold storage, because it costs less than the other tiers.
- If the question says automate the moves and the deletion, think Index State Management.
- If the question says migrate an Elasticsearch cluster, think snapshot and restore through S3, because AWS DMS has no such source.
- If the question says documents with changing fields, think dynamic mapping.

### Remember

- Order of the tiers: hot, UltraWarm, cold. Cold storage needs warm storage.
- UltraWarm and cold storage need dedicated master nodes.
- UltraWarm indexes are read-only until they return to hot storage.

> **Trap:** Cold storage is not only a cheaper UltraWarm. A cold index answers no query until it is attached to UltraWarm nodes again.
