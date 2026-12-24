---
title: Tunnels, connectivity, and bandwidth
level: associate
order: 10
facts:
  - id: vpc
    text: A VPC is a logically isolated virtual network in AWS.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html
  - id: target-gateways
    text: Each virtual private gateway serves a single VPC; a transit gateway connects multiple VPCs and on-premises networks.
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html#concepts
  - id: two-tunnels
    text: Each Site-to-Site VPN connection has two encrypted tunnels that carry traffic in both directions; AWS normally prefers one for outbound traffic and can fail over to the other.
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html
  - id: tunnel-zones
    text: Each tunnel terminates in a different Availability Zone.
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html
  - id: routing
    text: Configure the customer gateway device and VPC route tables to direct traffic for the remote network to the AWS gateway.
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/Examples.html#SingleVPN
  - id: bandwidth
    text: By default, each standard tunnel supports up to 1.25 Gbps. Each Large Bandwidth Tunnel supports up to 5 Gbps.
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html#tunnel-bandwidth-options
  - id: large-restrictions
    text: Large Bandwidth Tunnels require a transit gateway or Cloud WAN, both tunnels must use the same bandwidth, and accelerated VPN is not supported.
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html#lbt-requirements
  - id: large-fixed-ip
    text: Large Bandwidth Tunnels require a customer gateway with a fixed IP address.
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html#lbt-requirements
  - id: private-ip-dx
    text: Private IP Site-to-Site VPN can encrypt Direct Connect traffic without public IP addresses.
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/Examples.html#private-ip-direct-connect
  - id: dx-encryption
    text: Direct Connect does not encrypt traffic in transit by default.
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/encryption-in-transit.html
  - id: route-propagation
    text: "With a virtual private gateway, enable route propagation on the subnet route tables so the VPN static prefixes or BGP routes appear there when the connection is up."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/SetUpVPNConnections.html#vpn-configure-routing
  - id: tunnel-auth
    text: "Site-to-Site VPN tunnel endpoints authenticate with a pre-shared key, the default, or with certificates."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-tunnel-authentication-options.html
  - id: vpn-pricing
    text: "AWS Site-to-Site VPN charges for each connection-hour the connection is provisioned, with partial hours billed as full hours, plus standard data transfer charges."
    source: https://aws.amazon.com/vpn/pricing/
  - id: certificate-no-ip
    text: A public Site-to-Site VPN using a private certificate from AWS Private CA does not require a customer gateway IP address.
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/cgw-options.html
  - id: cgw-static-ip
    text: When specified, the Site-to-Site VPN customer gateway IP address must be static.
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/cgw-options.html
  - id: secure-connection
    text: Site-to-Site VPN connects an on-premises network to VPCs using IPsec.
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html#VPC_VPN
  - id: aws-tunnel-initiation
    text: "Site-to-Site VPN startup and dead peer detection actions can be configured so AWS initiates or restarts IKE negotiation."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/initiate-vpn-tunnels.html#ike-initiation-options
  - id: aws-initiation-ikev2
    text: "AWS-initiated Site-to-Site VPN tunnel startup supports IKEv2 only."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/initiate-vpn-tunnels.html#ike-initiation-rules
  - id: static-remote-prefixes
    text: "For AWS Site-to-Site VPN without BGP route advertisements, select static routing and enter the remote network IP prefixes on the VPN connection."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-static-dynamic.html
  - id: vpn-tunnel-state-metric
    text: "The CloudWatch TunnelState metric reports 1 when a Site-to-Site VPN tunnel is up and 0 when it is down."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-cloudwatch-vpn.html
  - id: vpn-tunnel-logs
    text: "Site-to-Site VPN tunnel logs in CloudWatch Logs record IKE Phase 1 and IPsec Phase 2 negotiation failures, dead peer detection timeouts and BGP session events."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-logs.html
  - id: vpn-bgp-limits
    text: "A customer gateway can advertise at most 100 dynamic routes to a VPN on a virtual private gateway, or 1,000 to a VPN on a transit gateway."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-limits.html
  - id: vpn-bgp-prefix-violation
    text: "AWS terminates a Site-to-Site VPN BGP session when the peer exceeds its prefix limit."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-logs.html
  - id: vpn-tunnel-dimension
    text: "Site-to-Site VPN metrics in CloudWatch can be filtered by VpnId for the connection or by TunnelIpAddress for one tunnel."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-cloudwatch-vpn.html
  - id: vpn-encrypts-tunnel
    text: "Site-to-Site VPN encryption covers the tunnel, the encrypted link between the customer network and AWS; it uses IPsec."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html
