---
title: "Route priority and peers that share a range"
level: professional
order: 270
facts:
  - id: static-wins
    text: "In a subnet route table, a static route takes priority over a propagated route with the identical destination. Routes to internet and NAT gateways, transit gateways, peering connections and network interfaces are static."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html#route-table-priority-propagated-routes
  - id: specific-first
    text: "A more specific route wins over a broader one whether it is static, propagated or part of a prefix list."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html#route-priority-managed-prefix-list
  - id: prefix-list-order
    text: "A route that references a prefix list takes priority over a propagated route that matches it."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html#route-priority-managed-prefix-list
  - id: prefix-list-overlap
    text: "If two prefix lists in one route table contain overlapping CIDR blocks with different targets, AWS picks one route at random and then keeps using it."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html#route-priority-managed-prefix-list
  - id: propagated-quota
    text: "A VPC route table holds at most 100 propagated routes, and this quota cannot be raised. AWS suggests advertising a default route when more prefixes are needed."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html#vpc-limits-route-tables
  - id: static-quota
    text: "The quota for non-propagated routes is 500 per route table and can be raised to 1,000, counted separately for IPv4 and IPv6."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html#vpc-limits-route-tables
  - id: tables-per-subnet
    text: "A central VPC can peer with two VPCs that have overlapping ranges by giving two of its subnets separate route tables, each sending the peer range to a different peering connection."
    source: https://docs.aws.amazon.com/vpc/latest/peering/peering-configurations-partial-access.html#one-to-two-vpcs-simple-hub
  - id: longer-prefix
    text: "In one route table, the shared range can go to one peering connection while a more specific route, even for a single IP address, goes to the other. Longest prefix match picks the target."
    source: https://docs.aws.amazon.com/vpc/latest/peering/peering-configurations-partial-access.html#one-to-two-vpcs-lpm
  - id: response-risk
    text: "Replies follow the route table of the replying VPC. VPC peering has no unicast reverse path forwarding, so when two peers share a range a reply can go to the wrong peer."
    source: https://docs.aws.amazon.com/vpc/latest/peering/peering-configurations-partial-access.html#peering-incorrect-response-routing
cards:
  - id: vpc-254
    q: "A VPC route table has a propagated VPN route and a static transit gateway route for the same CIDR block. Which one carries the traffic?"
    a: "The **static** route to the transit gateway.\nFor identical destinations, static routes take priority over propagated ones."
    facts: [static-wins]
  - id: vpc-255
    q: "A VPC route table has a static route for 10.0.0.0/8 and a propagated route for 10.20.0.0/16. Which route handles traffic to 10.20.1.5?"
    a: "The propagated /16. The more specific route wins first; static beats propagated only when the destinations are identical."
    trap: true
    facts: [specific-first, static-wins]
  - id: vpc-256
    q: "An on-premises router advertises about 300 prefixes, and they must reach a VPC route table through route propagation. What is the limit and the way around it?"
    a: "A route table accepts at most **100 propagated routes**, and the quota cannot be raised.\nAdvertise a default route instead."
    facts: [propagated-quota]
  - id: vpc-257
    q: "A shared services VPC must peer with two VPCs that both use 10.1.0.0/16, and different subnets serve each one. How can VPC routing work?"
    a: "Give each subnet group its own route table, and point 10.1.0.0/16 to a different peering connection in each.\nThe peers overlap with each other, not with the shared services VPC."
    facts: [tables-per-subnet]
  - id: vpc-258
    q: "One Amazon VPC subnet must reach VPC B for a whole range, but one host with an address in that same range lives in peered VPC C. How should its route table look?"
    a: "Route the range to the peering connection of B and add a /32 route for the host to the peering connection of C. Longest prefix match selects the /32."
    facts: [longer-prefix]
  - id: vpc-259
    q: "A VPC is peered with two VPCs that use the same CIDR range, and requests from one of them never get an answer. What is the likely cause?"
    a: "Replies leave through the peering connection that the route table names for that range, which can be the other peer.\nPeering does not send replies back by source path, so add more specific routes or separate route tables."
    trap: true
    facts: [response-risk, longer-prefix, tables-per-subnet]
  - id: vpc-260
    q: "A VPC route table references a managed prefix list and also has a propagated route that matches one of its entries. Which wins?"
    a: "The prefix list route. For a matching destination it takes priority over the propagated route."
    facts: [prefix-list-order]
  - id: vpc-261
    q: "Two prefix lists in one VPC route table contain overlapping CIDR blocks with different targets. Can you predict the target?"
    a: "No. AWS picks one route at random and keeps it. Remove the overlap so that the path is your choice."
    facts: [prefix-list-overlap]
---

A route table can hold several routes that match one packet. The order in which AWS picks a route also explains how one VPC can peer with two others that use the same range.

### How it works

1. The most specific route wins, whatever its type.
2. For identical destinations, a static route wins, then a route from a prefix list, then a propagated route.
3. To peer with two VPCs that share a range, split the traffic by subnet with separate route tables, or by destination with a longer prefix in one table.
4. Check the reply path too. The replying VPC uses its own route table and does not remember which peer sent the request.

### Exam cues

- If the question says a propagated and a static route have the same destination, think static, because it has priority.
- If the question says hundreds of on-premises prefixes, think advertise a default route, because propagated routes stop at 100 per table.
- If the question says one VPC peered with two that share a range, think separate route tables or a longer prefix, because both split the shared range between two peering connections.

### Remember

- Propagated routes: 100 per table, fixed. Other routes: 500 per table, up to 1,000 on request.
- Overlapping prefix lists with different targets give a random, then stable, choice.

> **Trap:** Traffic that reaches the right peer can still fail. If the reply route points to the other peer, the answer goes to the wrong VPC.
