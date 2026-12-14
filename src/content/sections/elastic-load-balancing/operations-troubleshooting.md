---
title: Elastic Load Balancing operations and troubleshooting
level: associate
order: 110
facts:
  - id: nlb-disable-zone
    text: An NLB zone can be disabled by removing its subnet, except when active VPC endpoint associations prevent subnet removal.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/availability-zones.html
  - id: nlb-remove-connections
    text: Removing an NLB subnet ends active connections in that zone and clients can time out until DNS resolves again.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/availability-zones.html
cards:
  - id: elastic-load-balancing-107
    q: What happens to active connections when a Network Load Balancer subnet is removed?
    a: Connections in that zone terminate, and clients can time out until DNS resolves again. Active VPC endpoint associations prevent subnet removal.
    facts: [nlb-disable-zone, nlb-remove-connections]
---
Removing a Network Load Balancer subnet disables that zone and disrupts its active connections. Endpoint associations can prevent the removal.

### How it works

1. Check whether active VPC endpoint associations prevent removal of the NLB subnet.
2. Account for termination of active connections in the zone when the subnet is removed.
3. Expect that clients can time out until DNS resolves again.

### Exam cues

- If the question says an NLB subnet cannot be removed, think active VPC endpoint associations, because they can prevent removal.
- If the question says clients time out after NLB subnet removal, think terminated zonal connections, because connections in that zone end and DNS must resolve again.

### Remember

- Removing the subnet disables the NLB zone.
- Active connections in the removed zone terminate.

> **Trap:** NLB subnet removal can disrupt active connections; clients can time out until DNS resolves again.