cards:
  - id: site-to-site-vpn-001
    q: What are the tunnel and bandwidth options for AWS Site-to-Site VPN?
    a: "Each connection has two encrypted tunnels. By default, each standard tunnel supports up to 1.25 Gbps. On Transit Gateway or Cloud WAN, each Large Bandwidth Tunnel supports up to 5 Gbps."
    facts: [two-tunnels, bandwidth, large-restrictions]
  - id: site-to-site-vpn-004
    q: A company needs encrypted Direct Connect traffic without public IP addresses. Which VPN option fits?
    a: "Private IP Site-to-Site VPN over Direct Connect."
    facts: [private-ip-dx]
  - id: site-to-site-vpn-009
    q: A team assumes Direct Connect encrypts traffic by default. What should it know before using Site-to-Site VPN?
    a: "By default, Direct Connect traffic is not encrypted. Private IP Site-to-Site VPN can encrypt it without public IP addresses."
    trap: true
    facts: [dx-encryption, private-ip-dx]
  - id: site-to-site-vpn-016
    q: "A Site-to-Site VPN is up, but instances cannot reach on-premises hosts. The VPC uses a virtual private gateway. What is often missing?"
    a: "Route propagation (or static routes) in the subnet route tables toward the virtual private gateway."
    facts: [route-propagation]
  - id: site-to-site-vpn-019
    q: "What does an AWS Site-to-Site VPN connection cost while it is provisioned but idle?"
    a: "The hourly connection charge still applies; data transfer charges add only for traffic sent."
    facts: [vpn-pricing]
  - id: site-to-site-vpn-021
    q: A company needs to encrypt traffic between its on-premises network and an AWS VPC. Which connection option fits?
    a: Use AWS Site-to-Site VPN. It connects the networks using IPsec.
    facts: [secure-connection]
  - id: site-to-site-vpn-022
    q: "A Site-to-Site VPN design wants AWS to start tunnel negotiation and restart it after a failure, instead of waiting for the on-premises device. What is needed?"
    a: "Set the tunnel options so AWS initiates and restarts IKE negotiation. This works with IKEv2 only, so the on-premises device must support IKEv2."
    facts: [aws-tunnel-initiation, aws-initiation-ikev2]
  - id: site-to-site-vpn-023
    q: "How does AWS Site-to-Site VPN place the endpoints of its two tunnels to support availability?"
    a: "Each tunnel terminates in a different Availability Zone."
    facts: [tunnel-zones]
  - id: site-to-site-vpn-024
    q: "Are the two tunnels in an AWS Site-to-Site VPN assigned one direction each?"
    a: "No. Both tunnels carry traffic in either direction. AWS normally prefers one for outbound traffic and can fail over to the other."
    trap: true
    facts: [two-tunnels]
  - id: site-to-site-vpn-027
    q: "An AWS Site-to-Site VPN customer gateway device cannot advertise routes with BGP. How should the VPN connection learn the remote network prefixes?"
    a: "Select static routing and enter the remote network IP prefixes on the VPN connection. Also configure the device and VPC routes for the traffic path."
    facts: [static-remote-prefixes, routing]
  - id: site-to-site-vpn-028
    q: "A Site-to-Site VPN tunnel drops unexpectedly. Which CloudWatch metric alerts on tunnel status, and where can an operator inspect IKE, IPsec, DPD and BGP failure details?"
    a: "Alert on the CloudWatch `TunnelState` metric (`0` means down, `1` means up) and inspect VPN tunnel logs in CloudWatch Logs for IKE, IPsec, dead peer detection and BGP errors."
    facts: [vpn-tunnel-state-metric, vpn-tunnel-logs]
  - id: site-to-site-vpn-030
    q: "A dynamically routed Site-to-Site VPN tunnel's BGP session drops from Established to Idle after the on-premises router advertises additional prefixes. What limit was likely exceeded?"
    a: "The BGP route advertisement quota: **100 routes** on a virtual private gateway or **1,000 routes** on a transit gateway. Summarize routes to stay within the limit."
    facts: [vpn-bgp-limits, vpn-bgp-prefix-violation]
  - id: site-to-site-vpn-047
    q: "One tunnel of an AWS Site-to-Site VPN connection goes down while the other still works. How can CloudWatch raise an alarm for that tunnel?"
    a: "Create an alarm on `TunnelState` with the `TunnelIpAddress` dimension of the tunnel."
    facts: [vpn-tunnel-dimension, vpn-tunnel-state-metric]
  - id: site-to-site-vpn-048
    q: "Traffic between an office and a VPC uses AWS Site-to-Site VPN. Does this also give the application HTTPS from client to server?"
    a: "No. IPsec protects the traffic inside the tunnel only.\nFor TLS from client to server, configure a certificate and HTTPS on the application or its load balancer."
    trap: true
    facts: [vpn-encrypts-tunnel]
