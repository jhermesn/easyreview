---
title: Connections, LAGs and gateways
level: associate
order: 20
facts:
  - id: dedicated
    text: A dedicated Direct Connect connection is a physical Ethernet connection for one customer, requested from AWS, at 1, 10, 100 or 400 Gbps.
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/dedicated_connection.html
  - id: hosted
    text: A hosted Direct Connect connection is provisioned by a Direct Connect Partner on your behalf, at speeds from 50 Mbps up to 25 Gbps.
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/hosted_connection.html
  - id: lag
    text: A link aggregation group (LAG) uses LACP to combine several Direct Connect connections at one location into one logical connection with more bandwidth.
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/lags.html#lags
  - id: dxgw-global
    text: A Direct Connect gateway is a globally available resource that lets one Direct Connect connection reach VPCs in any Region (except China Regions) through virtual private gateways or transit gateways.
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-gateways-intro.html
  - id: dxgw-no-transit
    text: A Direct Connect gateway doesn't let its gateway associations send traffic to each other, so it doesn't route VPC to VPC between attached virtual private gateways.
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-gateways-intro.html
  - id: connection-costs
    text: "Direct Connect billing combines provisioned port time with data sent out of AWS; the selected connection capacity affects the port price, and an idle provisioned port still incurs charges."
    source: https://aws.amazon.com/directconnect/pricing/
  - id: partner-extension
    text: "A Direct Connect Partner can provide the network extension from an office or data center to a Direct Connect location."
    source: https://aws.amazon.com/directconnect/faqs/
  - id: loa-cross-connect
    text: "After a dedicated connection request, AWS issues the LOA-CFA (Letter of Authorization and Connecting Facility Assignment). Your network provider needs it to request the cross connect in that Direct Connect location."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/dedicated_connection.html
  - id: macsec-link
    text: MACsec encrypts the link between the customer router and AWS at a supported Direct Connect location.
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html
  - id: private-ip-vpn
    text: A private IP Site-to-Site VPN uses IPsec over Direct Connect without public IP addresses.
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/private-ip-dx.html
cards:
  - id: direct-connect-025
    q: "An AWS Direct Connect dedicated connection is waiting for its cross connect. Which AWS-issued document should the operator give the network provider?"
    a: "Give the provider the LOA-CFA (Letter of Authorization and Connecting Facility Assignment). The provider needs it to request the cross connect at the Direct Connect location."
    facts: [loa-cross-connect]
  - id: direct-connect-026
    q: How can a company use IPsec over AWS Direct Connect without public IP addresses?
    a: Use a private IP Site-to-Site VPN over Direct Connect.
    facts: [private-ip-vpn]
  - id: direct-connect-009
    q: A company needs a 200 Mbps Direct Connect link. Can it order a dedicated connection from AWS at that speed?
    a: "No. Dedicated connections are 1, 10, 100 or 400 Gbps; sub-1 Gbps speeds come as hosted connections from a Direct Connect Partner."
    trap: true
    facts: [dedicated, hosted]
  - id: direct-connect-010
    q: Two 10 Gbps Direct Connect connections at the same location should act as one 20 Gbps link. Which feature fits?
    a: "A link aggregation group (LAG)."
    facts: [lag]
  - id: direct-connect-011
    q: A data center with one Direct Connect connection in us-east-1 must reach VPCs in us-east-1 and eu-west-1. What connects them?
    a: "A **Direct Connect gateway** (global) with the VPCs' virtual private gateways or transit gateways associated."
    facts: [dxgw-global]
  - id: direct-connect-012
    q: Two VPCs in different Regions are associated with the same Direct Connect gateway. Can they send traffic to each other through it?
    a: "No. A Direct Connect gateway doesn't route between its associations; use VPC peering or transit gateway peering for VPC-to-VPC traffic."
    trap: true
    facts: [dxgw-no-transit]
  - id: direct-connect-017
    q: "A company leaves an AWS Direct Connect port provisioned during a month with no traffic. Does its port charge stop?"
    a: "No. Provisioned port time is billable even while idle. Data transfer out is a separate charge."
    facts: [connection-costs]
  - id: direct-connect-018
    q: "A company wants AWS Direct Connect but its data center is outside a Direct Connect location. Who can extend the network to that location?"
    a: "A Direct Connect Partner can extend the company network to the location."
    facts: [partner-extension]
  - id: direct-connect-021
    q: "Can a link aggregation group (LAG) combine AWS Direct Connect connections across two different Direct Connect locations?"
    a: "No. A LAG uses LACP to combine multiple Direct Connect connections at one location into a single logical connection."
    trap: true
    facts: [lag]
revised:
  - date: 2026-12-11
    note: "Private VIF prefix limits default to 100 per address family and can be configured up to 1,000 with prefix controls."
    cards: []
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [direct-connect-021]
---
Direct Connect choices come down to speed, who provisions the link, and how far it reaches.

### How it works

1. Order a dedicated connection from AWS (1, 10, 100, or 400 Gbps) or a hosted connection from a Direct Connect Partner (50 Mbps to 25 Gbps). A Partner can extend the office or data center network to the connection location.
2. For a dedicated connection, give the network provider the Letter of Authorization and Connecting Facility Assignment (LOA-CFA) that AWS issues. The provider needs it to request the cross connect at that location.
3. Bundle several connections at one location into a link aggregation group (LAG). It uses Link Aggregation Control Protocol (LACP) to combine them into one logical connection with more bandwidth.
4. Use a Direct Connect gateway to reach VPCs through virtual private gateways or transit gateways in different Regions, except China Regions.

| Need | Option |
|---|---|
| Under 1 Gbps or through a Partner | Hosted connection |
| 1, 10, 100 or 400 Gbps from AWS | Dedicated connection |
| More bandwidth at one location | LAG |
| One link to VPCs in many Regions | Direct Connect gateway |

Budget for provisioned port time and data transfer out of AWS. Connection capacity affects the port price; keeping a port provisioned incurs charges even without traffic.

### Exam cues

- If the question says encrypt the Direct Connect link, think MACsec, because it protects the link to the AWS location.
- If the question says encrypt traffic over Direct Connect without public IP addresses, think private IP Site-to-Site VPN, because it uses IPsec over the connection.

- If the question says less than 1 Gbps, think hosted connection, because dedicated connections start at 1 Gbps.
- If the question says reach VPCs in several Regions over one Direct Connect connection, think Direct Connect gateway, because it is global and supports gateway associations across Regions except China Regions.
- If the question says attached VPCs must talk to each other, think the Direct Connect gateway's routing restriction, because it does not route between its gateway associations.

### Remember

- Dedicated: 1, 10, 100, 400 Gbps. Hosted: 50 Mbps to 25 Gbps.
- LAG: same location, LACP.
- Port time remains billable while a provisioned connection is idle.
- Direct Connect gateway: global, but no VPC-to-VPC routing.
- Dedicated connection: AWS issues the LOA-CFA; the network provider uses it to order the cross connect.

> **Trap:** A shared Direct Connect gateway does not provide VPC-to-VPC routing. Its gateway associations cannot send traffic to each other through it.
