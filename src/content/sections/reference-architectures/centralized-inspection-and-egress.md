---
title: Centralized inspection, egress and endpoints for many accounts
level: professional
order: 180
facts:
  - id: tgw-share
    text: AWS RAM can share a transit gateway with other accounts or a whole organization, so their VPCs can attach to it.
    source: https://docs.aws.amazon.com/vpc/latest/tgw/working-with-transit-gateways.html#transit-gateway-share
  - id: tgw-tables
    text: "To send traffic through an appliance VPC, the workload attachments use a transit gateway route table with a static default route to that VPC, and its attachment uses a second table with routes back to the workload VPCs."
    source: https://docs.aws.amazon.com/vpc/latest/tgw/transit-gateway-appliance-scenario.html
  - id: az-affinity
    text: Without appliance mode, a transit gateway keeps VPC-to-VPC traffic in the originating Availability Zone, so the reply can reach a different appliance. Appliance mode keeps both directions of a flow on one zone's interface.
    source: https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html#transit-gateway-appliance-scenario
  - id: az-loss
    text: In a central egress VPC with a NAT gateway per Availability Zone, losing a zone takes down its transit gateway interface and NAT gateway, and all traffic flows through those of the other zone.
    source: https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/using-nat-gateway-for-centralized-egress.html
  - id: egress-cost
    text: Central NAT saves hourly NAT gateway charges but adds transit gateway data processing, so a VPC that sends huge volumes can be cheaper with a local NAT gateway.
    source: https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/using-nat-gateway-for-centralized-egress.html
  - id: central-endpoints
    text: Interface endpoints can be hosted once in a central VPC and reached through a transit gateway, instead of being created in every VPC with their hourly and data charges.
    source: https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/centralized-access-to-vpc-private-endpoints.html
  - id: profile
    text: A Route 53 Profile applies private hosted zones, Resolver rules and interface VPC endpoints to many VPCs, and AWS RAM can share it with accounts in the same Region.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/profiles.html
  - id: inbound
    text: A Route 53 Resolver inbound endpoint lets DNS resolvers on an on-premises network forward queries to VPC Resolver, including queries for private hosted zone names.
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-overview-DSN-queries-to-vpc.html
  - id: gwlb
    text: Gateway Load Balancer is for third-party virtual appliances, whose scaling and availability the customer manages, while Network Firewall is a managed Suricata-compatible firewall that AWS scales.
    source: https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/using-gwlb-with-tg-for-cns.html
  - id: native-attach
    text: A Network Firewall can attach to a transit gateway as a network function attachment with appliance mode already on, so there is no inspection VPC to manage and traffic reaches it through static transit gateway routes.
    source: https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html
  - id: cloudwan
    text: Cloud WAN service insertion steers east-west and north-south traffic, within or across Regions, through a network function group of attachments by using send-via and send-to policy actions.
    source: https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-policy-service-insertion.html
  - id: lattice
    text: VPC Lattice connects, secures and monitors application services and resources across VPCs and accounts.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/what-is-vpc-lattice.html
