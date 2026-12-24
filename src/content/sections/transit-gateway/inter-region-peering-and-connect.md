---
title: Transit Gateway peering, SD-WAN Connect and multicast
level: professional
order: 20
facts:
  - id: peer-scope
    text: A transit gateway peering attachment links two transit gateways in the same or different Regions, including another account's, and the owner of the peer gateway must accept the request.
    source: https://docs.aws.amazon.com/vpc/latest/tgw/tgw-peering.html
  - id: peer-static
    text: Peering attachments support only static routes, so each gateway route table needs a route to the peering attachment for the remote destinations, and Transit Gateway peering does not support ECMP.
    source: https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html
  - id: peer-encryption-asn
    text: Inter-Region peering traffic is encrypted with AES-256 at the virtual network layer, and AWS recommends a unique ASN for each peered transit gateway.
    source: https://docs.aws.amazon.com/vpc/latest/tgw/tgw-peering.html
  - id: peer-dns
    text: Transit gateway peering does not support resolving public or private IPv4 DNS host names to private IPv4 addresses across VPCs using Route 53 Resolver in another Region.
    source: https://docs.aws.amazon.com/vpc/latest/tgw/tgw-peering.html
  - id: connect
    text: A Connect attachment links a transit gateway to third-party appliances such as SD-WAN with GRE tunnels and BGP, using a VPC or Direct Connect attachment as transport; static routes and BFD are not supported.
    source: https://docs.aws.amazon.com/vpc/latest/tgw/tgw-connect.html
  - id: connect-limits
    text: Each Connect peer (GRE tunnel) carries up to 5 Gbps, and a Connect attachment has at most four peers, up to 20 Gbps if the transport attachment supports it.
    source: https://docs.aws.amazon.com/vpc/latest/tgw/transit-gateway-quotas.html
  - id: connect-bgp
    text: A Connect peer has two BGP sessions for routing redundancy; with only one configured, the peer might lose connectivity briefly during AWS infrastructure operations.
    source: https://docs.aws.amazon.com/vpc/latest/tgw/tgw-connect.html
  - id: mtu
    text: A transit gateway supports an MTU of 8500 bytes between VPC, Direct Connect, Connect and peering attachments, while VPN traffic can have an MTU of 1500 bytes.
    source: https://docs.aws.amazon.com/vpc/latest/tgw/transit-gateway-quotas.html
  - id: pmtud
    text: Transit gateways support Path MTU Discovery for traffic entering on VPC and Connect attachments, but not on Site-to-Site VPN, Direct Connect or peering attachments.
    source: https://docs.aws.amazon.com/vpc/latest/tgw/transit-gateway-quotas.html
  - id: multicast
    text: Transit gateway multicast domains are defined by subnet and support IGMPv2 or static group membership; multicast is not routed over Direct Connect, VPN, peering or Connect attachments.
    source: https://docs.aws.amazon.com/vpc/latest/tgw/tgw-multicast-overview.html
  - id: ecmp
    text: ECMP aggregates bandwidth across VPN tunnels that use dynamic routing and across Connect peers, and is not supported for static VPN connections.
    source: https://docs.aws.amazon.com/vpc/latest/tgw/transit-gateway-quotas.html
  - id: ecmp-flow
    text: Transit Gateway ECMP picks a path with a 5-tuple hash, so a single TCP or UDP flow stays on one VPN tunnel and cannot exceed that tunnel's bandwidth.
    source: https://aws.amazon.com/blogs/networking-and-content-delivery/introducing-aws-site-to-site-vpn-5-gbps-tunnels-to-support-high-throughput-workloads/
  - id: multipath
    text: "Multipath resilience copies each packet of a cross-Region peering attachment over several paths of the AWS global network and removes the duplicates in the destination Region."
    source: https://docs.aws.amazon.com/vpc/latest/tgw/enable-multipath-resilience-tgw.html
  - id: multipath-both
    text: "Packet replication starts only when both the requester and the accepter have enabled multipath resilience; it applies to peering attachments between supported Regions, not to VPC or other attachments."
    source: https://docs.aws.amazon.com/vpc/latest/tgw/enable-multipath-resilience-tgw.html
