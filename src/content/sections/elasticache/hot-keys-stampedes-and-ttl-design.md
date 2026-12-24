---
title: Hot keys, stampedes and TTL design
level: professional
order: 50
facts:
  - id: stampede
    text: "The thundering herd, or cache stampede, happens when many processes request the same key, all miss, and each runs the same database query in parallel; TTL expiry and a new empty node can cause it."
    source: https://aws.amazon.com/caching/best-practices/
  - id: ttl-jitter
    text: "The same TTL on many keys can make them expire in the same window; adding randomness to the TTL spreads the expiry."
    source: https://aws.amazon.com/caching/best-practices/
  - id: coalescing
    text: "With single-flight loading, one thread fetches an expired cache entry while the other threads that want it wait for that result, so the source gets one call."
    source: https://aws.amazon.com/blogs/security/caching-kms-data-keys-in-multi-thread-environments-per-tenant-encryption-for-event-driven-systems-at-scale/
  - id: soft-ttl
    text: "A cache can have a second, longer limit for old data: with stale-if-error, CloudFront refreshes after max-age but may return the expired object for a further set time if the origin is down."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html
  - id: stale-on-error
    text: "An application cache can also serve old data on failure: the Secrets Manager Java cache refreshes a secret after its TTL and returns the stale copy if that refresh fails."
    source: https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets_cache-java-ref_SecretCacheConfiguration.html
  - id: negative-cache
    text: "A negative cache entry records that a request returned no items, and it can have a TTL of its own, different from the one for normal entries."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/dynamodb-elasticache-integration/design.html
  - id: cache-outage
    text: "When the cache is unavailable, the application should carry on as if every read were a cache miss, so all of those reads go to the database."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/dynamodb-elasticache-integration/design.html
  - id: throttle-source
    text: "Throttling accepts requests up to a defined rate and rejects the excess, so a workload keeps processing the volume it supports during a spike."
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp02.html
  - id: local-cache
    text: "Client-side caches held separately by many clients drift out of sync, so one can return a value that another has already updated; a shared remote cache avoids this."
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/perf03-bp05.html
  - id: hot-slot
    text: "Uneven requests per slot create a hot slot; ElastiCache Serverless supports up to 30,000 ECPUs per second on one slot, or 90,000 with read from replica, for simple GET and SET."
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/wwe-troubleshooting.html
  - id: replicate-hot-keys
    text: "Hot keys can hurt the node that holds them; replicating them across nodes spreads access, and the client must handle the copies."
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/PerformanceEfficiencyPillar.html
  - id: default-policy
    text: "ElastiCache for Valkey and Redis OSS defaults to volatile-lru, which evicts the least recently used keys among those with a TTL."
    source: https://aws.amazon.com/caching/best-practices/
  - id: evictions-size
    text: "Evictions usually mean the cache needs a larger node or more nodes, unless it is deliberately used as an LRU cache."
    source: https://aws.amazon.com/caching/best-practices/
  - id: serverless-ramp
    text: "A rise in traffic faster than ElastiCache Serverless scales can raise latency or throttle requests; it can typically double its supported request rate in 10 to 12 minutes."
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/wwe-troubleshooting.html
cards:
  - id: elasticache-051
    q: "A very popular ElastiCache entry expires and hundreds of requests run the same expensive database query at once. What change in the application stops this?"
    a: "**Request coalescing**, or single-flight loading: one request rebuilds the entry.\nThe others wait for it instead of all querying the database."
    facts: [stampede, coalescing]
  - id: elasticache-052
    q: "Keys loaded into ElastiCache by one batch job all have a one-hour TTL, and the database spikes every hour. What is the smallest fix?"
    a: "Add **random jitter** to the TTL.\nThe keys then expire at different moments."
    facts: [ttl-jitter, stampede]
  - id: elasticache-053
    q: "An application reads through ElastiCache from a database that sometimes stops responding. It can tolerate slightly old data. How should expiry work?"
    a: "With **two limits**: refresh after the first, and serve the old value until the second if the database fails.\nThese are often called a soft and a hard TTL."
    facts: [soft-ttl, stale-on-error]
  - id: elasticache-054
    q: "Many requests ask for IDs that do not exist, and each one misses ElastiCache and reaches the database. What should the application do?"
    a: "Cache the empty result, with a TTL of its own.\nThis is a negative cache."
    facts: [negative-cache]
  - id: elasticache-055
    q: "One key receives most of the reads of an ElastiCache cluster mode enabled cache. Will adding shards alone solve it?"
    a: "No. The load is on the slot that holds that key.\nRead from replicas, or keep copies of the key that the client spreads reads across."
    trap: true
    facts: [hot-slot, replicate-hot-keys]
  - id: elasticache-056
    q: "An ElastiCache Serverless cache throttles GETs on a few very popular keys while total traffic is modest. Which client setting raises the ceiling for those reads?"
    a: "**Read from replica**.\nThe per-slot limit for simple commands rises from 30,000 to 90,000 ECPUs per second."
    facts: [hot-slot]
  - id: elasticache-057
    q: "An ElastiCache for Valkey cluster with the default eviction policy is full of keys written without a TTL. Will those keys be evicted?"
    a: "No. The default `volatile-lru` evicts only keys that have a TTL.\nSet TTLs, or pick an `allkeys` policy."
    trap: true
    facts: [default-policy]
  - id: elasticache-058
    q: "An ElastiCache cache used to keep query results shows steady evictions and many misses. What does this usually point to?"
    a: "Not enough memory for the working set.\nUse a larger node type or add nodes, unless LRU eviction is intended."
    facts: [evictions-size]
  - id: elasticache-059
    q: "If an ElastiCache cache fails, an application sends every read to its database, which cannot take that load. What should the design add?"
    a: "A limit on what reaches the database: **throttling** at a rate the database can take.\nExcess requests are rejected, so the database keeps serving the rest."
    facts: [cache-outage, throttle-source]
  - id: elasticache-060
    q: "A sale will multiply traffic to ElastiCache Serverless within a minute. Is automatic scaling enough on its own?"
    a: "Maybe not. It can take 10 to 12 minutes to double the request rate.\nExpect latency or throttling if the jump is faster."
    trap: true
    facts: [serverless-ramp]