diagrams:
  - id: central-inspection-egress
    title: One network account inspects, sends out and resolves names for many workload accounts
    facts: [tgw-share, tgw-tables, az-affinity, az-loss, central-endpoints, profile, inbound]
    width: 1240
    height: 780
    groups:
      - { label: Account A, x: 20, y: 60, w: 220, h: 140, tone: neutral, icon: group-aws-account }
      - { label: Account B, x: 20, y: 280, w: 220, h: 150, tone: neutral, icon: group-aws-account }
      - { label: On premises, x: 20, y: 590, w: 220, h: 160, tone: neutral, icon: group-corporate-data-center }
      - { label: Network account, x: 300, y: 10, w: 720, h: 750, tone: neutral, icon: group-aws-account }
      - { label: Inspection VPC, x: 740, y: 50, w: 220, h: 340, tone: network, icon: group-virtual-private-cloud-vpc }
      - { label: Egress VPC, x: 740, y: 420, w: 220, h: 140, tone: network, icon: group-virtual-private-cloud-vpc }
      - { label: Endpoint VPC, x: 320, y: 590, w: 440, h: 150, tone: network, icon: group-virtual-private-cloud-vpc }
    nodes:
      - { id: vpca, label: Workload VPC, sub: attachment, x: 40, y: 95, w: 180, h: 86, tone: network, icon: virtual-private-cloud }
      - { id: vpcb, label: Workload VPC, sub: attachment, x: 40, y: 320, w: 180, h: 86, tone: network, icon: virtual-private-cloud }
      - { id: ram, label: AWS RAM, sub: shares the hub, x: 330, y: 50, w: 170, h: 86, tone: security, icon: resource-access-manager }
      - { id: tgw, label: Transit Gateway, sub: regional hub, x: 330, y: 220, w: 180, h: 86, tone: network, icon: transit-gateway }
      - { id: srt, label: Spoke table, sub: default route, x: 540, y: 100, w: 160, h: 86, tone: network, icon: transit-gateway, info: "Associated with every workload attachment. Its static default route points to the inspection attachment." }
      - { id: irt, label: Inspection table, sub: routes back, x: 540, y: 320, w: 170, h: 86, tone: network, icon: transit-gateway, info: "Associated with the inspection attachment. It has routes to the workload, endpoint and on-premises networks, and a default route to egress." }
      - { id: fwa, label: Firewall endpoint, sub: zone A, x: 760, y: 90, w: 180, h: 86, tone: security, icon: network-firewall, info: "Appliance mode is on for this VPC attachment." }
      - { id: fwb, label: Firewall endpoint, sub: zone B, x: 760, y: 280, w: 180, h: 86, tone: security, icon: network-firewall }
      - { id: nat, label: NAT gateways, sub: one per zone, x: 760, y: 455, w: 180, h: 86, tone: network, icon: res-vpc-nat-gateway }
      - { id: inet, label: Internet, x: 1070, y: 455, w: 150, h: 86, tone: neutral, icon: res-vpc-internet-gateway }
      - { id: prof, label: Route 53 Profile, sub: shared DNS, x: 330, y: 470, w: 180, h: 86, tone: network, icon: route-53 }
      - { id: inbound, label: Inbound endpoint, sub: Resolver, x: 340, y: 630, w: 180, h: 86, tone: network, icon: res-route-53-resolver }
      - { id: vpce, label: Interface endpoint, sub: AWS service APIs, x: 560, y: 630, w: 180, h: 86, tone: network, icon: privatelink }
      - { id: onprem, label: Data center, sub: hosts and DNS, x: 40, y: 630, w: 180, h: 86, tone: neutral, icon: res-servers }
    edges:
      - { from: ram, to: tgw, step: 1 }
      - { from: vpca, to: tgw, step: 2 }
      - { from: vpcb, to: tgw, step: 2 }
      - { from: vpce, to: prof, step: 3 }
      - { from: prof, to: vpca, step: 3 }
      - { from: prof, to: vpcb, step: 3 }
      - { from: onprem, to: tgw, step: 4 }
      - { from: onprem, to: inbound, step: 5 }
      - { from: tgw, to: srt, step: 6 }
      - { from: srt, to: fwa, step: 6 }
      - { from: fwa, to: irt, step: 7 }
      - { from: irt, to: nat, step: 8 }
      - { from: nat, to: inet, step: 8 }
      - { from: irt, to: vpce, step: 9 }
      - { from: srt, to: fwb, step: 10, dashed: true }
    steps:
      - "The network account shares the transit gateway with the workload accounts through AWS RAM."
      - "Each workload VPC attaches to the hub. Workload accounts build no NAT gateways or firewalls of their own."
      - "The central interface endpoint and its private DNS names are put in a Route 53 Profile, which is shared and associated with the workload VPCs."
      - "On-premises hosts reach the hub over Direct Connect or a VPN."
      - "On-premises DNS servers forward queries for AWS names to the Resolver inbound endpoint."
      - "Traffic from a spoke follows the default route of the spoke table to a firewall endpoint in the inspection VPC, and appliance mode keeps replies in the same zone."
      - "Inspected traffic returns to the hub, where the inspection table picks the destination."
      - "Internet-bound traffic goes to the egress VPC and leaves through a NAT gateway."
      - "Calls to AWS services go to the endpoint VPC, and workload-to-workload traffic returns to the other spoke."
      - "If zone A is lost, traffic uses the hub interface, firewall endpoint and NAT gateway of zone B."
