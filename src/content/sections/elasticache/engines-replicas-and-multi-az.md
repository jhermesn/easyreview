---
title: Engines, replicas, and Multi-AZ
level: associate
order: 10
facts:
  - id: same-region
    text: All nodes and shards in an ElastiCache cluster reside in the same AWS Region.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.Components.html
  - id: manual-promotion
    text: Manual replica promotion applies to cluster mode disabled replication groups and requires disabling Multi-AZ automatic failover.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Replication.PromoteReplica.html
  - id: no-replica-loss
    text: Without Multi-AZ or replicas, a failed ElastiCache primary is replaced by an empty primary unless a snapshot is restored.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/AutoFailover.html
  - id: write-through
    text: With write-through caching, the application updates the cache when it writes the database.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html#Strategies.WriteThrough
  - id: write-unused
    text: Write-through can fill cache space with entries that are never read.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/dynamodb-elasticache-integration/cache-write.html
  - id: invalidation-race
    text: A concurrent cache miss can repopulate an invalidated entry with an old value read from a lagging database replica.
    source: https://aws.amazon.com/blogs/database/implement-a-correctness-safe-bloom-filter-lookup-with-amazon-elasticache-for-valkey-and-amazon-aurora-postgresql/
  - id: invalidation-failure
    text: A missed cache invalidation after a database commit can leave an old value available to readers.
    source: https://aws.amazon.com/blogs/database/implement-a-correctness-safe-bloom-filter-lookup-with-amazon-elasticache-for-valkey-and-amazon-aurora-postgresql/
  - id: encryption
    text: ElastiCache for Redis OSS supports encryption in transit and encryption of data on disk at rest.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/encryption.html
  - id: service
    text: ElastiCache provides managed in-memory caches and data stores using Valkey, Redis OSS, or Memcached.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html
  - id: serverless
    text: ElastiCache Serverless manages cache capacity without customers provisioning or configuring cache nodes.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html
  - id: shards
    text: Valkey and Redis OSS cluster mode enabled partitions data across shards, each with a read/write primary and optional read-only replicas.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Clusters.html
  - id: memcached
    text: Node-based Memcached partitions data across nodes rather than replicating data between them.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/disaster-recovery-resiliency.html
  - id: cache-aside
    text: Application code implements lazy loading by checking the cache first and, when a value is absent or expired, reading the database and populating the cache.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html#Strategies.LazyLoading
  - id: stale
    text: Lazy-loaded cache values can become stale after database changes; write-through updates or time to live can address stale data.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html
  - id: ttl
    text: A time to live sets how long a cached value remains valid before expiration.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html
  - id: multi-az
    text: Multi-AZ distributes replicas across Availability Zones and enables automatic failover, requiring a replica in a different Zone.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/AutoFailover.html
  - id: promotion
    text: On primary failure, ElastiCache promotes the replica with the least replication lag and updates the primary endpoint DNS.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/AutoFailover.html
  - id: ha-default
    text: Cluster mode enabled has Multi-AZ enabled by default and requires automatic failover.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/AutoFailover.html
  - id: loss
    text: Without durability enabled, asynchronous replica lag can cause data loss when a primary fails.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/AutoFailover.html
  - id: endpoints
    text: Cluster mode disabled uses the primary endpoint for writes and the reader endpoint to spread connections among replicas.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Endpoints.html
  - id: configuration-endpoint
    text: Cluster mode enabled uses its configuration endpoint with a cluster-aware Valkey or Redis OSS client.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Endpoints.html
  - id: vertical
    text: Changing to a larger Valkey or Redis OSS node type increases per-node read and write capacity.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/redis-cluster-vertical-scaling.html
  - id: autoscale
    text: ElastiCache Auto Scaling can adjust shards or replicas in supported cluster mode enabled Valkey and Redis OSS configurations.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/AutoScaling.html
  - id: autoscale-global
    text: ElastiCache Auto Scaling is not supported for Global Datastore clusters.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/AutoScaling.html
  - id: snapshots
    text: Valkey, Redis OSS, and Serverless Memcached support backups containing cache data and metadata, stored as snapshots in Amazon S3; node-based Memcached does not support backups.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/backups.html
  - id: restore
    text: Restoring an ElastiCache backup creates and populates a new cache.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/backups.html
  - id: auth
    text: Node-based Valkey and Redis OSS AUTH tokens require encryption in transit.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/auth.html
  - id: rbac
    text: Role-based access control assigns command and key access permissions to users organized in user groups.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Clusters.RBAC.html
  - id: log-delivery
    text: Supported node-based Valkey and Redis OSS versions can deliver slow and engine logs to CloudWatch Logs or Data Firehose; serverless caches do not support this log delivery.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Log_Delivery.html
  - id: subnets
    text: Node-based caches in a VPC use a subnet group for subnet and IP placement; Serverless takes subnet IDs directly.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/SubnetGroups.html
  - id: durability-date
    text: AWS announced ElastiCache durability for Valkey 9.0 and later in June 2026.
    source: https://aws.amazon.com/about-aws/whats-new/2026/06/durability-amazon-elasticache/
  - id: durable-sync
    text: Durable synchronous writes are persisted across at least two Availability Zones in a transactional log before acknowledging the client.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/durability.html
  - id: durable-async
    text: Durable asynchronous writes acknowledge before log persistence and can lose up to 10 seconds of uncommitted data on failure.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/durability.html
  - id: durable-scope
    text: Durability requires node-based Valkey 9.0 or later with cluster mode enabled and Multi-AZ with at least one replica per shard.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Durability.Limitations.html
  - id: durable-exclusions
    text: Durability is not supported with ElastiCache Serverless or Global Datastores.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Durability.Limitations.html
  - id: iam-auth
    text: "ElastiCache for Valkey or Redis OSS version 7 or later can authenticate connections with IAM identities instead of passwords."
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/auth-iam.html#auth-iam-overview
  - id: iam-token-expiry
    text: ElastiCache IAM authentication tokens are valid for 15 minutes.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/auth-iam.html#auth-iam-limits
  - id: iam-connection-expiry
    text: An IAM-authenticated ElastiCache connection disconnects after 12 hours unless renewed with a fresh token.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/auth-iam.html#auth-iam-limits
  - id: iam-transaction-reauth
    text: An IAM-authenticated ElastiCache connection can run data commands in MULTI/EXEC blocks, but cannot reauthenticate inside them.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/auth-iam.html#auth-iam-limits
  - id: auth-password
    text: Valkey and Redis OSS AUTH can require clients to supply a password before running commands.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/auth.html
  - id: redis-aof-unsupported
    text: "ElastiCache does not support the appendonly and appendfsync parameters for Redis OSS 2.8.22 and later."
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/engine-versions.html
  - id: rds-multi-az
    text: "For an RDS Multi-AZ DB instance deployment, RDS automatically switches to a standby in another Availability Zone after a qualifying outage."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html
  - id: redis-online-down
    text: "Supported ElastiCache Redis OSS clusters can scale down online while serving requests."
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/redis-cluster-vertical-scaling.html
diagrams:
  - id: elasticache-multi-az
    title: A replica in another Availability Zone can become primary
    width: 800
    height: 240
    groups:
      - label: Availability Zone A
        x: 280
        y: 20
        w: 220
        h: 200
        tone: database
      - label: Availability Zone B
        x: 550
        y: 20
        w: 220
        h: 200
        tone: database
    nodes:
      - id: app
        label: Application
        icon: res-client
        tone: user
        x: 20
        y: 75
        w: 180
        h: 86
      - id: primary
        label: Primary
        icon: elasticache
        tone: database
        x: 300
        y: 75
        w: 180
        h: 86
      - id: replica
        label: Read replica
        icon: elasticache
        tone: database
        x: 570
        y: 75
        w: 180
        h: 86
    edges:
      - from: app
        to: primary
        step: 1
      - from: primary
        to: replica
        step: 2
    steps:
      - The application sends writes to the primary endpoint.
      - The primary replicates to the read replica; Multi-AZ can promote a replica on failure.
