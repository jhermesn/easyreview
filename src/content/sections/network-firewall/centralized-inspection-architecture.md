---
title: Centralized inspection and egress, routed end to end
level: professional
order: 40
facts:
  - id: inspection-vpc
    text: In the centralized model, a separate security VPC attached to Transit Gateway has, in each Availability Zone, one subnet for the attachment and one for the firewall endpoint.
    source: https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/centralized-network-security-for-vpc-to-vpc-and-on-premises-to-vpc-traffic.html
  - id: appliance
    text: For VPC-to-VPC inspection, appliance mode on the transit gateway attachment keeps a flow and its return traffic in the same Availability Zone of the security VPC, as stateful inspection needs.
    source: https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/centralized-network-security-for-vpc-to-vpc-and-on-premises-to-vpc-traffic.html
  - id: tgw-tables
    text: Spoke attachments associate with one transit gateway route table whose default route points to the egress VPC, and propagate to a second table. Blackhole routes block traffic between spokes.
    source: https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/using-nat-gateway-with-firewall.html
  - id: egress-path
    text: For egress, the attachment subnet routes to the firewall endpoint, then traffic goes to the NAT gateway, so the firewall sees the original source address. This egress design does not need appliance mode.
    source: https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/using-nat-gateway-with-firewall.html
  - id: attached
    text: "Traffic for a transit gateway-attached firewall is routed with transit gateway route tables, not VPC route tables, and appliance mode is always enabled."
    source: https://docs.aws.amazon.com/network-firewall/latest/developerguide/tgw-firewall-considerations.html
  - id: attached-vpc
    text: "A transit gateway firewall attachment removes the need to create and manage inspection VPCs."
    source: https://docs.aws.amazon.com/vpc/latest/tgw/tgw-nf-fw.html
  - id: strict
    text: "With strict rule order in a firewall policy, you set the order of the rule groups and can choose default actions such as Drop all."
    source: https://docs.aws.amazon.com/network-firewall/latest/developerguide/suricata-rule-evaluation-order.html
  - id: price
    text: Network Firewall bills each endpoint per hour and per Availability Zone, plus each GB processed. TLS inspection adds an hourly Advanced Inspection charge.
    source: https://aws.amazon.com/network-firewall/pricing/
  - id: nat-waiver
    text: "With a public zonal NAT gateway in the same Region and networking path as the firewall, NAT hourly and data processing charges are waived one for one with firewall usage. Regional and private NAT gateways are not eligible."
    source: https://aws.amazon.com/network-firewall/pricing/
  - id: tgw-cost
    text: Centralizing NAT through Transit Gateway adds transit gateway data processing charges, so a local NAT gateway can be cheaper for a VPC that sends huge volumes.
    source: https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/using-nat-gateway-for-centralized-egress.html
  - id: selective
    text: To reduce cost in a centralized inspection design, send through the firewall only the traffic that needs it, such as traffic between untrusted zones.
    source: https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/centralized-network-security-for-vpc-to-vpc-and-on-premises-to-vpc-traffic.html
  - id: manager
    text: Firewall Manager applies protection defined in one central place to multiple accounts, with distributed or centralized Network Firewall deployments.
    source: https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/using-nat-gateway-with-firewall.html
  - id: filter-with-nat
    text: "To filter outbound traffic by URL, domain name or content, AWS guidance adds Network Firewall to the NAT gateway path. The NAT gateway is there for address translation, not for that filtering."
    source: https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/using-nat-gateway-with-firewall.html
  - id: nat-proxy-firewall
    text: "Since November 19, 2026, a firewall can be created as a NAT/Proxy firewall. It is an explicit forward proxy for HTTP and HTTPS clients, and Network Firewall creates one NAT gateway and one endpoint in each Availability Zone."
    source: https://docs.aws.amazon.com/network-firewall/latest/developerguide/document-history.html
  - id: proxy-vs-routed
    text: "To use the proxy of a NAT/Proxy firewall, clients send HTTP and HTTPS requests to its proxy hostname, and destinations see the NAT gateway address. Other traffic reaches the firewall through VPC route tables. Use a routed firewall to keep the client source address or to attach to a transit gateway."
    source: https://docs.aws.amazon.com/network-firewall/latest/developerguide/nfw-proxy-how-it-works.html
  - id: ec2-proxy
    text: "A forward proxy on EC2 instances can limit outbound web requests to an allowed list of domains, and it takes the place of a NAT gateway for clients configured to use it."
    source: https://aws.amazon.com/blogs/security/how-to-set-up-an-outbound-vpc-proxy-with-domain-whitelisting-and-content-filtering/