diagrams:
  - id: vpn-two-tunnels
    title: Two VPN tunnels
    width: 800
    height: 300
    nodes:
      - { id: customer, label: Customer device, x: 20, y: 112, w: 160, h: 72, tone: network }
      - { id: tunnel1, label: Tunnel 1, x: 305, y: 20, w: 150, h: 72, tone: network, icon: site-to-site-vpn }
      - { id: tunnel2, label: Tunnel 2, x: 305, y: 208, w: 150, h: 72, tone: network, icon: site-to-site-vpn }
      - { id: aws, label: Transit gateway, x: 620, y: 112, w: 160, h: 72, tone: network, icon: transit-gateway }
    edges:
      - { from: customer, to: tunnel1, step: 1 }
      - { from: tunnel1, to: aws, step: 2 }
      - { from: customer, to: tunnel2, step: 3 }
      - { from: tunnel2, to: aws, step: 4 }
    steps:
      - Configure the first encrypted tunnel.
      - The first tunnel reaches the AWS gateway.
      - Configure the second encrypted tunnel for redundancy.
      - The second tunnel reaches the AWS gateway in another Availability Zone.
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [site-to-site-vpn-022, site-to-site-vpn-023]
  - date: 2026-12-11
    note: "Flashcards that went beyond this section's depth were rewritten to test a different fact."
    cards: [site-to-site-vpn-023]
  - date: 2026-12-11
    note: "Flashcards were rewritten to match the depth of every exam that maps this section."
    cards: [site-to-site-vpn-021]
---
Site-to-Site VPN connections use two encrypted tunnels for availability. A virtual private cloud (VPC) is an isolated virtual network in AWS.

### How it works

1. Select an AWS endpoint: a virtual private gateway for one VPC, or a transit gateway for multiple VPCs and on-premises networks.
2. Configure the customer gateway device. The connection has two tunnels that terminate in different Availability Zones. Both tunnels carry traffic in both directions; AWS normally prefers one for outbound traffic and can fail over to the other.
3. Configure the customer gateway device and VPC route tables for the traffic path. When the device does not support Border Gateway Protocol (BGP) route advertisements, select static routing and enter the remote network prefixes on the VPN connection.
4. With Internet Key Exchange version 2 (IKEv2), AWS can initiate tunnel startup. Configure the dead peer detection (DPD) timeout action if AWS should restart negotiation after a peer stops responding.
5. Monitor tunnel health with the CloudWatch `TunnelState` metric (`1` up, `0` down) and VPN tunnel logs in CloudWatch Logs. Those logs record IKE Phase 1 and IPsec Phase 2 negotiation failures, DPD timeouts, and BGP session events. AWS terminates a BGP session when the peer exceeds its prefix limit: 100 routes for a virtual private gateway or 1,000 for a transit gateway.

### Exam cues

- If the question says AWS must bring up the VPN tunnel, think AWS-initiated startup with IKEv2, because that startup option requires IKEv2.
- If the question says a public Site-to-Site VPN customer gateway uses a private certificate, think an IP address is optional, because that certificate configuration does not require one.
- If the question says encrypt Direct Connect traffic without public addresses, think private IP Site-to-Site VPN, because it encrypts traffic over Direct Connect.
- If the question says a VPN is up but VPC instances cannot reach the remote network, think subnet route tables, because route propagation can add VPN routes for a virtual private gateway.
- If the question asks for tunnel bandwidth, think standard or Large Bandwidth Tunnels, because their per-tunnel limits differ.
- If the question says a Site-to-Site VPN tunnel drops, think `TunnelState` and VPN tunnel logs in CloudWatch Logs, because they report tunnel status, negotiation failures, DPD timeouts, and BGP session events.

### Remember

- Each tunnel is bidirectional; the pair is not split into send-only and receive-only paths.
- Startup and DPD timeout actions control tunnel initiation and restart.
- By default, each standard tunnel supports up to 1.25 Gbps. Each Large Bandwidth Tunnel supports up to 5 Gbps.
- Both tunnels must use the same bandwidth setting. Large Bandwidth Tunnels require Transit Gateway or Cloud WAN and a fixed customer gateway IP address.
- Large Bandwidth Tunnels do not support accelerated VPN.
- By default, Direct Connect traffic is not encrypted.
- Pricing: per connection-hour (partial hours round up) plus data transfer.
- `TunnelState`: `1` = up, `0` = down. BGP route limit: 100 (virtual private gateway) or 1,000 (transit gateway).
- `TunnelIpAddress` dimension: metrics of a single tunnel.

> **Trap:** A virtual private gateway cannot use Large Bandwidth Tunnels. Use Transit Gateway or Cloud WAN for that option.
