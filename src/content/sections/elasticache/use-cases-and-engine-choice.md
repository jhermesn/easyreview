---
title: Use cases and engine choice
level: associate
order: 30
facts:
  - id: leaderboard
    text: Valkey and Redis OSS sorted sets keep unique, ordered elements, which moves the work of real-time leaderboards such as top-10 scores from the application to ElastiCache.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/elasticache-use-cases.html#elasticache-for-redis-use-cases-gaming
  - id: pubsub
    text: Valkey and Redis OSS on ElastiCache support pub/sub messaging, where publishers send to a channel and every subscriber of that channel receives the message.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/elasticache-use-cases.html#elasticache-for-redis-use-cases-messaging
  - id: memcached
    text: Choose ElastiCache for Memcached for the simplest model, large multi-threaded nodes, scaling nodes in and out, and caching objects.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/SelectEngine.html
  - id: valkey-features
    text: Unlike Memcached, Valkey and Redis OSS on ElastiCache support complex data types, replication for high availability and pub/sub.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/SelectEngine.html
  - id: cache-expensive-queries
    text: "Keeping expensive database query results in Amazon ElastiCache lets later requests retrieve a key from memory with lower latency than repeating the query, including joins or calculations."
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/elasticache-use-cases.html#elasticache-use-cases-data-store
  - id: geospatial
    text: "Valkey and Redis OSS on ElastiCache support geospatial indexes; Memcached does not."
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/SelectEngine.html#SelectEngine
  - id: memcached-auto-discovery
    text: "For Memcached clusters, ElastiCache Auto Discovery lets client programs find every node and keep connections to all of them as nodes are added or removed; it is not available for Valkey or Redis OSS."
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/AutoDiscovery.html#AutoDiscovery
  - id: memcached-replacement-empty
    text: A Memcached node automatically replaced by ElastiCache starts empty.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/CacheNodes.NodeReplacement-mc.html
  - id: memcached-failure-replacement
    text: ElastiCache automatically detects and replaces failed cache nodes, which continue to fail until replacement completes.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/AutoDiscovery.Benefits.html
  - id: memcached-evictions
    text: "For excessive Memcached evictions, AWS recommends a larger node type or more nodes."
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/CacheMetrics.WhichShouldIMonitor.html
  - id: create-node-type
    text: "CreateCacheCluster accepts CacheNodeType when creating an ElastiCache Memcached cluster."
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_CreateCacheCluster.html
  - id: cache-cost
    text: "In-memory caching can reduce database costs, because one cache node can serve a read rate that might otherwise need several database read replicas."
    source: https://aws.amazon.com/caching/database-caching/
  - id: cache-code
    text: "With lazy loading, the application itself asks the cache first, reads the database on a miss and writes the result to the cache."
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html
  - id: transactions
    text: "Redis OSS transactions run a group of commands as one isolated and atomic operation. Memcached has no transactions."
    source: https://aws.amazon.com/elasticache/redis-vs-memcached/
  - id: serverless-az
    text: "ElastiCache Serverless runs Valkey, Memcached or Redis OSS and replicates data across Availability Zones automatically, with a 99.99% availability SLA."
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.corecomponents.html
  - id: key-value-only
    text: Valkey, Memcached and Redis OSS on ElastiCache are in-memory key-value stores, so an application reads a value by its key.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/SelectEngine.html
  - id: valkey-origin
    text: "Valkey is an open source fork of Redis OSS 7.2, started in 2024 and run under the Linux Foundation."
    source: https://aws.amazon.com/elasticache/what-is-valkey/
  - id: valkey-upgrade
    text: "Valkey is designed as a drop-in replacement for Redis OSS 7. ElastiCache can upgrade a Redis OSS cluster to Valkey, and the endpoint name stays the same."
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/VersionManagement.HowTo.html
  - id: session-store
    text: "AWS advises keeping session state in a shared store that every node can reach, such as ElastiCache or DynamoDB, so any node can serve any request and a lost node does not lose sessions."
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp06.html
revised:
  - date: 2026-12-17
    note: "Explained why reading cached query results reduces latency compared with repeating database queries."
    cards: []
