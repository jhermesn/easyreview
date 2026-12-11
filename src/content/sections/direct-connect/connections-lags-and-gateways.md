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
  - id: dx-physical-metrics
    text: "Direct Connect physical troubleshooting uses CloudWatch connection status, error counts and optical readings to investigate cross-connect, transceiver and fiber problems."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/ts_layer_1.html
  - id: dx-connection-metric-names
    text: "Direct Connect CloudWatch connection metrics include ConnectionState (1 up, 0 down), ConnectionErrorCount, ConnectionLightLevelTx and ConnectionLightLevelRx."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/monitoring-cloudwatch.html
  - id: dx-vif-layer2
    text: "When a Direct Connect physical connection is up but a virtual interface stays down, check 802.1Q VLAN tagging on the router subinterface and ARP reachability to the AWS peer IP."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/ts-layer-2.html
  - id: dx-bgp-troubleshooting
    text: "For a Direct Connect BGP session that cannot establish, check both ASNs, peer addresses, the MD5 key and firewall access to TCP port 179 and ephemeral ports."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/ts-layer-3.html
  - id: dx-private-prefix-limit
    text: "Direct Connect private virtual interfaces accept 100 prefixes per IPv4 or IPv6 family by default, configurable up to 1,000 per family with prefix controls."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/limits.html
  - id: dx-bgp-metrics
    text: "Direct Connect reports BGP session state through VirtualInterfaceBgpStatus (1 up, 0 down) and accepted prefix counts through VirtualInterfaceBgpPrefixesAccepted."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/monitoring-cloudwatch.html
cards:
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
  - id: direct-connect-023
    q: "A Direct Connect link is down at the physical layer. Which CloudWatch metrics help verify link state and optical signal health?"
    a: "Check `ConnectionState` (Up or Down), physical error metrics, and `ConnectionLightLevelTx` / `ConnectionLightLevelRx` optical power levels."
    facts: [dx-physical-metrics, dx-connection-metric-names]
  - id: direct-connect-024
    q: "A Direct Connect physical connection is up, but the virtual interface is down or its BGP session is stuck in Idle. What should you check?"
    a: "Check 802.1Q VLAN tagging and ARP, then BGP ASNs, peer IPs, MD5 key and TCP port 179. Compare prefix counts with the configured private VIF limit (100 per address family by default, up to 1,000) using `VirtualInterfaceBgpStatus` and `VirtualInterfaceBgpPrefixesAccepted`."
    facts: [dx-vif-layer2, dx-bgp-troubleshooting, dx-private-prefix-limit, dx-bgp-metrics]
revised:
  - date: 2026-12-11
    note: "Private VIF prefix limits default to 100 per address family and can be configured up to 1,000 with prefix controls."
    cards: [direct-connect-024]
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [direct-connect-021]
---
Direct Connect choices come down to speed, who provisions the link, and how far it reaches.

### How it works

1. Order a dedicated connection from AWS (1 to 400 Gbps) or a hosted connection from a Partner (50 Mbps to 25 Gbps). A Direct Connect Partner can extend the office or data center network to the connection location.
2. Bundle several connections at one location into a LAG for more bandwidth.
3. Create virtual interfaces; attach a private or transit VIF to a Direct Connect gateway.
4. Associate virtual private gateways or transit gateways in any Region with that Direct Connect gateway.
5. Troubleshoot connectivity from Layer 1 upward: inspect `ConnectionState` and `ConnectionLightLevelTx`/`Rx` in CloudWatch for physical or cross-connect issues, verify 802.1Q VLAN tagging and ARP if the VIF is down, and check BGP ASN, peer IPs, MD5 key, TCP port 179, `VirtualInterfaceBgpStatus`, and `VirtualInterfaceBgpPrefixesAccepted`. Private VIFs accept 100 routes per IPv4/IPv6 family by default, configurable up to 1,000 per family with prefix controls.

| Need | Option |
|---|---|
| Under 1 Gbps or through a Partner | Hosted connection |
| 1, 10, 100 or 400 Gbps from AWS | Dedicated connection |
| More bandwidth at one location | LAG |
| One link to VPCs in many Regions | Direct Connect gateway |
| Survive a location failure | Connections at two or more locations |

Budget for provisioned port time and data transfer out of AWS. Connection capacity affects the port price; keeping a port provisioned incurs charges even without traffic.

### Exam cues

- If the question says less than 1 Gbps, think hosted connection.
- If the question says reach VPCs in several Regions over one Direct Connect, think Direct Connect gateway.
- If the question says VPCs must talk to each other, a Direct Connect gateway is not the answer; think peering or Transit Gateway.
- If the question says a Direct Connect link or BGP session is down, think `ConnectionState`, optical light levels, 802.1Q VLAN tagging and `VirtualInterfaceBgpStatus`, because troubleshooting isolates physical, Layer 2 and BGP layers.

### Remember

- Dedicated: 1, 10, 100, 400 Gbps. Hosted: 50 Mbps to 25 Gbps.
- LAG: same location, LACP.
- Port time remains billable while a provisioned connection is idle.
- Direct Connect gateway: global, but no VPC-to-VPC routing.
- Dedicated connection: AWS issues the LOA-CFA; the network provider uses it to order the cross connect.
- CloudWatch metrics: `ConnectionState`, `ConnectionLightLevelTx`/`Rx`, `VirtualInterfaceBgpStatus` (`1` = Up, `0` = Down), `VirtualInterfaceBgpPrefixesAccepted`.

> **Trap:** Some practice answers say a Direct Connect gateway gives transitive routing between attached VPCs. It doesn't: associations on the same gateway can't send traffic to each other.