cards:
  - id: reference-architectures-350
    q: "A central inspection design on AWS Transit Gateway has one route table for all attachments, and spokes reach each other without passing the firewall. What fixes it?"
    a: "**Two route tables**.\n- Spoke attachments: a table with a default route to the inspection VPC.\n- Inspection attachment: a table with the routes back to the spokes."
    trap: true
    facts: [tgw-tables]
  - id: reference-architectures-351
    q: "A central inspection VPC with AWS Network Firewall works when both hosts sit in one Availability Zone, but cross-zone sessions drop. On which AWS Transit Gateway attachment is appliance mode set?"
    a: "On the **inspection VPC attachment**, not the spoke attachments.\n- It keeps request and reply on one zone's interface, so the same firewall endpoint sees both."
    trap: true
    facts: [az-affinity]
  - id: reference-architectures-352
    q: "A company centralizes IPv4 internet egress behind AWS Transit Gateway. What must the egress VPC have so that losing one Availability Zone does not stop internet access?"
    a: "A transit gateway subnet and a **NAT gateway in more than one zone**.\n- When a zone is lost, its interface and NAT gateway fail, and traffic uses the other zone's."
    facts: [az-loss]
  - id: reference-architectures-353
    q: "Many small VPCs and one analytics VPC that downloads huge volumes from the internet share a central NAT egress VPC over AWS Transit Gateway. How is cost cut without losing the central design?"
    a: "Give the analytics VPC **its own NAT gateway** and keep the rest central.\n- Central NAT adds transit gateway data processing per GB.\n- At huge volume that can exceed the saving on NAT hours."
    facts: [egress-cost]
  - id: reference-architectures-354
    q: "Spoke VPCs in several accounts must resolve a central interface endpoint and the company forwarding rules, and new VPCs should get the same DNS setup with one step. What fits?"
    a: "A **Route 53 Profile** shared with AWS RAM and associated with each VPC.\n- It carries private hosted zones, Resolver rules and interface endpoints."
    facts: [profile]
  - id: reference-architectures-355
    q: "Servers in a data center must call AWS services through interface endpoints that sit in a central VPC, using the normal service names. What handles their DNS queries?"
    a: "A **Route 53 Resolver inbound endpoint**, with the on-premises DNS servers forwarding those names to it.\n- VPC Resolver answers them with the private records."
    facts: [inbound, central-endpoints]
  - id: reference-architectures-356
    q: "A security team must run its existing third-party firewall appliances for traffic between VPCs attached to AWS Transit Gateway. Network Firewall or Gateway Load Balancer?"
    a: "**Gateway Load Balancer** in a security VPC, with appliance mode on.\n- It is made for third-party appliances.\n- The customer scales and keeps the appliances available."
    facts: [gwlb, az-affinity]
  - id: reference-architectures-357
    q: "A company replaces its inspection VPC with an AWS Network Firewall attached directly to its AWS Transit Gateway. The spoke route table has a static default route to the old VPC. What changes in the design?"
    a: "The static transit gateway routes must point to **the firewall attachment**.\n- There is no inspection VPC to manage any more.\n- Appliance mode is already on for that attachment."
    facts: [native-attach, tgw-tables]
  - id: reference-architectures-359
    q: "Teams in separate accounts only need their HTTP services to call each other with authorization on each service, not routed network access. Is a central transit gateway the best fit?"
    a: "No. **VPC Lattice** connects and secures application services across VPCs and accounts.\n- A transit gateway connects networks by IP routing."
    trap: true
    facts: [lattice]
---
Many accounts need the same controls: inspect traffic, send it to the internet through a few exits, and resolve private names. One network account builds those once, and the workload accounts only attach to it. Think of the hub as a router whose route tables force traffic past the checkpoints.

### How it works

1. The network account owns the transit gateway and the inspection, egress and endpoint VPCs, and shares the gateway with AWS RAM.
2. Workload VPCs attach, and their route table on the hub sends everything to the inspection VPC.
3. After inspection, a second table sends each flow on to another spoke, the endpoints, on premises or the egress VPC.
4. A Route 53 Profile carries endpoint DNS and forwarding rules to every VPC, and on-premises DNS uses an inbound endpoint.
5. Each central VPC spans Availability Zones, and appliance mode keeps flows symmetric.

| Inspection | When it fits |
|---|---|
| Network Firewall in an inspection VPC | Managed rules, and you want control of the VPC routing |
| Network Firewall attached to the transit gateway | Managed rules with no inspection VPC to run |
| Gateway Load Balancer | Third-party appliances that you operate |
| None | Traffic between trusted zones that needs no inspection |

| Connectivity | When it fits |
|---|---|
| Transit Gateway | Routed hub in a Region with your own route tables |
| Cloud WAN | Global network from one policy, with service insertion |
| VPC Lattice | Service-to-service calls without routing whole networks |

| Choice | Central | Local |
|---|---|---|
| NAT gateway | Fewer gateways to pay by the hour, extra hub processing | Better for a VPC with huge internet volume |
| Interface endpoints | One set for all VPCs, one shared policy | Own policy per VPC, charges in every VPC |

### Exam cues

- If the question says workload accounts must only attach, think a network account that shares the hub with AWS RAM.
- If the question says cross-zone sessions drop at the firewall, think appliance mode on the inspection attachment.
- If the question says same private DNS answers in every account, think Route 53 Profiles.
- If the question says on-premises servers resolve AWS private names, think a Resolver inbound endpoint.
- If the question says third-party firewall, think Gateway Load Balancer.

### Remember

- Spoke table: default route to inspection. Inspection table: routes back.
- One NAT gateway and one firewall endpoint per zone that carries workloads.
- Central NAT and central endpoints trade hourly savings for hub data processing.

> **Trap:** A firewall in each zone does not make flows symmetric. Without appliance mode, the reply can reach the endpoint in another zone, which never saw the request.
