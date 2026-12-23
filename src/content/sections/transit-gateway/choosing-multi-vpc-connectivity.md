---
title: Peering, Transit Gateway, PrivateLink, shared VPC, Lattice or Cloud WAN
level: professional
order: 30
facts:
  - id: peering-mesh
    text: VPC peering is not transitive, a full mesh of n VPCs needs n(n-1)/2 connections, and a VPC can have at most 125 active peering connections.
    source: https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/vpc-peering.html
  - id: peering-cost
    text: Creating a VPC peering connection is free, and data transfer over it that stays in one Availability Zone is free, even between accounts.
    source: https://docs.aws.amazon.com/vpc/latest/peering/what-is-vpc-peering.html
  - id: peering-overlap
    text: A VPC peering connection cannot be created between VPCs whose CIDR blocks overlap.
    source: https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html
  - id: tgw-scale
    text: Transit Gateway is a Regional hub that can connect thousands of VPCs and uses route tables to control which of them can reach each other.
    source: https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/transit-gateway.html
  - id: tgw-bill
    text: Transit Gateway bills an hourly fee per VPC attachment to the VPC owner and a per-GB data processing fee to the VPC owner who sends the traffic.
    source: https://aws.amazon.com/transit-gateway/pricing/
  - id: shared-roles
    text: With VPC sharing, subnets are shared to accounts of the same organization; the owner controls route tables and transit gateway attachments, which participants cannot change.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-share-limitations.html
  - id: shared-quotas
    text: Standard VPC quotas apply to shared subnets, and by default a VPC can be shared with 100 participant accounts.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html
  - id: shared-benefit
    text: VPC sharing removes connectivity between separate VPCs for the workloads that share it, and traffic between accounts in the same Availability Zone has no data transfer charge.
    source: https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/amazon-vpc-sharing.html
  - id: privatelink
    text: PrivateLink gives consumer VPCs one-way access to a specific service, so only consumers start connections, and it works when the VPC address ranges overlap.
    source: https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/aws-privatelink.html
  - id: lattice
    text: VPC Lattice connects clients to services through a service network, supports overlapping CIDR blocks and can apply IAM auth policies to the service network and to each service.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/what-is-vpc-lattice.html
  - id: cloudwan
    text: Cloud WAN builds a global network from a central policy, with a core network edge per Region that AWS peers with the others and bills by the hour.
    source: https://aws.amazon.com/cloud-wan/pricing/
  - id: longest-prefix
    text: A VPC route table uses the most specific route that matches the destination, known as longest prefix match.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html
cards:
  - id: transit-gateway-021
    q: "Three VPCs must reach each other with no traffic crossing a middle VPC, and the set will not grow. Which connectivity costs least to run?"
    a: "**VPC peering**, one connection per pair.\nIt has no connection fee, and same-zone data transfer is free."
    facts: [peering-cost, peering-mesh]
  - id: transit-gateway-022
    q: "Twenty VPCs must all reach each other over VPC peering alone. How many peering connections does that take, and what caps the design?"
    a: "**190**, from n(n-1)/2 for a full mesh.\nA VPC can have at most 125 active peering connections. A Transit Gateway connects thousands of VPCs."
    facts: [peering-mesh, tgw-scale]
  - id: transit-gateway-023
    q: "Hundreds of VPCs across accounts in one Region need routed connectivity with separate production and test domains. Peering, Transit Gateway or PrivateLink?"
    a: "**Transit Gateway**, with separate route tables.\nA peering mesh grows with the square of the VPC count, and PrivateLink only exposes single services."
    facts: [tgw-scale, peering-mesh, privatelink]
  - id: transit-gateway-024
    q: "Two VPCs have the same CIDR block and one needs to call a single TCP service in the other. Does attaching both to a Transit Gateway or peering them solve it?"
    a: "No. Use **PrivateLink**.\nPeering refuses overlapping ranges, while an interface endpoint exposes only that service and ignores the overlap."
    trap: true
    facts: [privatelink, peering-overlap]
  - id: transit-gateway-025
    q: "Services in many accounts, some with overlapping CIDR blocks, call each other over HTTP and each call must be authorized with IAM. PrivateLink or VPC Lattice?"
    a: "**VPC Lattice**.\nA service network connects them despite the overlap, and auth policies control who may call each service."
    facts: [lattice]
  - id: transit-gateway-026
    q: "Accounts in one organization run tightly coupled applications and the network team wants one VPC with few connections and low data transfer cost. What fits?"
    a: "**VPC sharing**: share subnets through AWS RAM.\nNo inter-VPC connection is needed, and same-zone traffic between accounts is free."
    facts: [shared-benefit, shared-roles]
  - id: transit-gateway-027
    q: "A participant account in a shared VPC wants to add its own route and attach a transit gateway to its subnet. Can it?"
    a: "No. The VPC owner controls route tables and transit gateway attachments.\nUse a separate VPC if the team needs that control."
    trap: true
    facts: [shared-roles]
  - id: transit-gateway-028
    q: "Two VPCs attached to a Transit Gateway exchange very large data volumes, while other VPCs use little. How can that pair cost less without removing the hub?"
    a: "Add a **VPC peering** connection for the pair with more specific routes to it.\nLongest prefix match moves that traffic off the gateway and its per-GB processing fee."
    facts: [longest-prefix, tgw-bill, peering-cost]
