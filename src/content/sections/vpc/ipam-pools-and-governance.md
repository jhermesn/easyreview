---
title: IPAM pools, allocation rules and organization governance
level: professional
order: 200
facts:
  - id: scopes
    text: "An IPAM starts with a default public scope and a default private scope. Each scope is the IP space of one network, so the same addresses can be reused across unconnected networks in separate scopes without conflict."
    source: https://docs.aws.amazon.com/vpc/latest/ipam/how-it-works-ipam.html
  - id: pool-locale
    text: "A pool's locale is the Region where it can allocate. A VPC can take a CIDR only from a pool whose locale matches the VPC Region, and a chosen locale cannot be changed."
    source: https://docs.aws.amazon.com/vpc/latest/ipam/create-top-ipam.html
  - id: rules
    text: "Pool allocation rules can set minimum, default and maximum netmask lengths, required tags, the locale and automatic import of discovered resources. They decide whether a resource is compliant."
    source: https://docs.aws.amazon.com/vpc/latest/ipam/create-top-ipam.html
  - id: states
    text: "IPAM shows resources as managed (CIDR from a pool), unmanaged or ignored. It reports managed CIDRs as compliant or noncompliant and checks unmanaged CIDRs for overlap too."
    source: https://docs.aws.amazon.com/vpc/latest/ipam/monitor-cidr-compliance-ipam.html
  - id: no-resize
    text: "The size of an existing VPC IPv4 CIDR block cannot be increased or decreased, and the primary CIDR block cannot be disassociated."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-cidr-blocks.html
  - id: delegate
    text: "The Organizations management account delegates a member account as the IPAM account. The management account itself cannot be the IPAM account. IPAM then monitors address use across member accounts."
    source: https://docs.aws.amazon.com/vpc/latest/ipam/enable-integ-ipam.html
  - id: share
    text: "IPAM pools are shared through AWS RAM with accounts or organizational units, after the Organizations integration. The resource share must be created in the IPAM home Region."
    source: https://docs.aws.amazon.com/vpc/latest/ipam/share-pool-ipam.html
  - id: scp
    text: "An SCP can deny ec2:CreateVpc and ec2:AssociateVpcCidrBlock unless the condition key ec2:Ipv4IpamPoolId names the approved pool."
    source: https://docs.aws.amazon.com/vpc/latest/ipam/scp-ipam.html
  - id: contiguous
    text: "An IPAM public pool can hold an Amazon-provided contiguous public IPv4 block, from which sequential Elastic IP addresses are allocated, so partners can allow one prefix instead of a list of addresses. These blocks are charged."
    source: https://docs.aws.amazon.com/vpc/latest/ipam/tutorials-eip-pool.html
  - id: tiers
    text: "The IPAM Free Tier covers a single Region and account, including BYOIP management. The Advanced Tier adds features such as private IPv4 management and IP history across Regions and accounts, billed hourly per active IP address."
    source: https://aws.amazon.com/vpc/pricing/
  - id: insights
    text: "Public IP Insights shows public IPv4 addresses used by services in all Regions, for the whole organization when IPAM is integrated with it, and recommends releasing unused Elastic IP addresses."
    source: https://docs.aws.amazon.com/vpc/latest/ipam/view-public-ip-insights.html
  - id: insights-free
    text: "Public IP Insights covers several Regions and accounts of an AWS Organization even in the IPAM Free Tier, although other Free Tier features cover one Region and one account."
    source: https://aws.amazon.com/vpc/pricing/