cards:
  - id: elasticache-043
    q: How does write-through caching keep an Amazon ElastiCache entry current when an application changes a database record?
    a: The application updates the cache as part of the write. Entries that are never read can still consume space.
    facts: [write-through, write-unused]
  - id: elasticache-044
    q: What can happen if an application commits a database update but fails to invalidate its Amazon ElastiCache entry?
    a: Readers can receive the old cached value until it is corrected or expires.
    facts: [invalidation-failure, ttl]
  - id: elasticache-045
    q: What happens when an Amazon ElastiCache primary without replicas fails and no snapshot is restored?
    a: The replacement primary starts empty.
    facts: [no-replica-loss]
  - id: elasticache-046
    q: Can a node-based Amazon ElastiCache cluster have shards in different AWS Regions?
    a: No. Its shards and nodes reside in one Region.
    facts: [same-region]
  - id: elasticache-047
    q: Can Amazon ElastiCache for Redis OSS protect cached data in transit and data stored on disk?
    a: Yes. It supports encryption in transit and at rest.
    facts: [encryption]
  - id: elasticache-001
    q: How does a node-based ElastiCache Valkey or Redis OSS deployment survive a primary node or Availability Zone failure?
    a: Use replicas across Zones with Multi-AZ automatic failover. ElastiCache promotes the least-lagging replica and updates primary-endpoint DNS. Without durability, replication lag can cause data loss.
    facts:
      - multi-az
      - promotion
      - loss
  - id: elasticache-003
    q: A relational database repeats expensive reads for unchanged results. How can an application use ElastiCache to reduce those reads?
    a: "Use lazy loading, also called cache-aside: check the cache, query the database on a miss, then cache the result. Plan updates or expiration to handle stale values."
    facts:
      - cache-aside
      - stale
  - id: elasticache-004
    q: An ElastiCache Valkey workload needs more write capacity across multiple data partitions. Should it add only read replicas?
    a: No. Use cluster mode enabled and add shards to partition data. Replicas within a shard serve reads; a larger node type is another capacity option.
    trap: true
    facts:
      - shards
      - vertical
  - id: elasticache-005
    q: Does every ElastiCache Memcached deployment lack backup support?
    a: No. Serverless Memcached supports snapshots. Node-based Memcached does not support snapshot backup and restore.
    trap: true
    facts:
      - snapshots
  - id: elasticache-006
    q: Which connection endpoints should an application use for node-based ElastiCache Valkey or Redis OSS?
    a: With cluster mode disabled, use primary for writes and reader for replica connections. With cluster mode enabled, use the configuration endpoint and a cluster-aware client.
    facts:
      - endpoints
      - configuration-endpoint
  - id: elasticache-007
    q: A team needs node-based ElastiCache clients restricted to specific commands and keys. Which feature fits?
    a: Role-based access control with users and user groups. A shared AUTH token alone does not define those per-user permissions.
    facts:
      - rbac
      - auth
  - id: elasticache-008
    q: Can an ElastiCache AUTH token secure a node-based Valkey connection without encryption in transit?
    a: No. AUTH requires encryption in transit.
    trap: true
    facts:
      - auth
  - id: elasticache-009
    q: A team wants persistent acknowledged writes in node-based ElastiCache Valkey. Which durability mode fits?
    a: Synchronous durability on a supported Valkey 9.0 or later cluster. It persists writes across at least two Zones before acknowledgment.
    facts:
      - durable-sync
      - durable-scope
  - id: elasticache-010
    q: "A read-heavy application needs to reduce database reads with Amazon ElastiCache. How does lazy loading work?"
    a: "The application checks the cache first. On a miss, it reads the database and stores the result in the cache."
    facts:
      - cache-aside
  - id: elasticache-011
    q: "A team wants an in-memory cache without provisioning or configuring cache nodes. Which Amazon ElastiCache option fits?"
    a: "ElastiCache Serverless manages cache capacity without requiring customers to provision or configure nodes."
    facts:
      - serverless
  - id: elasticache-012
    q: A team wants ElastiCache to adjust its cache capacity automatically. Which deployment or feature fits?
    a: Serverless manages capacity automatically. Supported node-based cluster mode enabled configurations can use ElastiCache Auto Scaling for shards or replicas.
    facts:
      - serverless
      - autoscale
  - id: elasticache-025
    q: "How can applications reach an ElastiCache for Valkey cache without storing a password?"
    a: "IAM authentication (Valkey or Redis OSS 7 and later), with access granted by IAM policies."
    facts: [iam-auth]
  - id: elasticache-029
    q: A team needs an in-memory cache that replicates data across Availability Zones with automatic failover. Should it choose Amazon ElastiCache node-based Memcached?
    a: "No. Node-based Memcached partitions data across nodes without replicating between them.\nChoose Valkey or Redis OSS with Multi-AZ for replication and automatic failover."
    trap: true
    facts: [memcached, multi-az]
  - id: elasticache-030
    q: A team wants clients to authenticate to Amazon ElastiCache for Valkey or Redis OSS using IAM identities instead of passwords. What can it use?
    a: Use ElastiCache IAM authentication for Valkey or Redis OSS version 7 or later.
    facts: [iam-auth]
  - id: elasticache-031
    q: What must a client provide before running commands on an Amazon ElastiCache Redis OSS server protected by AUTH?
    a: The configured authentication token or password.
    facts: [auth-password]
  - id: elasticache-036
    q: "An ElastiCache Redis OSS primary fails and a replica takes over, but some recent writes are missing. What explains the loss when durability is disabled?"
    a: "Asynchronous replication lag. A promoted replica can be missing recent writes from the failed primary."
    facts: [loss, promotion]
  - id: elasticache-039
    q: "An application uses an ElastiCache cache and an RDS database. Does enabling Multi-AZ on the cache enable automatic database failover?"
    a: "No. Enable RDS Multi-AZ separately."
    facts: [multi-az, rds-multi-az]
  - id: elasticache-040
    q: "Can a supported ElastiCache Redis OSS cluster serve requests while scaling down its node type?"
    a: "Yes. Online vertical scaling supports scaling down with minimal downtime."
    facts: [redis-online-down]
  - id: elasticache-049
    q: "What must application code do when an Amazon ElastiCache lazy-loaded key is missing or expired, and how can it limit stale values?"
    a: "Read the database and populate the cache. Use write-through updates or a time to live to address stale values."
    facts: [cache-aside, stale]
  - id: elasticache-050
    q: "Which Amazon ElastiCache deployment types support snapshot backups, and what do those snapshots preserve?"
    a: "Valkey, Redis OSS, and Serverless Memcached support snapshots of cache data and metadata in Amazon S3. Node-based Memcached does not."
    facts: [snapshots]
