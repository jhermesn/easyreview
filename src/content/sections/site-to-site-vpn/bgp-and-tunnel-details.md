---
title: BGP sessions, ASNs and tunnel state
level: professional
order: 160
facts:
  - id: aws-asn
    text: "A virtual private gateway gets the Amazon ASN 64512 unless you set another one, and it cannot be changed after creation."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/how_it_works.html
  - id: asn-differ
    text: "The ASN of the Amazon side must differ from the ASN of the customer gateway."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/SetUpVPNConnections.html
  - id: cgw-asn
    text: "Without a public ASN, a customer gateway can use a private one from 64512 to 65534 or from 4200000000 to 4294967294; a public ASN you own also works."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/cgw-options.html
  - id: bgp-liveness
    text: "AWS recommends customer gateway devices that support BGP when available, because its liveness checks can help traffic fail over to the second tunnel."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-static-dynamic.html
  - id: path-order
    text: "Tunnel endpoint health comes before other routing attributes. Between BGP VPN routes for the same prefix, AWS prefers the shortest AS_PATH and then, when the lengths and the first AS match, the lowest MED."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html
  - id: update-med
    text: "While AWS updates one tunnel endpoint, it advertises a lower MED on the other tunnel. The customer device follows it only if both tunnels have the same weight and local preference, which rank above MED."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/routing-vpn-tunnel-updates.html
  - id: asymmetric
    text: "AWS strongly recommends customer gateway devices that support asymmetric routing, and does not recommend AS_PATH prepending on them, so that MED can decide the tunnel priority."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html
  - id: tunnel-state-bgp
    text: "For a VPN connection with BGP, TunnelState is 1 only when the BGP session is established, so a tunnel with working IPsec but no BGP session counts as down."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-cloudwatch-vpn.html
  - id: connection-state
    text: "At the level of the VPN connection, a TunnelState value between 0 and 1 means that at least one tunnel is not up."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-cloudwatch-vpn.html
  - id: state-alarm
    text: "On the TunnelState metric of a VPN connection, a CloudWatch alarm with the Minimum statistic can report that at least one tunnel is down, while Maximum at 0 reports that both are."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/creating-alarms-vpn.html
cards:
  - id: site-to-site-vpn-038
    q: "An on-premises router uses BGP ASN 64512, and a virtual private gateway is created with default settings for a Site-to-Site VPN. What is wrong?"
    a: "The gateway also gets **64512** by default, and both sides must use different ASNs.\nThe ASN of the gateway is fixed at creation, so set it then or change the router."
    trap: true
    facts: [aws-asn, asn-differ]
  - id: site-to-site-vpn-039
    q: "A company has no public ASN for the BGP session of its Site-to-Site VPN. What can it use?"
    a: "A **private ASN**: 64512 to 65534, or 4200000000 to 4294967294 for 32-bit."
    facts: [cgw-asn]
  - id: site-to-site-vpn-041
    q: "A Site-to-Site VPN tunnel with dynamic routing completes IPsec, but CloudWatch still shows `TunnelState` 0. What should be checked?"
    a: "The **BGP session**. With dynamic routing the metric is 1 only when BGP is established."
    trap: true
    facts: [tunnel-state-bgp]
  - id: site-to-site-vpn-043
    q: "A customer gateway device supports both static routing and BGP for its Site-to-Site VPN. Which one helps failover to the second tunnel, and why?"
    a: "**BGP**. Its liveness checks can detect that the first tunnel is down and help move traffic to the second one."
    facts: [bgp-liveness]
  - id: site-to-site-vpn-044
    q: "During AWS maintenance of one Site-to-Site VPN tunnel, the on-premises router keeps sending traffic to that tunnel, although both tunnels run BGP. What should be checked on the router?"
    a: "**Weight and local preference.** They must be equal on both tunnels.\nAWS signals the tunnel to use with a lower MED, and the router compares MED only after those two."
    trap: true
    facts: [update-med]
  - id: site-to-site-vpn-045
    q: "Two Site-to-Site VPN connections advertise the same prefix over BGP to one virtual private gateway, and all tunnels are healthy. Which path does AWS prefer?"
    a: "The one with the **shortest AS_PATH**.\nIf the lengths and the first AS match, the lowest MED wins."
    facts: [path-order]
  - id: site-to-site-vpn-046
    q: "The CloudWatch `TunnelState` metric of a whole Site-to-Site VPN connection shows 0.5, and traffic still flows. What does it mean?"
    a: "At least one tunnel is **not up**, so the connection has lost its redundancy.\nAn alarm with the Minimum statistic reports this state. Maximum at 0 reports only the loss of both tunnels."
    facts: [connection-state, state-alarm]
---
A Site-to-Site VPN with dynamic routing has two layers: IPsec builds the tunnel, and a Border Gateway Protocol (BGP) session inside it exchanges routes. Both must work. Each side of the session identifies its network with an autonomous system number (ASN).

### How it works

1. Choose the ASNs. The customer gateway takes a public ASN you own or a private one. Set the ASN of the virtual private gateway when you create it, and keep the two different.
2. Bring up both tunnels and establish a BGP session on each.
3. AWS picks the path toward your network. The health of the tunnel endpoint comes first, then the shortest AS_PATH, then the lowest multi-exit discriminator (MED), a hint about which entry point to use.
4. When AWS updates one tunnel endpoint, it advertises a lower MED on the other tunnel. Your device follows it if weight and local preference are the same on both tunnels.
5. Alarm on `TunnelState`, per tunnel or for the whole connection.

| `TunnelState` of the connection | Meaning with BGP |
|---|---|
| 1 | Both sessions established |
| Between 0 and 1 | At least one tunnel is not up |
| 0 | No session established |

### Exam cues

- If the question says a new virtual private gateway conflicts with a router that uses ASN 64512, think the default Amazon ASN, because both sides must differ and the gateway ASN is fixed at creation.
- If the question says IPsec is up but the tunnel is reported down, think the BGP session, because the metric follows BGP on dynamic connections.
- If the question says traffic drops during AWS tunnel maintenance, think equal weight and local preference on both tunnels, because they rank above the MED that AWS sets.
- If the question says be warned when redundancy is lost, think an alarm on the minimum of `TunnelState`, because the maximum stays at 1 while one tunnel works.

### Remember

- Default Amazon ASN: 64512. It cannot be changed on an existing virtual private gateway.
- Private ASNs: 64512 to 65534, or 4200000000 to 4294967294.
- Path choice: tunnel health, AS_PATH, MED.
- Use devices that support asymmetric routing, and do not prepend AS_PATH on them.

> **Trap:** A completed IPsec negotiation does not make a dynamic VPN tunnel up. Without an established BGP session, `TunnelState` stays at 0.