cards:
  - id: network-firewall-022
    q: VPC-to-VPC traffic crosses an AWS Network Firewall inspection VPC through Transit Gateway, and some sessions drop only when the two hosts are in different Availability Zones. What is missing?
    a: "Appliance mode on the inspection VPC attachment.\nWithout it, the two directions can reach different firewall endpoints."
    facts: [appliance]
  - id: network-firewall-023
    q: Which two subnets per Availability Zone does a centralized AWS Network Firewall inspection VPC need for Transit Gateway traffic?
    a: "A transit gateway attachment subnet and a separate firewall endpoint subnet."
    facts: [inspection-vpc]
  - id: network-firewall-024
    q: Spoke VPCs use a central AWS Network Firewall egress VPC through Transit Gateway but must not reach each other. What goes in the spoke transit gateway route table?
    a: "A default route to the egress VPC and blackhole routes for the other spokes."
    facts: [tgw-tables]
  - id: network-firewall-025
    q: In a centralized egress VPC, should AWS Network Firewall sit before or after the NAT gateway so rules can match the workload source IP?
    a: "Before the NAT gateway.\nAfter translation the firewall would no longer see the original source."
    trap: true
    facts: [egress-path]
  - id: network-firewall-027
    q: An AWS Network Firewall Classic policy must allow only listed traffic and drop the rest, in an order the team controls. What do you configure?
    a: "Strict rule order with a drop default action."
    facts: [strict]
  - id: network-firewall-028
    q: Which AWS Network Firewall setup avoids paying NAT gateway hourly and processing charges twice for inspected egress?
    a: "A public zonal NAT gateway in the same Region and path as the firewall.\nIts charges are waived one for one. Regional and private NAT gateways do not qualify."
    trap: true
    facts: [nat-waiver]
  - id: network-firewall-029
    q: One spoke VPC sends huge volumes to the internet through a central AWS Network Firewall and NAT egress VPC over Transit Gateway. Which extra charge could a local path avoid?
    a: "Transit Gateway data processing.\nFor very large flows a NAT gateway in that VPC can cost less, though inspection design must still be met."
    facts: [tgw-cost]
  - id: network-firewall-030
    q: A central AWS Network Firewall processes far more traffic than the security requirement needs. How can the design lower cost?
    a: "Route only traffic that needs inspection through it, such as flows between untrusted zones."
    facts: [selective, price]
  - id: network-firewall-031
    q: "Private subnets reach the internet through a NAT gateway, and only approved domains may be contacted. Can the NAT gateway enforce the list?"
    a: "No. Filtering by domain needs an inspection layer.\nAdd AWS Network Firewall with domain rules in the egress path, or send web traffic through a forward proxy."
    trap: true
    facts: [filter-with-nat, nat-proxy-firewall, ec2-proxy]
  - id: network-firewall-032
    q: "Web clients in a VPC must use an explicit HTTP and HTTPS proxy that AWS manages, with outbound filtering and NAT in one component. Which AWS Network Firewall option fits?"
    a: "A **NAT/Proxy firewall**, available since November 2026. Clients point to its proxy hostname, and it sends allowed requests through its own NAT gateways."
    facts: [nat-proxy-firewall, proxy-vs-routed]
  - id: network-firewall-033
    q: "When should an AWS Network Firewall deployment use a routed firewall instead of a NAT/Proxy firewall?"
    a: "When the client source address must be preserved, or when the firewall attaches to a transit gateway. A NAT/Proxy firewall replaces the source address of proxied traffic and attaches only to a VPC."
    facts: [proxy-vs-routed]
diagrams:
  - id: network-firewall-central-egress
    title: Centralized egress with inspection
    width: 800
    height: 160
    nodes:
      - id: spoke
        label: Spoke VPC
        icon: res-ec2-instance
        tone: compute
        x: 10
        y: 35
        w: 170
        h: 86
      - id: tgw
        label: Transit Gateway
        icon: transit-gateway
        tone: network
        x: 215
        y: 35
        w: 170
        h: 86
      - id: fw
        label: Firewall endpoint
        icon: network-firewall
        tone: network
        x: 420
        y: 35
        w: 170
        h: 86
      - id: nat
        label: NAT gateway
        tone: neutral
        x: 625
        y: 35
        w: 165
        h: 86
    edges:
      - from: spoke
        to: tgw
        step: 1
      - from: tgw
        to: fw
        step: 2
      - from: fw
        to: nat
        step: 3
    steps:
      - The spoke route table sends internet traffic to the transit gateway.
      - The transit gateway forwards it to the egress VPC, whose attachment subnet routes to the firewall endpoint.
      - Inspected traffic goes to the NAT gateway and on to the internet gateway.
---
Centralized inspection sends the traffic of many VPCs through one place that holds the firewall. Mental model: two sets of routes, one to get into the inspection point and one to get back out to the right VPC.

### How it works

1. Attach the spoke and security VPCs to a transit gateway.
2. Send spoke traffic by default route to the security or egress VPC.
3. Inside it, route from the attachment subnet to the firewall endpoint in the same zone.
4. After inspection, send egress to NAT and the internet gateway, or east-west traffic back to the transit gateway.
5. For VPC-to-VPC traffic, turn on appliance mode. A transit gateway-attached firewall replaces the inspection VPC and keeps appliance mode on.

| Choice | Gain | Price |
|---|---|---|
| Central firewall | One policy, fewer endpoint hours | Transit gateway processing, shared failure point |
| Firewall per VPC | No transit gateway hop | Endpoint hours in every VPC |
| Transit gateway-attached | No inspection VPC to build | Routing only through transit gateway tables |

Read the bill line by line: firewall endpoint hours and GB, NAT hours and GB (waived when chained), transit gateway GB. A Gateway Load Balancer design instead adds its own charges and the appliance vendor's licenses.

### Exam cues

- If the question says stateful inspection drops across zones, think appliance mode.
- If the question says keep spokes apart but share egress, think blackhole routes in the spoke table.
- If the question says manage firewalls across many accounts, think Firewall Manager.
- If the question says allow outbound requests by domain, think Network Firewall or a forward proxy, because a NAT gateway only translates addresses.

### Remember

- Each zone of the security VPC has an attachment subnet and a firewall subnet.
- Egress only: appliance mode not required. VPC-to-VPC: required.
- NAT charge waiver needs a public zonal NAT gateway in the same Region and path.
- NAT/Proxy firewall (November 2026): explicit proxy, one NAT gateway per zone, VPC attachment only.

> **Trap:** A route into the firewall is only half. The return route table must send traffic back to each VPC through the same path.