revised:
  - date: 2026-12-17
    note: "Clarified application-owned cache miss handling and what snapshot backups preserve, separately from write durability."
    cards: []
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [elasticache-029]
  - date: 2026-12-11
    note: "Flashcards were rewritten to match the depth of every exam that maps this section."
    cards: [elasticache-030]
---
ElastiCache keeps data in memory to serve application reads without repeatedly querying an underlying database. Choose an engine and a deployment type before deciding how to partition data, add replicas, or recover from failure.

### How it works

1. Choose Serverless to let AWS manage capacity, or node-based caches when you need control of nodes and placement. Node-based caches use a subnet group, a set of eligible VPC subnets; Serverless receives subnet IDs directly.
2. Implement lazy loading, also called cache-aside. Read the cache first. On a cache miss, meaning the value is absent or expired, query the database and populate the cache. Address stale values with write-through updates or a time to live (TTL), an expiration duration.
3. For Valkey or Redis OSS, split data across shards, partitions with a primary node for writes and optional replicas for reads. Enable Multi-AZ to place a replica in another Availability Zone, a separate failure location within a Region.
4. On primary failure, ElastiCache promotes the replica with the least lag, meaning the smallest delay behind the primary, and updates the primary endpoint's DNS address. Non-durable replication is asynchronous, so recent writes may be lost.
5. Configure authentication, backups, and operational logs for the selected deployment. Backups save snapshots of cache data and metadata to Amazon S3; they are separate from synchronous durability, which persists writes before acknowledgment. AUTH requires encryption in transit; role-based access control (RBAC) uses users and user groups to restrict commands and keys.