diagrams:
  - id: more-specific-route
    title: One busy pair moves to peering
    width: 800
    height: 260
    nodes:
      - { id: a, label: VPC A, x: 30, y: 100, w: 150, h: 72, tone: network }
      - { id: hub, label: Transit gateway, icon: transit-gateway, x: 320, y: 20, w: 170, h: 72, tone: network }
      - { id: b, label: VPC B, x: 620, y: 100, w: 150, h: 72, tone: network }
      - { id: others, label: Other VPCs, x: 320, y: 172, w: 170, h: 60, tone: neutral }
    edges:
      - { from: a, to: b, step: 1 }
      - { from: a, to: hub, step: 2 }
      - { from: hub, to: others, step: 3 }
    steps:
      - VPC A sends traffic for VPC B's range over the peering connection, because that route is the most specific.
      - Traffic for the broader range goes to the transit gateway.
      - The transit gateway forwards it to the other VPCs.
    facts: [longest-prefix, tgw-bill]
---
Several AWS services connect VPCs. They differ in layer: peering, Transit Gateway, Cloud WAN and shared VPCs give network access, while PrivateLink and VPC Lattice give access to services.

### How it works

Decide in this order.

1. **Overlap:** if ranges overlap, only the service-level options below work without renumbering.
2. **Layer:** need one service, or routed access to whole networks?
3. **Scale:** count VPCs and Regions, now and later.
4. **Operator:** who controls routes and policy?
5. **Volume:** estimate GB per month, because per-GB fees can outweigh hourly ones.

| Option | Fits | Watch out |
|---|---|---|
| VPC peering | Few VPCs, heavy traffic | Not transitive, no overlap, mesh growth |
| Transit Gateway | Many VPCs, segmentation, hybrid hub | Fee per attachment hour and per GB |
| Shared VPC | Trusted accounts of one organization | Owner controls routes |
| PrivateLink | One service, one-way access | Not routed network access |
| VPC Lattice | Service-to-service with IAM policies | Service network, not routing |
| Cloud WAN | Many Regions, one policy | Core network edge fee per Region |

### Exam cues

- If the question says overlapping ranges and one service, think PrivateLink, because it needs no routed network.
- If the question says service-to-service authorization, think VPC Lattice, because it takes IAM auth policies.
- If the question says lower the bill for one busy VPC pair, think peering beside the hub, because the specific route wins.
- If the question says avoid running any connection between account VPCs, think shared VPC.

### Remember

- Peering: free to create, same-zone transfer free, 125 per VPC at most, not transitive.
- Transit Gateway: attachment hour paid by the VPC owner, per GB by the sender.
- Shared VPC: same organization, owner keeps routes, 100 participant accounts by default.
- PrivateLink and Lattice work with overlapping ranges.

> **Trap:** Adding a Transit Gateway to reach one service in a VPC with overlapping addresses does not work and does not limit access to that service.
