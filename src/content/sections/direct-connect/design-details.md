---
title: Virtual interfaces and resiliency
level: associate
order: 30
facts:
  - id: dx-vifs
    text: A private virtual interface reaches a VPC, a public virtual interface reaches public AWS services, and a transit virtual interface reaches transit gateways through a Direct Connect gateway.
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html#dx-vif-types
  - id: dx-backup
    text: A configured backup IPsec VPN can provide VPC connectivity if a Direct Connect connection fails.
    source: https://aws.amazon.com/directconnect/faqs/#high-availability-and-resilience--1f5cnkc
  - id: dx-routes
    text: For identical destination prefixes at a virtual private gateway, BGP routes from Direct Connect take priority over Site-to-Site VPN routes, subject to endpoint health.
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html
  - id: maximum-resiliency
    text: "Maximum resiliency uses separate connections ending on separate devices in more than one Direct Connect location, protecting against device, connection and full location failure."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/resiliency_toolkit.html#maximum_resiliency
  - id: redundant-links
    text: "AWS recommends a second Direct Connect connection for redundancy; without a backup Direct Connect link or configured IPsec VPN, a connection failure drops VPC traffic."
    source: https://aws.amazon.com/directconnect/faqs/
  - id: predictable-path
    text: "Direct Connect avoids the public internet on the path to AWS resources, reducing exposure to bottlenecks and unexpected latency increases."
    source: https://aws.amazon.com/directconnect/
  - id: vif-vlan
    text: "Each virtual interface uses its own 802.1Q VLAN tag on the connection and its own BGP session, so several networks share one physical link."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/WorkingWithVirtualInterfaces.html#vif-prerequisites
  - id: vif-propagation
    text: "With route propagation on, the routes that a virtual private gateway learns are added to the VPC route tables automatically."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/create-private-vif.html
  - id: one-location
    text: "Two connections on separate devices in one location survive a device failure but not the loss of the location, a model AWS describes for development, test and other non-critical workloads."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/resiliency_toolkit.html
  - id: provider-diversity
    text: "AWS recommends separate routers, switches and cabling, more than one telecommunications provider, and last-mile circuits on physically different paths."
    source: https://docs.aws.amazon.com/wellarchitected/latest/hybrid-networking-lens/hnrel04-bp02.html
cards:
  - id: direct-connect-002
    q: Which AWS Direct Connect virtual interface types reach a VPC, public AWS services and transit gateways?
    a: A private interface reaches a VPC, a public interface reaches public AWS services, and a transit interface reaches transit gateways through a Direct Connect gateway.
    facts: [dx-vifs]
  - id: direct-connect-006
    q: A company needs a backup path to its VPC if AWS Direct Connect fails. What can it use?
    a: Configure a backup Site-to-Site IPsec VPN.
    facts: [dx-backup]
  - id: direct-connect-007
    q: A virtual private gateway receives the same destination prefix from AWS Direct Connect and Site-to-Site VPN using BGP. Which route is preferred?
    a: The Direct Connect route is preferred for matching prefixes.
    facts: [dx-routes]
  - id: direct-connect-013
    q: "Critical workloads need Direct Connect to survive a device failure and the loss of a whole location. Which model fits?"
    a: "Maximum resiliency: separate connections on separate devices in at least two locations."
    facts: [maximum-resiliency]
  - id: direct-connect-019
    q: "An AWS Direct Connect link is the only path from a data center to a VPC. What should the architect add to maintain connectivity if the link fails?"
    a: "A second Direct Connect connection or a configured backup IPsec VPN. Without a backup path, VPC traffic is dropped."
    facts: [redundant-links]
  - id: direct-connect-020
    q: "A company needs a network path to AWS with less exposure to public internet bottlenecks and unexpected latency increases. Which connectivity service fits?"
    a: "AWS Direct Connect. Its path to AWS resources bypasses the public internet."
    facts: [predictable-path]
  - id: direct-connect-071
    q: "Two Direct Connect connections end on separate AWS devices in one location. Is that enough for a critical workload?"
    a: "No. The location is still a single point of failure.\nUse connections in at least two locations."
    trap: true
    facts: [one-location, maximum-resiliency]
  - id: direct-connect-072
    q: "Two Direct Connect circuits come from different locations, but one fiber cut takes both down. What did the design miss?"
    a: "**Physically different last-mile paths**, and ideally more than one telecommunications provider."
    facts: [provider-diversity]
  - id: direct-connect-073
    q: "How does one Direct Connect connection keep the traffic of several virtual interfaces apart?"
    a: "Each interface has its own **802.1Q VLAN** tag and its own BGP session."
    facts: [vif-vlan]
---
AWS Direct Connect designs use virtual interfaces to reach different AWS destinations and backup paths to maintain connectivity when a connection fails.

### How it works

1. Choose a virtual interface for the destination: private for a virtual private cloud (VPC), public for public AWS services, or transit for transit gateways through a Direct Connect gateway.
2. Provide a second Direct Connect connection or configure a backup IPsec VPN to maintain VPC connectivity if the primary connection fails. Without either backup, the failure drops VPC traffic.
3. For matching destination prefixes at a virtual private gateway, routes learned through Border Gateway Protocol (BGP) from Direct Connect take priority over Site-to-Site VPN routes, subject to endpoint health.
4. Turn on route propagation so that the VPC route tables receive the routes a virtual private gateway learns.
5. For maximum resiliency, use separate connections on separate devices in more than one Direct Connect location. This protects against device, connection and full location failure.
6. Check the part AWS does not control: separate routers at your site, more than one provider and different physical paths for the circuits.

### Exam cues

- If the question says reach public AWS services, think public virtual interface, because each interface type reaches a different destination.
- If the question says provide a backup path to a VPC, think a configured IPsec VPN, because it can provide connectivity if Direct Connect fails.
- If the question says one cut took down both circuits, think diverse providers and physical paths, because two ports do not make two routes to the building.
- If the question says survive the loss of a Direct Connect location, think maximum resiliency, because it uses separate connections across multiple locations.

### Remember

- Private interface: VPC. Public interface: public AWS services. Transit interface: transit gateways through a Direct Connect gateway.
- Each interface: one VLAN tag and its own BGP session.
- Maximum resiliency uses more than one location and separate devices.
- Two devices in one location: development, test and non-critical workloads.
- A second connection or configured VPN provides a backup path.
- Bypassing the public internet reduces exposure to bottlenecks and unexpected latency increases.

> **Trap:** A VPN backup does not automatically take priority over Direct Connect. At a virtual private gateway, Direct Connect BGP routes are preferred for matching prefixes, subject to endpoint health.
