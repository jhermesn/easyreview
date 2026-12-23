---
title: Service insertion, migration from Transit Gateway and cost
level: professional
order: 20
facts:
  - id: nfg
    text: A network function group collects attachments that host firewalls or similar functions, with one attachment per group per Region, and Cloud WAN steers traffic to them without static routes that you write.
    source: https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-policy-service-insertion.html
  - id: actions
    text: The send-via action inspects east-west traffic between VPCs, and send-to steers traffic bound for the internet or on premises through the function.
    source: https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-policy-service-insertion.html
  - id: hops
    text: For send-via, single-hop mode passes one inspection attachment, while dual-hop passes one at both the source and the destination edge.
    source: https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-policy-service-insertion.html
  - id: insertion-needs
    text: Service insertion needs appliance mode on the inspection VPC, isolated mode to inspect traffic inside one segment, and attachments in the group, or traffic sent to it is dropped.
    source: https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-policy-service-insertion.html
  - id: tgw-peering
    text: Cloud WAN peers with a transit gateway only in the same Region and with a different ASN, routes are exchanged dynamically, and route table attachments map gateway route tables to segments.
    source: https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-peerings.html
  - id: cutover
    text: While both exist, a transit gateway prefers the static routes of its own inter-Region peering over Cloud WAN's dynamic routes, so traffic moves when you remove those static routes.
    source: https://aws.amazon.com/blogs/networking-and-content-delivery/aws-cloud-wan-and-aws-transit-gateway-migration-and-interoperability-patterns/
  - id: price
    text: Cloud WAN charges per core network edge hour, per attachment hour and per GB processed, with inter-Region data transfer on top; a transit gateway peering adds hourly charges on both sides.
    source: https://aws.amazon.com/cloud-wan/pricing/
  - id: dry-run
    text: Since December 2026, Policy Dry Run predicts the routes a policy version would produce and compares them with the live ones without changing traffic or blocking deployment.
    source: https://aws.amazon.com/about-aws/whats-new/2026/12/aws-cloud-wan-policy-dry-run/
  - id: blast
    text: Some policy changes, such as segment shares or adding a Region, trigger updates in many or all core network edge locations.
    source: https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-policy-regional-scope.html
  - id: metrics
    text: Cloud WAN publishes CloudWatch metrics, including drops for blackhole and missing routes, in the US West (Oregon) Region outside GovCloud.
    source: https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-cloudwatch-metrics.html
  - id: metric-names
    text: Cloud WAN metrics include BytesDropCountBlackhole and BytesDropCountNoRoute, besides bytes and packets in and out.
    source: https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-metrics.html
  - id: events
    text: Cloud WAN sends topology, route, status and policy change events to Amazon EventBridge.
    source: https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-cloudwatch-events.html
cards:
  - id: cloud-wan-011
    q: "All traffic between Cloud WAN production and development VPCs must pass a firewall VPC, without hand-written static routes. What do you configure?"
    a: "A **network function group** holding the firewall VPC attachment, and a `send-via` segment action."
    facts: [nfg, actions]
  - id: cloud-wan-012
    q: "In AWS Cloud WAN, traffic from a segment to the internet must go through an inspection VPC. Is the action send-via or send-to?"
    a: "**send-to**.\n`send-via` is for traffic between VPCs, `send-to` for traffic leaving the cloud."
    facts: [actions]
  - id: cloud-wan-013
    q: "A rule says traffic between two Regions on Cloud WAN must be inspected in both Regions. Which service insertion mode fits?"
    a: "**Dual-hop**.\nIt needs an inspection attachment at both edges. Single-hop passes only one."
    facts: [hops]
  - id: cloud-wan-014
    q: "Two VPCs in the same Cloud WAN segment reach each other directly although a send-via action exists. What setting is missing?"
    a: "Isolated attachments on the segment.\nWithout it, same-segment VPCs bypass the network function group."
    trap: true
    facts: [insertion-needs]
  - id: cloud-wan-015
    q: "A Cloud WAN send-via policy deploys successfully but all matched traffic is lost. The network function group has no attachment. Is that expected?"
    a: "Yes. The deployment succeeds, and traffic to the empty group is blackholed until attachments join it."
    trap: true
    facts: [insertion-needs]
  - id: cloud-wan-016
    q: "A company wants to move from peered transit gateways to Cloud WAN without a single cutover. What is the first building block in each Region?"
    a: "Peer the transit gateway with the core network edge of the same Region and attach its route tables to segments.\nBoth networks can then run side by side."
    facts: [tgw-peering]
  - id: cloud-wan-017
    q: "During a migration, transit gateways have both inter-Region peering and Cloud WAN peering. Traffic still uses the old peering. Why?"
    a: "The old peering uses **static routes**, which the transit gateway prefers over Cloud WAN's dynamic ones.\nRemove them to shift traffic."
    trap: true
    facts: [cutover]
  - id: cloud-wan-018
    q: "What drives the cost of an AWS Cloud WAN network that has edges in three Regions and VPCs exchanging data between them?"
    a: "Edge hours, attachment hours, per-GB processing and inter-Region data transfer."
    facts: [price]
  - id: cloud-wan-019
    q: "A Cloud WAN change set lists what will be modified, but the team needs to see which routes would be added or removed before deploying. What fits?"
    a: "**Policy Dry Run**.\nIt compares predicted routes with live ones and does not touch traffic."
    facts: [dry-run]
  - id: cloud-wan-020
    q: "An alarm on AWS Cloud WAN dropped traffic is created in the Region of the attached VPC and never gets data. Where should it be?"
    a: "In **US West (Oregon)**, where Cloud WAN publishes its CloudWatch metrics outside GovCloud."
    trap: true
    facts: [metrics, metric-names]
---
Service insertion sends Cloud WAN traffic through firewalls by policy. This section also covers moving from Transit Gateway, what Cloud WAN costs and how to operate changes safely.

### How it works

1. Tag the inspection VPC attachment so that it joins a network function group.
2. Add a `send-via` or `send-to` segment action. Cloud WAN installs the routes.
3. To migrate, create core network edges, peer each transit gateway in its Region, and attach route tables to segments.
4. Remove static routes on the old inter-Region peerings, then move VPC attachments in phases.
5. Before any change, create a policy version, review its change set and Dry Run, then apply. Keep the previous version to restore.

### Exam cues

- If the question says inspect traffic between segments with a firewall, think network function group, because Cloud WAN handles the routing.
- If the question says stateful firewall sees only one direction, think appliance mode on the inspection VPC, because service insertion needs it there.
- If the question says keep one Region on Transit Gateway, think peering and route table attachments, because both can run together.
- If the question says react to network changes, think EventBridge events, because Cloud WAN sends its topology, route and policy events there.

### Remember

- One attachment per network function group per Region.
- Single-hop inspects once, dual-hop inspects at both edges.
- Cost: edge hour, attachment hour, per GB, inter-Region transfer.
- Metrics live in US West (Oregon).

> **Trap:** A policy change can reroute many Regions at once. Stage it as a new version, check it, and be ready to restore the old one.
