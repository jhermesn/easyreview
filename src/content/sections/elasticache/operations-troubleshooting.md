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
---
Amazon ElastiCache supports changing node type on eligible node-based Memcached clusters by replacing nodes in batches.

### How it works

1. Confirm that the node-based Memcached cluster runs engine version 1.5 or later.
2. Modify the cluster to use the desired node type.
3. ElastiCache replaces nodes in batches, and the application repopulates each empty replacement.

### Exam cues

- If the question says change a node-based Memcached cluster's node type, think batch replacement, because each new node starts empty with the same endpoint.
- If the question says a Redis OSS node is low on memory, think FreeableMemory near zero or SwapUsage above FreeableMemory.
- If the question says a multi-vCPU Redis OSS node looks idle but is slow, think EngineCPUUtilization, because host CPUUtilization hides the busy engine core.

### Remember

- Node-type changes require Memcached engine version 1.5 or later.
- Replacement nodes keep their endpoints but start empty.

> **Trap:** Changing node type replaces Memcached nodes; the application must repopulate their data.
