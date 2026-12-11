---
title: Site-to-Site VPN tunnel troubleshooting
level: associate
order: 45
facts:
  - id: cgw-behind-nat
    text: "If the customer gateway device sits behind NAT, register the NAT device public IP address as the customer gateway address and allow UDP 500 and 4500 for NAT traversal."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/cgw-options.html
  - id: ike-key-agreement
    text: "Site-to-Site VPN uses Diffie-Hellman during IKE negotiation to establish temporary keys between the customer gateway device and virtual private gateway."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/CGRequirements.html
  - id: vpn-ike-ipsec-mismatch
    text: "Mismatched IKE or IPsec parameters, such as encryption, integrity, Diffie-Hellman group, pre-shared key or traffic selectors, prevent a Site-to-Site VPN tunnel from coming up or passing traffic."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-logs.html
cards:
  - id: site-to-site-vpn-029
    q: "A Site-to-Site VPN tunnel fails to establish IKE or IPsec, or shows UP without passing traffic. What configuration issues commonly cause this?"
    a: "Mismatched IKE or IPsec parameters (encryption, integrity, Diffie-Hellman group, pre-shared key) or mismatched traffic selectors on a policy-based firewall."
    facts: [vpn-ike-ipsec-mismatch]
---
Site-to-Site VPN tunnel failures can come from mismatched negotiation settings or the configuration of a customer gateway behind network address translation (NAT). Compare the settings on both sides when a tunnel cannot establish or appears up without carrying traffic.

### How it works

1. Review Internet Key Exchange (IKE) negotiation settings. Site-to-Site VPN uses Diffie-Hellman during IKE negotiation to establish temporary keys between the customer gateway device and virtual private gateway.
2. Compare encryption, integrity, Diffie-Hellman group, and pre-shared key settings. A mismatch in IKE or IPsec parameters can prevent tunnel establishment or traffic flow.
3. Compare traffic selectors, which specify the traffic covered by the tunnel. Mismatched selectors can also prevent the tunnel from passing traffic.
4. If the customer gateway device is behind NAT, register the NAT device's public IP address as the customer gateway address. Allow UDP ports 500 and 4500 for NAT traversal.

### Exam cues

- If the question says a VPN tunnel fails during IKE or IPsec negotiation, think mismatched parameters, because encryption, integrity, Diffie-Hellman group, or pre-shared key differences can prevent establishment.
- If the question says the tunnel is up but traffic does not pass, think traffic selectors as well as negotiation settings, because mismatches can affect traffic flow.
- If the question says the customer gateway is behind NAT, think the NAT device's public IP and UDP 500 and 4500, because that configuration supports NAT traversal.

### Remember

- Compare encryption, integrity, Diffie-Hellman group, pre-shared key, and traffic selectors.
- Diffie-Hellman establishes temporary keys during IKE negotiation.
- Behind NAT: use the NAT device's public address and allow UDP 500 and 4500.

> **Trap:** A tunnel that appears up can still have a parameter or traffic-selector mismatch that prevents traffic flow. Include those settings in the investigation.