---
A cache protects a database only while it answers. The hard cases are many misses at once, one key with too much traffic, a full memory and a cache that is gone. Design each key's lifetime with those cases in mind.

### How it works

1. The application reads the cache first and loads from the database on a miss.
2. Each entry gets a TTL that matches how old the data may be, with some randomness.
3. On a miss for a popular key, one request rebuilds it.
4. When memory fills, the eviction policy picks what leaves.

| Problem | Remedy |
|---|---|
| Many keys expire together | TTL jitter |
| One popular key expires | Request coalescing |
| Source slow or down | Serve the old copy up to a second, longer limit |
| Missing items asked again and again | Negative cache |
| One key too hot | Replica reads, copies of the key, a local cache |
| Cache lost | Warm it before use, cap database traffic |

A local cache takes load off a hot key, but servers can then disagree for a while. Keep its TTL short.

### Exam cues

- If the question says database spikes at regular intervals, think TTL jitter, because keys are expiring together.
- If the question says one shard is busy and the others are idle, think hot key, because resharding does not divide one key.
- If the question says evictions and poor hit rate, think more memory, because the data does not fit.

### Remember

- Serverless slot limit: 30,000 ECPUs per second, 90,000 with replica reads.
- Default policy: `volatile-lru`, only keys with a TTL.
- Serverless can take 10 to 12 minutes to double.
- Plan what the database sees when the cache is empty.

> **Trap:** More shards spread many keys. They do not split the traffic of a single hot key.
