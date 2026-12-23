---
title: Route 53 Profiles and DNS design for many accounts
level: professional
order: 140
facts:
  - id: profile
    text: A Route 53 Profile holds private hosted zones, forwarding and system Resolver rules, DNS Firewall rule groups, query logging configurations and interface VPC endpoints, and applies them to the VPCs it is associated with.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/profiles.html
  - id: profile-share
    text: A Profile is shared through AWS RAM with accounts in the same Region, read-only so they can associate it, or with admin permissions so they can also change it.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/sharing-profiles.html
  - id: profile-two
    text: Since November 2026 a VPC can have more than one Profile, each association with a priority from 100 to 9900 where a lower value is evaluated first.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/History.html
  - id: profile-first
    text: A VPC takes up to two Profiles, and for each query VPC Resolver uses the first one in priority order with a matching rule or private zone, even if the next has a more specific match.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/profiles.html
  - id: profile-local
    text: Between a matching Profile setting and the VPC's own setting, the most specific domain name wins, and the VPC setting wins when both are equally specific.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/profiles.html
  - id: shared-outbound
    text: Sharing a forwarding rule also shares its outbound endpoint indirectly, so one outbound endpoint in a Region can serve VPCs of many accounts.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-choose-vpc.html
  - id: no-plus-two
    text: Forwarding private DNS queries from on premises or from other VPC DNS servers to a VPC+2 address is not supported; use an inbound endpoint.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-overview-DSN-queries-to-vpc.html
  - id: loop
    text: Associating a forwarding rule with the same VPC as the inbound endpoint it points to, directly or through an on-premises DNS server, can loop queries between the endpoints.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-resolver-endpoints.html
  - id: qps
    text: Each endpoint IP address processes up to 10,000 UDP queries per second, and the actual rate varies with the query, response and target servers.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DNSLimitations.html
  - id: tracking
    text: When security group connection tracking is enforced or queries pass through a Network Load Balancer, an endpoint IP address can handle as few as 1,500 queries per second.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-resolver-endpoint-scaling.html
  - id: doh
    text: Resolver endpoints can use DNS over HTTPS to encrypt queries, with DoH-FIPS available for inbound endpoints only.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-choose-vpc.html
  - id: system-rule
    text: A system rule for a subdomain makes VPC Resolver resolve it itself although a forwarding rule covers the parent domain.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-overview-forward-vpc-to-network-using-rules.html
cards:
  - id: route53-106
    q: "Hundreds of VPCs in one Region, across many accounts, need the same private hosted zones, Resolver rules and DNS Firewall rule groups. What applies them together?"
    a: "A **Route 53 Profile** shared through AWS RAM and associated with each VPC."
    facts: [profile, profile-share]
  - id: route53-107
    q: "A VPC has a Route 53 Profile with a forwarding rule for corp.example.com and its own rule for the same name. Which applies?"
    a: "The **VPC's own** rule.\nWith equal specificity the local setting wins. A more specific Profile name would win instead."
    trap: true
    facts: [profile-local]
  - id: route53-108
    q: "Route 53 Profile A (priority 100) has a rule for example.com. Profile B (priority 200) on the same VPC has one for test.example.com. Which handles test.example.com?"
    a: "**Profile A**.\nThe first Profile with a match is used, even if a later one is more specific."
    trap: true
    facts: [profile-first, profile-two]
  - id: route53-109
    q: "Many accounts must forward a corporate domain to on-premises DNS. Does each account need its own Route 53 Resolver outbound endpoint?"
    a: "No. Create the endpoint once and share the forwarding rules through AWS RAM.\nThe rule carries the endpoint with it."
    facts: [shared-outbound]
  - id: route53-110
    q: "On-premises DNS servers forward an AWS private zone to the VPC+2 address over Direct Connect and get unreliable answers. What should they target?"
    a: "A Route 53 Resolver **inbound endpoint**.\nForwarding to VPC+2 from outside the VPC is not supported."
    trap: true
    facts: [no-plus-two]
  - id: route53-111
    q: "A Route 53 Resolver rule sends example.com to the inbound endpoint of VPC A, and the rule is associated with VPC A. What goes wrong?"
    a: "Queries can **loop** between the outbound and inbound endpoints.\nDo not associate the rule with the endpoint's VPC."
    trap: true
    facts: [loop]
  - id: route53-112
    q: "A Route 53 Resolver endpoint loses queries far below 10,000 per second per IP address. Its security group allows only specific sources. What is the likely limit?"
    a: "**Connection tracking**, which can cut capacity to about 1,500 per IP.\nUse rules that leave connections untracked, or add IP addresses."
    facts: [tracking, qps]
  - id: route53-113
    q: "A security rule requires encrypted DNS between on-premises resolvers and AWS. Can a Route 53 Resolver inbound endpoint do it?"
    a: "Yes. Choose the **DoH** protocol, or DoH-FIPS where FIPS is required."
    facts: [doh]
  - id: route53-114
    q: "A Route 53 Resolver rule forwards example.com on premises, but aws.example.com must be answered by VPC Resolver. What do you add?"
    a: "A **system rule** for aws.example.com."
    facts: [system-rule]
diagrams:
  - id: central-dns
    title: Central DNS for many accounts
    width: 800
    height: 250
    nodes:
      - { id: onprem, label: On-premises DNS, x: 20, y: 90, w: 160, h: 72, tone: neutral }
      - { id: hub, label: DNS VPC, x: 310, y: 90, w: 160, h: 72, tone: network, icon: route-53 }
      - { id: spoke, label: Workload VPCs, x: 610, y: 90, w: 160, h: 72, tone: network }
    edges:
      - { from: spoke, to: hub, step: 1 }
      - { from: hub, to: onprem, step: 2 }
    steps:
      - Workload VPCs ask their own VPC Resolver, which applies the shared forwarding rule.
      - The query leaves through the outbound endpoint in the DNS VPC to on-premises DNS.
    facts: [shared-outbound]
---
With many accounts, DNS settings drift when each VPC is configured by hand. Route 53 Profiles and shared rules apply one design to all of them, with the endpoints built once.

### How it works

1. Build inbound and outbound Resolver endpoints once per Region in a central DNS VPC.
2. Create forwarding rules and share them with AWS Resource Access Manager (RAM), or put them in a Profile.
3. Add private hosted zones, firewall rule groups and logging to the Profile.
4. Share the Profile and associate it with the workload VPCs. They keep using their own VPC Resolver.
5. Point on-premises forwarders at the inbound endpoint addresses.
6. Watch query volume and add endpoint addresses before the per-address limit.

| Need | Option |
|---|---|
| One set of DNS settings on many VPCs | Profile |
| Only forwarding rules in other accounts | RAM rule sharing |
| On premises resolves AWS names | Inbound endpoint |
| Exception inside a forwarded domain | System rule |

### Exam cues

- If the question says apply consistent DNS settings to many VPCs and accounts, think Profile.
- If the question says avoid an outbound endpoint per account, think shared rules.
- If the question says queries bounce between endpoints, think a rule associated with the inbound endpoint's VPC.
- If the question says endpoint drops queries at low rates, think connection tracking.

### Remember

- Up to two Profiles per VPC since November 2026, lower priority value first.
- Most specific name wins; the VPC setting wins a tie.
- 10,000 UDP queries per second per endpoint IP, about 1,500 with connection tracking.

> **Trap:** Do not forward queries from outside a VPC to its VPC+2 address. Use an inbound endpoint.
