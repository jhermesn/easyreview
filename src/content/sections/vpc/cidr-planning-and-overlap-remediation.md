---
title: CIDR planning at scale and fixing overlapping networks
level: professional
order: 210
facts:
  - id: secondary
    text: "A VPC IPv4 block is /16 to /28. More blocks can be added, but the block the VPC was created with cannot be disassociated, and an existing block cannot be resized."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-cidr-blocks.html
  - id: shared-space
    text: "A VPC that uses an RFC 1918 range can add a block from 100.64.0.0/10, but not one from a different RFC 1918 range."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-cidr-blocks.html
  - id: reserved
    text: "The first four addresses and the last address of every subnet CIDR block cannot be assigned to resources."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
  - id: tiers
    text: "A public subnet routes directly to an internet gateway, a private subnet does not, and an isolated subnet has no route outside its VPC."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html
  - id: tgw-subnet
    text: "AWS recommends a separate small subnet, for example /28, in each zone for a transit gateway attachment, which leaves more addresses for workloads."
    source: https://docs.aws.amazon.com/vpc/latest/tgw/tgw-best-design-practices.html
  - id: hierarchy
    text: "A hierarchical, contiguous address plan, for example a block per Region divided by department or environment, lets routes and security rules be summarized and helps manage quotas."
    source: https://aws.amazon.com/blogs/networking-and-content-delivery/amazon-vpc-ip-address-manager-best-practices/
  - id: peering-overlap
    text: "A VPC peering connection cannot be created when any CIDR blocks of the two VPCs overlap, even if only non-overlapping blocks or IPv6 would be used."
    source: https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html
  - id: private-nat
    text: "Overlapping networks can communicate by sending traffic through a private NAT gateway in a routable subnet, then a transit gateway, to a load balancer in a routable subnet of the destination VPC."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-scenarios.html
  - id: nat-initiation
    text: "Connections through a NAT gateway must be initiated from the VPC that contains it."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html
  - id: privatelink-cross-region
    text: "An endpoint service behind a Network Load Balancer can be made available in other Regions, where consumers reach it through an interface endpoint."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-share-your-services.html
  - id: lattice
    text: "Amazon VPC Lattice works with overlapping CIDR ranges."
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/what-is-vpc-lattice.html
cards:
  - id: vpc-204
    q: An Amazon VPC was created with a CIDR block that is too small and badly chosen. Can the team resize or remove that first block?
    a: "No. It can only add more blocks.\nTo get rid of the original range, build a new VPC and move the workloads."
    trap: true
    facts: [secondary]
  - id: vpc-205
    q: A VPC in 10.0.0.0/8 needs many more addresses for containers, and free private space in the company is scarce. Which extra range can the Amazon VPC take?
    a: "A block from `100.64.0.0/10`.\nA block from 172.16.0.0/12 or 192.168.0.0/16 is not allowed there."
    facts: [shared-space]
  - id: vpc-206
    q: An Amazon VPC needs a Transit Gateway attachment in each Availability Zone. Which subnets should hold the attachments?
    a: "A dedicated small subnet, such as a /28, in each zone.\nWorkload subnets keep their addresses."
    facts: [tgw-subnet]
  - id: vpc-207
    q: A database subnet in an Amazon VPC must have no route to anything outside the VPC. What kind of subnet is this?
    a: "An isolated subnet.\nA private subnet only lacks a direct internet gateway route and may still have other routes out."
    facts: [tiers]
  - id: vpc-208
    q: A company will add many Amazon VPCs across Regions and environments and wants short route tables. How should it assign CIDR blocks?
    a: "Hierarchically, in contiguous blocks per Region and then per environment.\nEach level can be summarized."
    facts: [hierarchy]
  - id: vpc-209
    q: Two VPCs overlap on one CIDR block. Can VPC peering connect them by using their other, non-overlapping blocks?
    a: "No. The peering connection cannot be created.\nOne overlap is enough, even if traffic would not use it."
    trap: true
    facts: [peering-overlap]
  - id: vpc-210
    q: Hosts in an Amazon VPC with an overlapping range must call an HTTP service in another such VPC over Transit Gateway. Which pattern fits?
    a: "Private NAT gateway in a routable subnet, then Transit Gateway to a load balancer in the other VPC.\nThe source and destination both use unique addresses."
    facts: [private-nat]
  - id: vpc-211
    q: A private NAT gateway lets an overlapping Amazon VPC reach a partner network. Can the partner side open new connections back through it?
    a: "No. Connections start only from the VPC with the NAT gateway.\nTwo-way initiation needs another path."
    trap: true
    facts: [nat-initiation]
  - id: vpc-212
    q: Two VPCs in different Regions have the same CIDR, and one needs one TCP service from the other. What avoids renumbering?
    a: "An endpoint service behind an NLB, with cross-Region access, and an interface endpoint in the consumer VPC.\nPeering and Transit Gateway need routable, distinct ranges."
    facts: [privatelink-cross-region, peering-overlap]
---

Address planning picks ranges that never collide as accounts and links multiply. When two networks already overlap, routing cannot join them, so you publish a service, translate addresses or renumber.

### How it works

1. Reserve a large contiguous block per Region, then smaller blocks per environment and account.
2. In each zone, create tiers: public, private, isolated data and a small subnet for transit gateway attachments.
3. Count five reserved addresses in every subnet.
4. For an existing overlap, pick the narrowest remedy that carries the needed traffic.

| Need across overlapping networks | Choose |
|---|---|
| One TCP service | PrivateLink endpoint service |
| HTTP services with their own access rules | VPC Lattice |
| Outbound flows from one side over Transit Gateway | Private NAT gateway plus load balancer |
| Full two-way routing | New VPC with unique ranges, then migrate |

### Exam cues

- If the question says overlapping VPCs and one service, think PrivateLink or VPC Lattice, because no routes between the ranges are needed.
- If the question says one side only starts connections through a transit gateway, think private NAT gateway, because it translates the source address.
- If the question says any host must reach any host, think renumbering, because the other remedies expose only selected flows.

### Remember

- VPC blocks: /16 to /28; the first block stays.
- Do not mix RFC 1918 ranges in one VPC; `100.64.0.0/10` can be added.
- Five addresses per subnet are reserved.
- Attachment subnets: small, for example /28.

> **Trap:** More specific routes do not fix an overlap. Peering cannot be created between overlapping VPCs.
