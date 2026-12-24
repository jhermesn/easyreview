---
title: "Site-to-Site VPN basics"
level: foundational
order: 5
facts:
  - id: network-vpn
    text: "AWS Site-to-Site VPN connects a VPC to a remote network, such as an on-premises site, which instances in a VPC cannot reach by default."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html#VPC_VPN
  - id: gateway-roles
    text: A customer gateway is an AWS resource describing the customer gateway device, which is physical or software equipment on the customer side.
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html#concepts
  - id: connection-hour
    text: A provisioned and available Site-to-Site VPN connection incurs a connection-hour charge, in addition to standard data transfer charges.
    source: https://aws.amazon.com/vpn/pricing/
  - id: internet-transport
    text: "A public AWS Site-to-Site VPN connection carries encrypted traffic between an on-premises network and a VPC over the internet."
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-vpc-connectivity-options/aws-site-to-site-vpn.html
  - id: aws-side-gateway
    text: "On the AWS side, a Site-to-Site VPN connection ends at a virtual private gateway or a transit gateway. The customer gateway stands for the on-premises side."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/how_it_works.html
cards:
  - id: site-to-site-vpn-017
    q: "A company wants a quick, encrypted connection between its office network and a VPC over the internet. Which service fits?"
    a: "AWS Site-to-Site VPN."
    facts: [network-vpn]
  - id: site-to-site-vpn-007
    q: What is the difference between a Site-to-Site VPN customer gateway and customer gateway device?
    a: "The customer gateway is an AWS resource describing the device. The device is physical or software equipment on the customer side."
    facts: [gateway-roles]
  - id: site-to-site-vpn-020
    q: Does an available AWS Site-to-Site VPN connection incur a charge when incoming data transfer is free?
    a: Yes. The provisioned and available VPN connection has a connection-hour charge; standard data transfer charges are separate.
    facts: [connection-hour]
  - id: site-to-site-vpn-031
    q: "Which AWS connection uses encrypted internet tunnels to link an office network to a VPC?"
    a: "AWS Site-to-Site VPN. A public VPN connection uses the internet as its transport."
    facts: [internet-transport]
  - id: site-to-site-vpn-049
    q: "At which gateway does an AWS Site-to-Site VPN connection end on the AWS side?"
    a: "A virtual private gateway attached to the VPC, or a transit gateway.\nThe customer gateway is the on-premises side."
    facts: [aws-side-gateway]
---
AWS Site-to-Site VPN links a whole remote network to a VPC with an encrypted connection.

### How it works

1. Configure a customer gateway for the remote network.
2. Create the VPN connection to AWS.
3. Traffic between the networks flows through the tunnels.

### Exam cues

- If the question says encrypted tunnels over the internet between a data center and AWS, think Site-to-Site VPN, because a public VPN connection uses internet transport.
- If the question says incoming data transfer is free, think connection-hour charges still apply, because an available Site-to-Site VPN connection is billed separately.
- If the question says connect an on-premises network to a VPC with encryption over the existing internet link, think Site-to-Site VPN, because it carries encrypted traffic over the internet instead of a dedicated line.

### Remember

- Connects networks, not individual users.

> **Trap:** Site-to-Site VPN connects networks; Client VPN connects individual users.