cards:
  - id: transit-gateway-012
    q: "You create a transit gateway peering attachment between two Regions and the peer accepts it, but no traffic crosses. What is missing?"
    a: "**Static routes** to the peering attachment in the transit gateway route tables.\nPeering does not exchange routes dynamically."
    trap: true
    facts: [peer-static, peer-scope]
  - id: transit-gateway-013
    q: "After peering two transit gateways across Regions, a DNS host name in the remote VPC does not resolve to its private address through Route 53 Resolver. Is a missing route the cause?"
    a: "No. Transit gateway peering does not support that resolution across Regions.\nAdding routes does not change it."
    trap: true
    facts: [peer-dns]
  - id: transit-gateway-014
    q: "An SD-WAN appliance in a VPC must exchange routes dynamically with a transit gateway without IPsec VPN tunnels. Which attachment fits?"
    a: "A **Transit Gateway Connect** attachment.\nIt runs GRE tunnels and BGP over a VPC or Direct Connect transport attachment."
    facts: [connect]
  - id: transit-gateway-015
    q: "A Transit Gateway Connect attachment needs about 15 Gbps to an appliance. How is that reached?"
    a: "Use several Connect peers and ECMP.\nEach GRE peer is capped at 5 Gbps, with four peers per attachment and a transport attachment that can carry the load."
    facts: [connect-limits, ecmp]
  - id: transit-gateway-016
    q: "A Transit Gateway Connect peer drops briefly during AWS maintenance. The appliance runs one BGP session over the GRE tunnel. What should change?"
    a: "Configure **both BGP sessions** of the Connect peer.\nThe second session keeps the routing plane up during AWS infrastructure work."
    facts: [connect-bgp]
  - id: transit-gateway-017
    q: "Hosts send jumbo frames through a transit gateway to on premises over Site-to-Site VPN. What MTU should they plan for, and does the gateway report the problem with PMTUD?"
    a: "Plan for **1500 bytes** on VPN, not 8500.\nThe gateway does not support PMTUD for traffic on VPN attachments."
    trap: true
    facts: [mtu, pmtud]
  - id: transit-gateway-018
    q: "An application uses IP multicast and receivers are on premises across Direct Connect. Can Transit Gateway multicast deliver to them?"
    a: "No. Multicast routing is not supported over Direct Connect, VPN, peering or Connect attachments.\nGroup members belong to multicast domains made of VPC subnets."
    trap: true
    facts: [multicast]
  - id: transit-gateway-019
    q: "One large TCP transfer through a transit gateway with four ECMP VPN tunnels is stuck at the speed of one tunnel. Will adding more tunnels help that transfer?"
    a: "No. A 5-tuple hash keeps a flow on one tunnel.\nMore tunnels add total capacity for many flows. Split the transfer into parallel streams."
    trap: true
    facts: [ecmp-flow]
  - id: transit-gateway-020
    q: "Two transit gateways in one account are peered. A design asks to load balance across them with two static routes to the same CIDR, or with ECMP over peering. Is that possible?"
    a: "No. Peering attachments support neither ECMP nor dynamic routing, and the same static route cannot target two attachments."
    facts: [peer-static]
  - id: transit-gateway-038
    q: "Traffic between two peered transit gateways in different Regions must survive the loss of a network path without waiting for a failover. Which peering option helps?"
    a: "**Multipath resilience**.\nEach packet travels over several paths, and the destination Region drops the extra copies."
    facts: [multipath]
  - id: transit-gateway-039
    q: "You enable multipath resilience on your side of a cross-Region transit gateway peering attachment, but it stays in pending enablement. Why?"
    a: "The **other side** has not enabled it.\nReplication starts only when requester and accepter both do."
    trap: true
    facts: [multipath-both]
---
Transit Gateway reaches beyond one Regional hub in three ways: peering to another transit gateway, Connect attachments for SD-WAN appliances, and multicast domains. Each has its own routing and packet size rules.

### How it works

1. Request a peering attachment to the other gateway. Its owner accepts it.
2. Add static routes on both sides that point to the peering attachment. Use a unique autonomous system number (ASN) per gateway.
3. For SD-WAN, create a Connect attachment on a VPC or Direct Connect attachment, then Connect peers. A peer is a tunnel using Generic Routing Encapsulation (GRE).
4. Run both BGP sessions on each Connect peer.
5. For multicast, create a multicast domain, add subnets, and let hosts join with IGMPv2 or register members and sources yourself.
6. Scale VPN or Connect bandwidth with equal-cost multipath (ECMP), which spreads flows over several equal paths.

| Attachment | Routing | MTU | ECMP |
|---|---|---|---|
| Peering | Static only | 8500 | No |
| Connect | BGP | 8500 | Yes |
| Site-to-Site VPN | BGP or static | 1500 | With BGP |

### Exam cues

- If the question says connect Regional hubs, think peering plus static routes, because no routes are learned across it.
- If the question says integrate SD-WAN appliances with BGP and more bandwidth than IPsec tunnels give, think Connect, because each GRE peer carries up to 5 Gbps.
- If the question says one flow is limited, think single-path hashing, because ECMP does not split a flow.
- If the question says cross-Region peering must tolerate a path failure, think multipath resilience, because packets already travel over several paths.
- If the question says multicast, think multicast domains inside attached VPCs, because other attachment types do not carry it.

### Remember

- Peering: same or different Region and account, static routes, encrypted between Regions.
- Connect: 5 Gbps per peer, 4 peers per attachment, 2 BGP sessions per peer.
- MTU: 8500 bytes, except 1500 on VPN. No PMTUD on VPN, Direct Connect or peering.
- Multicast: IGMPv2 or static, not over peering, VPN, Direct Connect or Connect.

> **Trap:** A peering attachment in the available state carries nothing until static routes point to it.

> **Trap:** ECMP raises total throughput, not the speed of one TCP or UDP flow.
