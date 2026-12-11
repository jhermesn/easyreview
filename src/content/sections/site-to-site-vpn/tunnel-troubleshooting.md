---
title: Site-to-Site VPN tunnel troubleshooting
level: associate
order: 45
facts:
  - id: vpn-ike-ipsec-mismatch
    text: "Mismatched IKE or IPsec parameters, such as encryption, integrity, Diffie-Hellman group, pre-shared key or traffic selectors, prevent a Site-to-Site VPN tunnel from coming up or passing traffic."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-logs.html
cards:
  - id: site-to-site-vpn-029
    q: "A Site-to-Site VPN tunnel fails to establish IKE or IPsec, or shows UP without passing traffic. What configuration issues commonly cause this?"
    a: "Mismatched IKE or IPsec parameters (encryption, integrity, Diffie-Hellman group, pre-shared key) or mismatched traffic selectors on a policy-based firewall."
    facts: [vpn-ike-ipsec-mismatch]
---
PLACEHOLDER
