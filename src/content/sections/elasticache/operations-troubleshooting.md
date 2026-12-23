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

### Remember

- Node-type changes require Memcached engine version 1.5 or later.
- Replacement nodes keep their endpoints but start empty.

> **Trap:** Changing node type replaces Memcached nodes; the application must repopulate their data.
