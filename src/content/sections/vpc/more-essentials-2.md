---
title: VPC connectivity and gateway roles
level: foundational
order: 180
facts:
  - id: nat-gateway-managed
    text: A NAT gateway is managed by AWS with no maintenance; a NAT instance is an EC2 instance the customer manages, including patching.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-comparison.html
  - id: peering-tgw
    text: A VPC peering connection routes traffic between two VPCs, and a transit gateway acts as a central hub routing traffic between VPCs, VPN connections and AWS Direct Connect connections.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html#amazon-vpc-features
  - id: vpn-only
    text: A VPN-only subnet has a route to a Site-to-Site VPN connection through a virtual private gateway and no route to an internet gateway.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html#configure-subnets
  - id: igw
    text: "An internet gateway scales horizontally and is redundant and highly available across the VPC. Internet access also requires public addresses, a suitable subnet route, and security controls permitting the traffic."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html#vpc-igw-internet-access
cards:
  - id: vpc-033
    q: "Who maintains and patches an Amazon VPC NAT instance?"
    a: "The customer maintains and patches the EC2 instance. AWS manages NAT gateways."
    facts: [nat-gateway-managed]
  - id: vpc-049
    q: "A company wants a central hub to route traffic between multiple Amazon VPCs, VPN connections, and AWS Direct Connect. Which component should it use?"
    a: "A transit gateway. It acts as a central hub that routes traffic across VPCs, VPN connections, and Direct Connect."
    facts: [peering-tgw]
  - id: vpc-050
    q: "What route distinguishes a VPN-only Amazon VPC subnet?"
    a: "It routes to a Site-to-Site VPN connection through a virtual private gateway and has no route to an internet gateway."
    facts: [vpn-only]
  - id: vpc-156
    q: "Does an Amazon VPC internet gateway require separate deployments per Availability Zone to achieve high availability?"
    a: "No. The internet gateway is horizontally scaled, redundant, and highly available across the VPC."
    facts: [igw]
revised:
  - date: 2026-11-23
    note: The NAT card now tests maintenance responsibility.
    cards: [vpc-033]
  - date: 2026-11-23
    note: The internet gateway card now tests the attachment limit.
    cards: [vpc-049]
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [vpc-049]
  - date: 2026-11-23
    note: The subnet card now tests VPN-only routing.
    cards: [vpc-050]
---
VPC connectivity components route traffic between VPCs, connected networks and the internet. Their roles differ: AWS manages NAT gateways, while customers manage NAT instances. Peering connects two VPCs, and a transit gateway provides a central routing hub.

### How it works

1. A NAT gateway is managed by AWS. A NAT instance is an EC2 instance that the customer manages and patches.
2. VPC peering routes traffic between two VPCs. A transit gateway routes traffic between VPCs, VPN connections and AWS Direct Connect connections through a central hub.
3. A VPN-only subnet routes to a Site-to-Site VPN connection through a virtual private gateway, and has no route to an internet gateway.
4. An internet gateway scales horizontally and is redundant and highly available across the VPC. Internet access also needs public addresses, a suitable subnet route and security controls that permit the traffic.

### Exam cues

- If the question asks who patches a NAT instance, think the customer, because it is a customer-managed EC2 instance.
- If the question asks for a central hub for VPCs, VPN connections and Direct Connect, think transit gateway, because it routes traffic between them.
- If the question asks what route a VPN-only subnet has, think a Site-to-Site VPN route through a virtual private gateway and no internet gateway route.
- If the question asks whether an internet gateway needs separate deployments for Availability Zones, think no, because it is redundant and highly available across the VPC.

### Remember

- AWS manages NAT gateways; customers manage and patch NAT instances.
- Peering connects two VPCs; a transit gateway is a central hub for VPCs, VPN connections and Direct Connect.
- A VPN-only subnet has a Site-to-Site VPN route and no internet gateway route.
- Internet access needs more than an internet gateway: public addresses, a suitable route and permissive security controls.

> **Trap:** An internet gateway alone does not provide internet access. Public addresses, a suitable subnet route and security controls that permit traffic are also required.