| Scaling need | Mechanism |
|---|---|
| More per-node capacity | Change to a larger Valkey or Redis OSS node type |
| More partitions and write capacity | Add shards with cluster mode enabled |
| More replica read capacity | Add read replicas |
| Automatic shard or replica adjustment | ElastiCache Auto Scaling on supported cluster mode enabled configurations |
| Capacity without node management | Serverless |
| Node-based Memcached growth | Partition data across more nodes; these nodes do not replicate each other |

### Exam cues

- If the question says a cache miss reads a lagging database replica, think stale repopulation, because the old value can return after invalidation.
- If the question says write-through stores data nobody reads, think wasted cache space, because writes populate entries before reads.
- If the question says a primary without replicas fails, think an empty replacement unless a snapshot is restored, because no replica can supply the data.
- If the question says distribute one cluster across Regions, think separate regional clusters, because its nodes and shards share a Region.
- If the question says the cache must be updated with database writes, think write-through, because the application updates both stores.
- If the question says invalidation fails after a database commit, think stale cache entries, because readers may still receive the old value.
- If the question says protect Redis OSS cache traffic and disk data, think transit and at-rest encryption, because ElastiCache supports both.
- If the question says manually promote a replica, think cluster mode disabled with automatic failover disabled, because cluster mode enabled requires automatic failover.
- If the question says reduce Redis OSS node size while serving requests, think online vertical scaling, because supported clusters continue to serve requests.
- If the question says protect both cache and database from a Zone failure, think separate ElastiCache and RDS Multi-AZ configurations, because each protects its own service.
- If the question says enable append-only persistence on Redis OSS 2.8.22 or later in ElastiCache, think unsupported parameters, because appendonly and appendfsync are unavailable.
- If the question says protect commands on a Redis OSS server with AUTH, think a client password, because AUTH can require one before commands run.
- If the question says renew an IAM-authenticated ElastiCache connection during a transaction, think reauthenticate outside the MULTI/EXEC block, because reauthentication is not supported inside it.
- If the question says repeat database reads dominate load, think cache-aside, because cache hits avoid those database queries.
- If the question says survive an Availability Zone failure, think Multi-AZ replicas, because a replica in another Zone can become primary.
- If the question says spread write load across data partitions, think shards, because adding read replicas does not create additional writable partitions.
- If the question says analyze slow cache commands centrally, think slow log delivery to CloudWatch Logs or Data Firehose on supported node-based versions, because serverless caches do not support that log delivery.

### Remember

- ElastiCache IAM tokens last 15 minutes; an authenticated connection disconnects after 12 hours unless renewed.
- With cluster mode disabled, use the primary endpoint for writes and reader endpoint for replica connections. With cluster mode enabled, use the configuration endpoint and a cluster-aware client.
- Cluster mode enabled defaults to Multi-AZ and requires automatic failover.
- Valkey, Redis OSS, and Serverless Memcached support snapshots of data and metadata in Amazon S3. Node-based Memcached does not. A restore creates a new cache.
- June 2026: AWS introduced optional durability for Valkey 9.0 and later. It requires node-based cluster mode enabled, Multi-AZ, and a replica per shard.
- Synchronous durability logs writes across at least two Zones before acknowledging them. Asynchronous durability can lose up to 10 seconds of uncommitted writes.
- Durability is unavailable for Serverless and Global Datastore clusters.

> **Trap:** A read replica, a snapshot, and a transactional durability log solve different failure problems. Multi-AZ alone on a non-durable cluster does not guarantee preservation of every acknowledged write.
