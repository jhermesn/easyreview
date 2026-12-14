---
title: ElastiCache operations and troubleshooting
level: associate
order: 40
facts:
  - id: memcached-vertical
    text: "Node-based ElastiCache Memcached clusters on engine version 1.5 or later can change node type with Auto Discovery enabled."
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Scaling-self-designed.mem-heading.html
  - id: memory-pressure-metrics
    text: "An ElastiCache Valkey or Redis OSS node is under memory pressure when FreeableMemory is close to zero (below about 100 MB) or SwapUsage is greater than FreeableMemory."
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/CacheMetrics.WhichShouldIMonitor.html#metrics-swap-usage
  - id: engine-cpu
    text: "For ElastiCache Valkey or Redis OSS nodes with 4 or more vCPUs, EngineCPUUtilization reports use of the engine core, which host-level CPUUtilization can hide."
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/CacheMetrics.WhichShouldIMonitor.html#metrics-engine-cpu-utilization
cards:
  - id: elasticache-038
    q: "Can an eligible ElastiCache Memcached cluster change node type without replacement?"
    a: "Yes. Enable Auto Discovery and modify the cluster node type."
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
Amazon ElastiCache supports changing node type on eligible node-based Memcached clusters. Auto Discovery must be enabled for this scaling operation.

### How it works

1. Confirm that the node-based Memcached cluster runs engine version 1.5 or later.
2. Enable Auto Discovery before changing the node type.
3. Modify the eligible cluster to use the desired node type.

### Exam cues

- If the question says change a node-based Memcached cluster's node type, think engine eligibility and Auto Discovery, because the operation requires version 1.5 or later with Auto Discovery enabled.
- If the question says a Redis OSS node is low on memory, think FreeableMemory near zero or SwapUsage above FreeableMemory.
- If the question says a multi-vCPU Redis OSS node looks idle but is slow, think EngineCPUUtilization, because host CPUUtilization hides the busy engine core.

### Remember

- Node-type changes require Memcached engine version 1.5 or later.
- Auto Discovery must be enabled.

> **Trap:** Engine eligibility alone is insufficient; Auto Discovery must also be enabled for the node-type change.
