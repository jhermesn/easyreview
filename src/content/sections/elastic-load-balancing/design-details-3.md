---
title: "PLACEHOLDER elastic-load-balancing/design-details-3"
level: associate
order: 120
facts:
  - id: dns-failover
    text: ALB DNS failover marks a zone node unhealthy in DNS when its healthy target count or
      percentage falls below the configured threshold.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-group-health
  - id: routing-failover
    text: ALB routing failover sends traffic to all targets available to a node, including unhealthy
      ones, when the healthy target threshold is breached.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-group-health
  - id: nlb-peered-targets
    text: "Network Load Balancer targets in a peered VPC must be registered by IP address; security groups and network ACLs must allow the traffic and health checks."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-troubleshooting.html#requests-not-routed
cards:
  - id: elastic-load-balancing-019
    q: An ALB should stop advertising a zone when too few targets are healthy. Which setting fits?
    a: Target group DNS failover thresholds. They mark the zone node unhealthy in DNS when the healthy
      count or percentage is too low.
    facts:
      - dns-failover
  - id: elastic-load-balancing-020
    q: An ALB needs to try unhealthy targets before the remaining healthy fleet is overloaded. Which
      setting fits?
    a: Routing failover thresholds. Below the threshold, the node can send traffic to every available
      target, including unhealthy ones.
    facts:
      - routing-failover
  - id: elastic-load-balancing-099
    q: "A Network Load Balancer cannot route to instances in a peered VPC. What target registration and network controls should the team check?"
    a: "Register the targets by IP address. Allow the listener and health check traffic through the relevant security groups and network ACLs."
    facts: [nlb-peered-targets]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
