---
title: Moving a network to IPv6 in phases
level: professional
order: 220
facts:
  - id: steps
    text: "Adding IPv6 to an IPv4 VPC means associating IPv6 CIDRs with the VPC and subnets, updating route tables, updating security group rules and then assigning IPv6 addresses to instances."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-migrate-ipv6-add.html
  - id: routes
    text: "For IPv6, a public subnet routes ::/0 to the internet gateway and a private subnet routes internet-bound traffic to an egress-only internet gateway."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-migrate-ipv6-add.html
  - id: rules
    text: "Security groups need rules for IPv6 addresses, and custom network ACLs also need their own IPv6 rules."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-migrate-ipv6-add.html
  - id: sources
    text: "A VPC IPv6 CIDR can be Amazon-provided, allocated from an IPAM pool or taken from your own BYOIP range. Subnets then use /64 or other supported blocks from it."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-migrate-ipv6-add.html
  - id: no-migration
    text: "IPv4 cannot be disabled for a VPC and its subnets, and there is no migration path from an IPv4-only subnet to an IPv6-only subnet."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-migrate-ipv6.html
  - id: nitro
    text: "An instance in an IPv6-only subnet gets an IPv6 address and no IPv4 address, and must be built on the Nitro System."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/create-subnets.html
  - id: imds
    text: "The IPv6 instance metadata endpoint, fd00:ec2::254, stays disabled until you enable it, even for an instance launched into an IPv6-only subnet."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html
  - id: dns
    text: "The Amazon-provided DNS resolver has the IPv6 address fd00:ec2::253."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/AmazonDNS-concepts.html
  - id: nat64
    text: "With DNS64 on a subnet and a route for 64:ff9b::/96 to a NAT gateway, workloads that have only IPv6 can call services that have only IPv4."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-nat64-dns64.html
  - id: global
    text: "Amazon-provided IPv6 addresses are globally unique and advertised on the internet. Routing, security groups and network ACLs control whether a resource is reachable."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-ip-addressing.html
  - id: ipv4-price
    text: "AWS charges an hourly price for each public IPv4 address, both in use and idle."
    source: https://aws.amazon.com/vpc/pricing/
  - id: eigw-price
    text: "An egress-only internet gateway has no charge, although data transfer charges apply."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/egress-only-internet-gateway.html
  - id: amazon-block
    text: "The IPv6 block that Amazon provides for a VPC has a fixed size of /56, which has room for 256 subnets of size /64."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/create-vpc.html
cards:
  - id: vpc-213
    q: A team added IPv6 CIDRs to its Amazon VPC and subnets and updated routes, but IPv6 clients still cannot connect. IPv4 works. Which rules should be checked?
    a: "IPv6 rules in the security groups and custom network ACLs.\nA rule for `0.0.0.0/0` does not match IPv6 sources."
    facts: [rules, steps]
  - id: vpc-214
    q: A team wants to convert an existing IPv4-only Amazon VPC subnet into an IPv6-only subnet. Can it?
    a: "No. There is no migration path.\nCreate new IPv6-only subnets and move workloads into them."
    trap: true
    facts: [no-migration]
  - id: vpc-215
    q: An older non-Nitro instance type must move into an IPv6-only Amazon VPC subnet. What blocks the move?
    a: "IPv6-only subnets need Nitro-based instances.\nChange the instance type or keep it in a dual-stack subnet."
    facts: [nitro]
  - id: vpc-216
    q: An application in an IPv6-only Amazon VPC subnet cannot read instance metadata at `fd00:ec2::254`. What should be checked on the instance?
    a: "Enable the IPv6 metadata endpoint.\nIt stays disabled even in an IPv6-only subnet until you turn it on."
    trap: true
    facts: [imds]
  - id: vpc-217
    q: A company wants its Amazon VPC IPv6 space to come from its own registered range, so that partners keep seeing its prefixes. Which CIDR source fits?
    a: "A BYOIP IPv6 range, directly or through an IPAM pool.\nAn Amazon-provided block is not yours."
    facts: [sources]
  - id: vpc-218
    q: Does adding IPv6 to an Amazon VPC let a team remove IPv4 from that VPC to stop using it?
    a: "No. IPv4 cannot be disabled for a VPC and its subnets.\nThe VPC runs dual-stack; only new subnets can be IPv6-only."
    trap: true
    facts: [no-migration]
  - id: vpc-219
    q: A team wants to cut Amazon VPC public IPv4 charges for instances that only start connections to IPv6 services. What can replace their public IPv4 addresses?
    a: "IPv6 addresses with an egress-only internet gateway.\nPublic IPv4 addresses bill hourly; the egress-only gateway has no charge, though data transfer applies."
    facts: [ipv4-price, eigw-price, routes]
  - id: vpc-270
    q: "How many /64 subnets fit in the IPv6 block that Amazon provides for a VPC?"
    a: "256. The Amazon-provided block is a **/56**, and the 8 bits between /56 and /64 number the subnets."
    facts: [amazon-block]
---

IPv6 adoption adds a second address family next to IPv4, one tier at a time. Since the two work independently, each step needs its own routes, rules and names.

### How it works

1. Associate IPv6 CIDRs with the VPC and subnets.
2. Route `::/0` to the internet gateway for public subnets and to an egress-only internet gateway for private ones.
3. Add IPv6 rules to security groups and network ACLs, and publish AAAA records.
4. Assign IPv6 addresses to instances. Start with the public tier, then private tiers.
5. Create new IPv6-only subnets where every dependency supports IPv6, with DNS64 and NAT64 for IPv4-only targets.

| Workload | Subnet choice |
|---|---|
| Needs IPv4 and IPv6 clients | Dual-stack |
| Has no IPv4 need, on Nitro | IPv6-only, with NAT64 if it calls IPv4 services |
| Older non-Nitro instance | Dual-stack |

### Exam cues

- If the question says outbound only over IPv6, think egress-only internet gateway, because there is no IPv6 NAT to hide behind.
- If the question says IPv6-only workload calls an IPv4 API, think DNS64 plus NAT gateway.
- If the question says IPv4 works but IPv6 does not, think missing IPv6 route or rule.

### Remember

- IPv4 cannot be disabled on a VPC.
- No in-place change from IPv4-only subnet to IPv6-only.
- IPv6-only subnets: Nitro instances; enable the IPv6 metadata endpoint.
- DNS resolver over IPv6: `fd00:ec2::253`.
- Egress-only internet gateway: no charge; data transfer applies.
- Amazon-provided IPv6 block: /56, or 256 subnets of /64.

> **Trap:** IPv6 addresses are not hidden by NAT. Security groups, network ACLs and routes are the boundary.
