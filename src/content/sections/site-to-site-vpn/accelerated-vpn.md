---
title: Accelerated VPN connections
level: associate
order: 35
facts:
  - id: path
    text: "An accelerated Site-to-Site VPN connection uses AWS Global Accelerator to bring traffic from the customer gateway device to the nearest AWS edge location, and then carries it over the AWS global network."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/accelerated-vpn.html
  - id: two-accelerators
    text: "AWS creates and manages one accelerator for each of the two tunnels, and you cannot see or change them in Global Accelerator."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/accelerated-vpn.html
  - id: tgw-only
    text: "Acceleration works only for VPN connections on a transit gateway, not on a virtual private gateway."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/accelerated-vpn.html
  - id: at-creation
    text: "Acceleration is off by default and cannot be turned on or off for an existing connection; you create a new connection and move the customer gateway device to it."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/accelerated-vpn.html
  - id: no-public-vif
    text: "An accelerated VPN connection cannot be used with a Direct Connect public virtual interface."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/accelerated-vpn.html
  - id: ike-natt
    text: "An accelerated VPN needs NAT traversal, and the customer gateway device must start the IKE negotiation."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/accelerated-vpn.html
  - id: certificates
    text: "With certificate authentication, the customer gateway device must support IKE fragmentation for an accelerated VPN."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/accelerated-vpn.html
  - id: price
    text: "An accelerated connection costs the normal VPN price plus an hourly charge for two accelerators and a premium for data transfer."
    source: https://aws.amazon.com/vpn/pricing/
cards:
  - id: site-to-site-vpn-032
    q: "A branch far from its AWS Region has an unstable Site-to-Site VPN because of the long internet path. What improves it without a private circuit?"
    a: "**Accelerated Site-to-Site VPN**.\nTraffic enters AWS at the nearest edge location and crosses the AWS global network."
    facts: [path]
  - id: site-to-site-vpn-033
    q: "A Site-to-Site VPN ends on a virtual private gateway. Can acceleration be turned on for it?"
    a: "No. Acceleration needs a VPN connection on a **transit gateway**, and it is chosen when the connection is created.\nCreate a new accelerated connection."
    trap: true
    facts: [tgw-only, at-creation]
  - id: site-to-site-vpn-034
    q: "IPsec tunnels run over a Direct Connect public virtual interface. Can they use VPN acceleration?"
    a: "No. Accelerated VPN cannot be used with a Direct Connect public virtual interface."
    trap: true
    facts: [no-public-vif]
  - id: site-to-site-vpn-035
    q: "An accelerated Site-to-Site VPN stays down while AWS is set to start the tunnel. What must change?"
    a: "The **customer gateway device** must start the IKE negotiation.\nCheck that NAT traversal is on too."
    facts: [ike-natt]
  - id: site-to-site-vpn-036
    q: "Which charges does an accelerated Site-to-Site VPN connection add to the normal VPN price?"
    a: "Hourly charges for **two accelerators** and a **data transfer premium**."
    facts: [price]
  - id: site-to-site-vpn-037
    q: "A network team wants to tune the accelerators of its accelerated Site-to-Site VPN in the Global Accelerator console. Can it?"
    a: "No. AWS manages them, one per tunnel, and they do not appear there."
    trap: true
    facts: [two-accelerators]
---
A normal VPN tunnel crosses the public internet all the way to the AWS Region. An accelerated one leaves the internet early, at the AWS edge location closest to the customer device.

### How it works

1. Create a VPN attachment on a transit gateway with acceleration turned on.
2. AWS creates two accelerators, one for each tunnel, with their own endpoint addresses.
3. The customer gateway device starts the IKE negotiation, with NAT traversal on.
4. Traffic enters AWS at the nearest edge location and follows the AWS network to the Region.

| Need | Option |
|---|---|
| Steadier path from a distant site, over the internet | Accelerated VPN |
| More bandwidth than one tunnel | ECMP over several VPN connections |
| Private path without the internet | Direct Connect |

### Exam cues

- If the question says a distant site has unstable VPN performance over the internet, think accelerated VPN, because it shortens the internet part of the path.
- If the question says virtual private gateway and acceleration, think transit gateway first, because only it supports acceleration.

### Remember

- Transit gateway only. Set at creation.
- Not over a Direct Connect public virtual interface.
- Extra cost: two accelerators and a data transfer premium.

> **Trap:** You cannot switch acceleration on for a running connection. Plan a new connection and a move of the customer device.
