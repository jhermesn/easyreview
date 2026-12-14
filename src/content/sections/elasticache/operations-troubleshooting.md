---
title: ElastiCache operations and troubleshooting
level: associate
order: 40
facts:
  - id: memcached-vertical
    text: "Node-based ElastiCache Memcached clusters on engine version 1.5 or later can change node type with Auto Discovery enabled."
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Scaling-self-designed.mem-heading.html
cards:
  - id: elasticache-038
    q: "Can an eligible ElastiCache Memcached cluster change node type without replacement?"
    a: "Yes. Enable Auto Discovery and modify the cluster node type."
    facts: [memcached-vertical]

---
Amazon ElastiCache supports changing node type on eligible node-based Memcached clusters. Auto Discovery must be enabled for this scaling operation.

### How it works

1. Confirm that the node-based Memcached cluster runs engine version 1.5 or later.
2. Enable Auto Discovery before changing the node type.
3. Modify the eligible cluster to use the desired node type.

### Exam cues

- If the question says change a node-based Memcached cluster's node type, think engine eligibility and Auto Discovery, because the operation requires version 1.5 or later with Auto Discovery enabled.

### Remember

- Node-type changes require Memcached engine version 1.5 or later.
- Auto Discovery must be enabled.

> **Trap:** Engine eligibility alone is insufficient; Auto Discovery must also be enabled for the node-type change.
