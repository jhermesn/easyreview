---
title: DNS, self-service portal and peered networks
level: associate
order: 20
facts:
  - id: dns-servers
    text: You can set at most two DNS servers on a Client VPN endpoint. With none set, a client keeps the DNS server that its device already uses.
    source: https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateClientVpnEndpoint.html
  - id: vpc-dns
    text: To let clients use VPC DNS, set the IP address of the VPC DNS server on the endpoint, and make sure clients can reach the servers you list.
    source: https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/cvpn-working-endpoint-create.html
  - id: portal
    text: With the self-service portal enabled, users sign in through a browser with their user-based credentials and download the endpoint configuration file and the AWS provided client.
    source: https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/cvpn-self-service-portal.html
  - id: portal-mutual
    text: The self-service portal is not available to clients that authenticate with mutual authentication.
    source: https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/cvpn-self-service-portal.html
  - id: portal-custom
    text: The portal offers the same file that you export from the endpoint, so a customized configuration file must be distributed by you.
    source: https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/cvpn-self-service-portal.html
  - id: session-timeout
    text: A Client VPN session can last at most 8, 10, 12 or 24 hours, and the default is 24.
    source: https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateClientVpnEndpoint.html
  - id: peered
    text: One endpoint associated with a VPC can also give clients access to VPCs peered with it. In split-tunnel mode you add a route and an authorization rule for each peered CIDR; in full-tunnel mode AWS says the access is allowed by default.
    source: https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/how-it-works.html#scenario-peered
  - id: peered-groups
    text: Instances in the peered VPC must allow traffic from the security group applied to the Client VPN association.
    source: https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/how-it-works.html#scenario-peered
  - id: on-premises
    text: Clients can reach an on-premises network through the endpoint when its VPC is connected to that network, for example with Site-to-Site VPN.
    source: https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/how-it-works.html#scenario-onprem
cards:
  - id: client-vpn-020
    q: Users connect to AWS Client VPN and can reach a server by its private IP address, but not by its private DNS name. What is most likely missing?
    a: "DNS servers on the endpoint. Without them, a device keeps its own DNS servers, which do not know the private names.\nSet up to two, such as the VPC DNS server or the DNS servers of a directory."
    trap: true
    facts: [dns-servers, vpc-dns]
  - id: client-vpn-021
    q: Administrators send the AWS Client VPN configuration file to every new user by hand. The endpoint uses SAML sign-in. What removes this work?
    a: The self-service portal. Users sign in and download the configuration file and the AWS provided client themselves.
    facts: [portal]
  - id: client-vpn-022
    q: An AWS Client VPN endpoint uses only client certificates. Can its users download their configuration from the self-service portal?
    a: "No. The portal needs user-based credentials and is not available with mutual authentication.\nDistribute the file yourself."
    trap: true
    facts: [portal-mutual, portal]
  - id: client-vpn-023
    q: Remote users need workloads in one VPC and in two VPCs peered with it. Does each VPC need its own AWS Client VPN endpoint?
    a: "No. Associate one endpoint with the first VPC. With split tunnel, add a route and an authorization rule for each peered CIDR.\nThe instances there must allow the security group of the endpoint association."
    trap: true
    facts: [peered, peered-groups]
  - id: client-vpn-024
    q: AWS Client VPN users must sign in again at least once per working day. Which endpoint setting controls this?
    a: The session timeout. It can be 8, 10, 12 or 24 hours, and the default is 24.
    facts: [session-timeout]
---

Connecting to a Client VPN endpoint is only the first step. Users also need names that resolve, a simple way to get the client configuration, and paths to networks behind the first VPC.

### How it works

1. Set up to two DNS servers on the endpoint so clients resolve private names. Otherwise the device keeps its own DNS servers.
2. Turn on the self-service portal when users sign in with a directory or SAML. They download the configuration file and the client there.
3. Associate the endpoint with one VPC. For a peered VPC in split-tunnel mode, add an endpoint route and an authorization rule for its CIDR.
4. In the peered VPC, allow the security group of the endpoint association.
5. Set the session timeout to decide how long a session can last.

| Need | Setting |
|---|---|
| Resolve private names | DNS servers on the endpoint |
| Users fetch the configuration themselves | Self-service portal, not with mutual authentication |
| Reach a peered VPC with split tunnel | Route, authorization rule and security group rule |
| Reach the data center | A VPC connection to that network, such as Site-to-Site VPN |
| Shorter sessions | Session timeout of 8, 10 or 12 hours |

### Exam cues

- If the question says IP addresses work but private names do not, think DNS servers on the endpoint, because clients otherwise keep their own.
- If the question says one remote access solution for several peered VPCs, think one Client VPN endpoint with extra routes and rules, because the target VPC forwards to its peers.
- If the question says users should fetch the VPN configuration themselves, think the self-service portal, because it serves the same file that you export.

### Remember

- Up to two DNS servers per endpoint.
- The portal needs user-based authentication.
- Session timeout: 24 hours by default.

> **Trap:** VPC peering is not enough on its own. Without a route and an authorization rule for the peered CIDR, clients in split tunnel mode cannot reach it.