cards:
  - id: elasticache-018
    q: A mobile game needs a real-time global leaderboard that updates with every score change for millions of players. Which service and data structure fit?
    a: "**ElastiCache for Valkey or Redis OSS** with sorted sets."
    facts: [leaderboard]
  - id: elasticache-019
    q: A team needs the simplest multi-threaded object cache, scaling by adding and removing nodes, and doesn't need replication. Which ElastiCache engine fits?
    a: "ElastiCache for Memcached."
    facts: [memcached]
  - id: elasticache-020
    q: A cache must survive a node failure with replicas and automatic failover. Is ElastiCache for Memcached the right engine?
    a: "No. Memcached has no replication; use Valkey or Redis OSS with replicas and Multi-AZ."
    trap: true
    facts: [valkey-features, memcached]
  - id: elasticache-021
    q: Which ElastiCache engines support pub/sub messaging?
    a: "Valkey and Redis OSS (not Memcached)."
    facts: [pubsub, valkey-features]
  - id: elasticache-022
    q: "Which two workloads does ElastiCache help: read-heavy workloads, write-heavy workloads, compute-intensive workloads, ETL, or complex JOIN queries run in the cache?"
    a: "Read-heavy and compute-intensive workloads. The cache stores results of expensive queries or calculations so they run once. It does not run JOINs or ETL itself."
    facts: [cache-expensive-queries]
  - id: elasticache-023
    q: "A cache in front of a relational database must support geospatial queries. Which ElastiCache engine fits?"
    a: "Valkey or Redis OSS, which have geospatial indexes. Memcached does not support them."
    facts: [geospatial]
  - id: elasticache-024
    q: "An app stores sessions in an ElastiCache Memcached cluster that scales its node count. How do clients keep track of the nodes?"
    a: "Memcached Auto Discovery, which lets clients find all nodes and connect to them automatically. It exists only for the Memcached engine."
    facts: [memcached-auto-discovery]
  - id: elasticache-032
    q: What happens to cached data when Amazon ElastiCache automatically replaces a Memcached node?
    a: The replacement starts empty, so the application must repopulate its cache.
    facts: [memcached-replacement-empty]
  - id: elasticache-034
    q: What does Amazon ElastiCache do when a Memcached node fails?
    a: It detects and replaces the failed node. The node continues to fail until replacement completes.
    facts: [memcached-failure-replacement]
  - id: elasticache-035
    q: "How can an ElastiCache Memcached cluster respond to excessive evictions?"
    a: "Use a larger node type or add nodes to increase capacity."
    facts: [memcached-evictions]
  - id: elasticache-037
    q: "An ElastiCache Memcached cluster has excessive evictions. Which capacity changes should the operator consider?"
    a: "Choose a larger node type or add more nodes to increase cache capacity."
    facts: [memcached-evictions]
  - id: elasticache-048
    q: "Why can an application lower database read latency by keeping reusable query results in Amazon ElastiCache?"
    a: "Later requests read the stored result from memory instead of repeating the database query."
    facts: [cache-expensive-queries]
  - id: elasticache-063
    q: "A packaged application overloads its relational database with repeated reads, and its code cannot be changed. Is Amazon ElastiCache the right fix?"
    a: "Usually not. The application must check the cache, load it on a miss and refresh it.\nLook for a change on the database side, such as a larger instance."
    trap: true
    facts: [cache-code]
  - id: elasticache-064
    q: "A database is scaled up mainly to answer the same product queries again and again. How can Amazon ElastiCache lower the cost?"
    a: "It serves the repeated results from memory, so the database needs less read capacity.\nOne cache node can replace several read replicas for this traffic."
    facts: [cache-cost, cache-expensive-queries]
  - id: elasticache-065
    q: "A cache must update several keys as one atomic group. Does Amazon ElastiCache for Memcached fit?"
    a: "No. Memcached has no transactions.\nUse Redis OSS or Valkey."
    trap: true
    facts: [transactions]
  - id: elasticache-066
    q: "A team wants an ElastiCache cache that survives the loss of an Availability Zone and does not want to choose replicas or node types. What fits?"
    a: "ElastiCache Serverless.\nIt replicates data across Availability Zones and manages capacity."
    facts: [serverless-az]
  - id: elasticache-070
    q: An application must query items by many different attributes. Can Amazon ElastiCache for Memcached replace the database?
    a: "No. Memcached is a key-value cache that returns a value for its key.\nKeep the database for the queries and cache their results."
    facts: [key-value-only, cache-expensive-queries]
  - id: elasticache-067
    q: "Users of a web application are logged out each time an instance is replaced. How can Amazon ElastiCache help?"
    a: "Keep the **session state** in ElastiCache, not on the instance.\nThen any instance can serve any user. DynamoDB can also hold it."
    facts: [session-store]
  - id: elasticache-068
    q: "A team wants to move an ElastiCache Redis OSS 7 cluster to Valkey. Must the application be rewritten?"
    a: "No. Valkey is a fork of Redis OSS, designed as a **drop-in replacement** for version 7.\nThe endpoint name stays the same after the upgrade."
    facts: [valkey-origin, valkey-upgrade]
---
ElastiCache is more than a database cache. Valkey and Redis OSS add data structures, replication and pub/sub; Memcached stays a simple, multi-threaded object cache.

### How it works

1. Pick the engine from the features you need. Cache reusable database query results to serve later reads from memory with lower latency than repeating the query.
2. Valkey or Redis OSS: rich types (sorted sets, hashes), replicas, Multi-AZ, pub/sub.
3. Memcached: plain key-value objects, many threads per node, scale by adding nodes.

| Need | Engine |
|---|---|
| Leaderboards, counters, rich data types | Valkey or Redis OSS |
| Replicas, Multi-AZ failover, backups | Valkey or Redis OSS |
| Pub/sub messaging | Valkey or Redis OSS |
| Transactions on several keys | Valkey or Redis OSS |
| Simplest multi-threaded object cache | Memcached |

### Exam cues


- If the question says create a Memcached cluster with a specific node type, think CreateCacheCluster with CacheNodeType, because the request sets the node type.
- If the question says Memcached evictions exceed the chosen threshold, think larger nodes or more nodes, because both increase cache capacity.
- If the question says a Memcached node fails, think automatic replacement, because ElastiCache detects and replaces failed nodes.
- If the question says an ElastiCache Memcached node is replaced, think an empty replacement, because cached data is not restored to it.
- If the question says no application changes, rule out a cache in front of the database, because the application must read and fill it.
- If the question says many repeated reads and lower cost, think ElastiCache, because the database then needs less read capacity.
- If the question says leaderboard or ranking in real time, think ElastiCache with sorted sets.
- If the question says users lose their session when an instance goes away, think a shared session store such as ElastiCache or DynamoDB, because any instance can then serve any user.
- If the question says high availability, replication or persistence for a cache, think Valkey or Redis OSS.
- If the question says simple object caching on large multi-core nodes, think Memcached.

### Remember

- Reusing cached query results avoids database work and lowers read latency.
- Sorted sets for leaderboards; pub/sub on Valkey and Redis OSS.
- Memcached: no replication, no pub/sub, simple types.
- Valkey is a fork of Redis OSS and a drop-in replacement for version 7.

> **Trap:** "In-memory" doesn't settle the choice. Any need for replicas, failover or rich data types rules out Memcached.
