---
title: ALB Failover and Peered Targets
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
ALB failover thresholds control how DNS and routing respond when healthy target capacity falls below a configured level. For NLB targets in a peered VPC, registration and network rules affect whether traffic and health checks can reach them.

### How it works

1. Configure ALB DNS failover thresholds using a healthy target count or percentage.
2. When the DNS threshold is breached, ALB marks the zone node unhealthy in DNS.
3. Configure routing failover thresholds to control when a node sends traffic to all available targets, including unhealthy ones.
4. Register NLB targets in a peered VPC by IP address. Allow listener traffic and health checks through the relevant security groups and network ACLs.

### Exam cues

- If the question says stop advertising an ALB zone when too few targets are healthy, think DNS failover, because it marks the zone node unhealthy in DNS.
- If the question says try unhealthy targets when healthy capacity is low, think routing failover, because the node can send traffic to all available targets.
- If the question says an NLB cannot route to targets in a peered VPC, think IP address registration and network rules, because security groups and network ACLs must allow traffic and health checks.

### Remember

- ALB DNS failover uses healthy target count or percentage thresholds.
- ALB routing failover can send traffic to available unhealthy targets when its threshold is breached.
- Register NLB targets in a peered VPC by IP address, and allow traffic and health checks in security groups and network ACLs.

> **Trap:** DNS failover changes the zone node's health in DNS. Routing failover changes which targets the node can receive traffic from, including unhealthy targets.
