---
title: ElastiCache operations and troubleshooting
level: associate
order: 40
facts:
  - id: memcached-vertical
    text: "Node-based ElastiCache Memcached clusters on engine version 1.5 or later can change node type; ElastiCache replaces nodes in batches, and each replacement starts empty with the same endpoint."
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Scaling-self-designed.mem-heading.html
  - id: memory-pressure-metrics
    text: "An ElastiCache Valkey or Redis OSS node is under memory pressure when FreeableMemory is close to zero (below about 100 MB) or SwapUsage is greater than FreeableMemory."
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/CacheMetrics.WhichShouldIMonitor.html#metrics-swap-usage
  - id: engine-cpu
    text: "For ElastiCache Valkey or Redis OSS nodes with 4 or more vCPUs, EngineCPUUtilization reports use of the engine core, which host-level CPUUtilization can hide."
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/CacheMetrics.WhichShouldIMonitor.html#metrics-engine-cpu-utilization
  - id: tls-migration
    text: "An existing Valkey or Redis OSS cluster moves to TLS in two steps: preferred mode accepts encrypted and unencrypted connections, and required mode then drops the unencrypted ones."
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/in-transit-encryption-enable.html
  - id: auth-rotate
    text: "Adding an AUTH token to a Valkey or Redis OSS cluster needs TLS in required mode. The ROTATE strategy adds the token but still accepts clients without it, and the SET strategy makes the token mandatory."
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/auth.html
  - id: online-resharding
    text: Online resharding adds or removes shards of a Valkey or Redis OSS cluster with cluster mode enabled while the cluster keeps serving requests, with some loss of performance.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/scaling-redis-cluster-mode-enabled.html
  - id: data-tiering
    text: On r6gd, r7gd and r8gd nodes, ElastiCache for Valkey or Redis OSS moves the least recently used items from memory to local SSD; it fits workloads that regularly access up to 20 percent of their data and accept extra latency.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/data-tiering.html
  - id: reboot-no-failover
    text: Rebooting an ElastiCache primary node yourself does not start automatic failover.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/AutoFailover.html
  - id: reboot-data-loss
    text: Without durability, a rebooted Valkey or Redis OSS primary comes back empty, and its replicas then sync with it and lose their data too.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/nodes.rebooting.html
  - id: reboot-cluster-mode
    text: Only Valkey or Redis OSS clusters with cluster mode disabled allow a node reboot.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/nodes.rebooting.html
  - id: global-datastore
    text: ElastiCache Global Datastore copies a writable Valkey or Redis OSS primary cluster asynchronously to read-only secondary clusters in other Regions; a person promotes a secondary if the primary Region fails.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Redis-Global-Datastore.html
revised:
  - date: 2026-12-22
    note: Memcached node-type changes replace nodes in batches, with each replacement starting empty.
    cards: [elasticache-038]
cards:
  - id: elasticache-038
    q: "What happens to nodes when an eligible ElastiCache Memcached cluster changes node type?"
    a: "ElastiCache replaces nodes in batches. Each replacement keeps the endpoint but starts empty, and the application repopulates it."
    facts: [memcached-vertical]

  - id: elasticache-041
    q: "Which Amazon ElastiCache for Redis OSS metrics show that a node is under memory pressure?"
    a: "FreeableMemory close to zero (below about 100 MB), or SwapUsage greater than FreeableMemory."
    facts: [memory-pressure-metrics]
  - id: elasticache-042
    q: "An Amazon ElastiCache Redis OSS node with 8 vCPUs shows low CPUUtilization, yet commands are slow. Which metric should the operator check?"
    a: "EngineCPUUtilization. It reports use of the engine core, which host-level CPUUtilization can hide on larger nodes."
    facts: [engine-cpu]
  - id: elasticache-061
    q: "An ElastiCache for Redis OSS cluster without encryption or passwords must require both, with no client outage. In which order are the changes made?"
    a: "TLS preferred, then TLS required once all clients use it. Next AUTH with ROTATE, then SET once all clients send the token.\nThe first step of each pair accepts old and new clients together."
    facts: [tls-migration, auth-rotate]
  - id: elasticache-062
    q: "An administrator added an AUTH token to an ElastiCache for Valkey cluster with the ROTATE strategy. Clients without the token still connect. Is this a fault?"
    a: "No. After ROTATE on a cluster that had no token, connections without it still work.\nApply the SET strategy to make the token mandatory."
    trap: true
    facts: [auth-rotate]
  - id: elasticache-072
    q: An operator reboots the primary of an ElastiCache for Redis OSS cluster and expects Multi-AZ to promote a replica. What happens instead?
    a: "No failover starts, and the primary returns empty.\nThe replicas then sync with it and lose their data, unless durability is on."
    trap: true
    facts: [reboot-no-failover, reboot-data-loss]
  - id: elasticache-073
    q: An Amazon ElastiCache for Valkey cluster with cluster mode enabled needs more write capacity without downtime. What do you change?
    a: "Add shards with online resharding.\nThe cluster keeps serving requests, with some loss of performance."
    facts: [online-resharding]
  - id: elasticache-069
    q: A large Amazon ElastiCache for Redis OSS dataset has a small part that is read often, and memory costs too much. Which feature lowers the cost?
    a: "Data tiering on r6gd, r7gd or r8gd nodes.\nRarely used items move to local SSD, with extra latency."
    facts: [data-tiering]
  - id: elasticache-071
    q: "An application writes to a secondary cluster of ElastiCache Global Datastore and gets an error. Why?"
    a: "Secondary clusters are read-only.\nSend writes to the primary cluster, or promote the secondary if the primary Region fails."
    facts: [global-datastore]
---
Amazon ElastiCache supports changing node type on eligible node-based Memcached clusters by replacing nodes in batches. On Valkey and Redis OSS, it can also turn on TLS and passwords in steps, so clients can move gradually.

### How it works

1. Confirm that the node-based Memcached cluster runs engine version 1.5 or later.
2. Modify the cluster to use the desired node type.
3. ElastiCache replaces nodes in batches, and the application repopulates each empty replacement.
4. To add TLS to a Valkey or Redis OSS cluster, set preferred mode, move the clients, then set required mode.
5. To add an AUTH token, apply it with ROTATE, update the clients, then apply SET.

### Exam cues

- If the question says change a node-based Memcached cluster's node type, think batch replacement, because each new node starts empty with the same endpoint.
- If the question says a Redis OSS node is low on memory, think FreeableMemory near zero or SwapUsage above FreeableMemory.
- If the question says a multi-vCPU Redis OSS node looks idle but is slow, think EngineCPUUtilization, because host CPUUtilization hides the busy engine core.
- If the question says enable encryption or a password on a live Redis OSS cluster without an outage, think preferred then required, and ROTATE then SET, because the first step accepts both kinds of clients.
- If the question says a reboot of the primary did not trigger failover, think a failover test, because a reboot that you start does not count as a failure.
- If the question says most cached data is rarely read, think data tiering, because local SSD costs less than memory.
- If the question says cache reads in several Regions, think Global Datastore, because Multi-AZ stays within one Region.

### Remember

- Node-type changes require Memcached engine version 1.5 or later.
- Replacement nodes keep their endpoints but start empty.

> **Trap:** Changing node type replaces Memcached nodes; the application must repopulate their data.