cards:
  - id: vpc-194
    q: A network team using Amazon VPC IPAM must track two unconnected networks that use the same private range. How can it record both without an IPAM overlap?
    a: "Put each network in its own private scope.\nA scope stands for one network, so equal addresses in different scopes do not conflict."
    facts: [scopes]
  - id: vpc-195
    q: A VPC in one Region must take its CIDR from an Amazon VPC IPAM pool, but the only pool has a different Region as its locale. What is needed?
    a: "A pool whose locale is the VPC's Region.\nThe locale limits where a pool allocates, and it cannot be changed afterwards."
    trap: true
    facts: [pool-locale]
  - id: vpc-196
    q: Every VPC taken from an Amazon VPC IPAM pool must have a cost tag and be no larger than a /22. What enforces this at the pool?
    a: "Allocation rules on the pool.\nSet the required tags and the netmask length limits."
    facts: [rules]
  - id: vpc-197
    q: Amazon VPC IPAM marks a VPC CIDR as overlapping. Does IPAM move the VPC to a free range?
    a: "No. It reports the overlap.\nA CIDR block cannot be resized and the primary one cannot be removed, so plan a migration."
    trap: true
    facts: [states, no-resize]
  - id: vpc-198
    q: An organization wants Amazon VPC IPAM run by its network team. Should the IPAM account be the AWS Organizations management account?
    a: "No. Delegate a member account.\nThe management account makes the delegation and cannot be the IPAM account."
    trap: true
    facts: [delegate]
  - id: vpc-199
    q: Accounts in one organizational unit must allocate VPC CIDRs from a central Amazon VPC IPAM pool. How do they get access?
    a: "Share the pool with the OU through AWS RAM.\nIntegrate IPAM with Organizations first and create the share in the IPAM home Region."
    facts: [share]
  - id: vpc-200
    q: Member accounts must not create a VPC outside an approved Amazon VPC IPAM pool. Which preventive control does this?
    a: "An SCP that denies `ec2:CreateVpc` and `ec2:AssociateVpcCidrBlock` unless `ec2:Ipv4IpamPoolId` is that pool.\nAllocation rules act on the pool, so they do not stop a manual CIDR."
    facts: [scp, rules]
  - id: vpc-201
    q: A partner firewall should allow one short prefix that covers the Elastic IP addresses of current and future Amazon VPC NAT gateways. What can provide this?
    a: "Elastic IPs allocated from an IPAM pool with a contiguous public IPv4 block.\nThe addresses are sequential, so one prefix covers them. The block is charged."
    facts: [contiguous]
  - id: vpc-202
    q: A company wants Amazon VPC IPAM to manage private IPv4 space across several accounts and Regions. Is the Free Tier enough?
    a: "No. Use the Advanced Tier.\nPrivate IPv4 management is an Advanced feature, billed per active IP address."
    facts: [tiers]
  - id: vpc-203
    q: A team must find every public IPv4 address used across the accounts and Regions of its organization. Which Amazon VPC IPAM feature shows this?
    a: "Public IP Insights.\nWith IPAM integrated with Organizations, it covers all accounts and flags unused Elastic IPs to release."
    facts: [insights]
  - id: vpc-269
    q: "A company wants to find unused public IPv4 addresses across its AWS Organization at no IPAM cost. Does it need the Amazon VPC IPAM Advanced Tier?"
    a: "No. **Public IP Insights** works across Regions and accounts of the organization in the IPAM Free Tier.\nPrivate IPv4 management and IP history across accounts need the Advanced Tier."
    trap: true
    facts: [insights-free, insights, tiers]
---

Amazon VPC IP Address Manager (IPAM) plans and tracks address space, so that many accounts do not pick the same ranges. Think of it as a tree of address pools with rules on each branch.

### How it works

1. The management account delegates a member account to run IPAM.
2. The IPAM account builds pools inside a scope: a top-level pool, then Regional pools with a locale, then pools per environment or business unit.
3. Allocation rules on a pool limit sizes and require tags.
4. AWS RAM shares a pool with accounts or OUs, which then create VPCs from it.
5. IPAM reports compliance and overlap. An SCP stops VPCs that bypass the pool.

| Need | Use |
|---|---|
| Stop a bad size or missing tag from the pool | Allocation rule |
| Stop VPCs created outside the pool | SCP on `ec2:Ipv4IpamPoolId` |
| Find existing conflicts | Resource overlap and compliance status |
| Find public IPv4 use and cost candidates | Public IP Insights |

### Exam cues

- If the question says a VPC cannot use a pool from another Region, think locale, because allocation needs a matching locale.
- If the question says enforce central addressing in every account, think shared pool plus SCP, because rules alone do not block manual CIDRs.
- If the question says one stable prefix for a partner allowlist, think sequential Elastic IPs from an IPAM pool, because they sit in one block.

### Remember

- Default scopes: one public, one private.
- The IPAM account is a member account, not the management account.
- RAM shares are created in the IPAM home Region.
- Free Tier: single Region and account. Advanced: hourly per active IP.
- Public IP Insights spans the organization even in the Free Tier.

> **Trap:** IPAM detects overlap. It does not renumber a VPC, and an existing CIDR block cannot be resized.
