---
title: Direct Connect connection troubleshooting
level: associate
order: 45
facts:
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
---
PLACEHOLDER
