---
title: Firewall endpoints and routing
level: associate
order: 10
revised:
  - date: 2026-12-10
    note: Stateful Network Firewall inspection can examine packet payloads as well as traffic flow context.
    cards: [network-firewall-001]
facts:
  - id: firewall-purpose
    text: Network Firewall filters packets with stateless rules and inspects traffic flows with stateful rules that can perform deep inspection of packet payloads.
    source: https://docs.aws.amazon.com/network-firewall/latest/developerguide/firewall-policy-processing.html
  - id: firewall-subnets
    text: For VPC firewalls, provide a subnet in each selected Availability Zone; reserve endpoint subnets exclusively for Network Firewall.
    source: https://docs.aws.amazon.com/network-firewall/latest/developerguide/vpc-config-subnets.html
  - id: own-subnet
    text: A firewall endpoint cannot filter traffic entering or leaving the subnet where the endpoint resides.
    source: https://docs.aws.amazon.com/network-firewall/latest/developerguide/vpc-config-subnets.html
  - id: endpoint-associations
    text: VPC endpoint associations allow multiple endpoints in an Availability Zone and endpoints in additional VPCs, limited to zones supported by the primary firewall VPC endpoints.
    source: https://docs.aws.amazon.com/network-firewall/latest/developerguide/vpc-config-subnets.html
  - id: routing
    text: After creating a firewall, update VPC route tables to insert its endpoints into the traffic path, including both directions to filter incoming and outgoing traffic.
    source: https://docs.aws.amazon.com/network-firewall/latest/developerguide/vpc-config-route-tables.html
  - id: internet-path
    text: For the documented internet-gateway topology, customer-subnet routes point internet traffic to the firewall endpoint, gateway routes point return traffic to it, and firewall-subnet routes point internet traffic to the gateway.
    source: https://docs.aws.amazon.com/network-firewall/latest/developerguide/vpc-config-route-tables.html
  - id: symmetric-flow
    text: Stateful inspection requires request and response traffic for a flow to pass through the same firewall endpoint.
    source: https://docs.aws.amazon.com/network-firewall/latest/developerguide/asymmetric-routing.html
  - id: logging-destinations
    text: Network Firewall can send stateful-engine flow, alert, and TLS logs to S3, CloudWatch Logs, or a Firehose delivery stream.
    source: https://docs.aws.amazon.com/network-firewall/latest/APIReference/API_LogDestinationConfig.html
  - id: manager-models
    text: Firewall Manager supports distributed Network Firewall deployments, a centralized firewall in one VPC, and importing existing firewalls for policy management.
    source: https://docs.aws.amazon.com/waf/latest/developerguide/network-firewall-policies.html
  - id: tgw-attached
    text: "A Network Firewall can attach directly to a transit gateway as a firewall attachment, giving central inspection without provisioning firewall endpoints in an inspection VPC."
    source: https://docs.aws.amazon.com/network-firewall/latest/developerguide/tgw-firewall.html
  - id: tls-inspection
    text: "A TLS inspection configuration lets Network Firewall decrypt inbound and outbound TLS traffic, inspect it with stateful rules and re-encrypt it before forwarding."
    source: https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection-configurations.html
  - id: tls-inspection-certificates
    text: "AWS Network Firewall TLS inspection uses domain server certificates in AWS Certificate Manager for inbound traffic and an imported certificate authority certificate in ACM for outbound traffic."
    source: https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection-certificate-requirements.html#tls-inspection-certificate-requirements-outbound-inspection
  - id: alert-log-actions
    text: Network Firewall alert logs record traffic that matches stateful rules with the action drop, alert or reject; for the firewall engine of a Next Generation policy, drop and reject rules are logged only if they include the alert keyword.
    source: https://docs.aws.amazon.com/network-firewall/latest/developerguide/firewall-logging.html
cards:
  - id: network-firewall-001
    q: What does AWS Network Firewall inspect, and where are its VPC endpoints placed?
    a: Stateless packet rules and stateful flow inspection, including packet payload inspection. Place endpoints in dedicated firewall subnets in the selected Availability Zones.
    facts:
      - firewall-purpose
      - firewall-subnets
  - id: network-firewall-002
    q: A team creates an AWS Network Firewall but application traffic is not inspected. What must it check?
    a: Check VPC route tables. Insert firewall endpoints into the required traffic path and route both directions through the same endpoint for stateful inspection.
    trap: true
    facts:
      - routing
      - symmetric-flow
  - id: network-firewall-004
    q: An application shares the AWS Network Firewall endpoint subnet and its traffic bypasses inspection. Why?
    a: A firewall endpoint cannot inspect traffic that enters or leaves the subnet where it resides. Move the application to a separate subnet and route its traffic through the endpoint.
    trap: true
    facts:
      - own-subnet
      - routing
  - id: network-firewall-005
    q: "How should a team route traffic for stateful inspection by AWS Network Firewall?"
    a: "Route both directions of each traffic flow through the same firewall endpoint."
    facts:
      - routing
      - symmetric-flow
  - id: network-firewall-006
    q: Which Firewall Manager management models are available for AWS Network Firewall across an organization?
    a: Distributed deployment, centralized deployment in one VPC, and importing existing firewalls.
    facts:
      - manager-models
  - id: network-firewall-012
    q: "A company routes VPC traffic through AWS Transit Gateway and wants central AWS Network Firewall inspection without building an inspection VPC. What fits?"
    a: "A transit gateway-attached firewall."
    facts: [tgw-attached]
  - id: network-firewall-013
    q: "AWS Network Firewall stateful rules must inspect HTTPS payloads. What is required?"
    a: "A TLS inspection configuration, which decrypts, inspects and re-encrypts the traffic."
    facts: [tls-inspection]
  - id: network-firewall-021
    q: "An AWS Network Firewall deployment must inspect inbound and outbound TLS traffic. Which certificates must its TLS inspection configuration use?"
    a: "ACM server certificates for the inbound domains and a CA certificate imported into ACM for outbound inspection."
    facts: [tls-inspection-certificates]
  - id: network-firewall-034
    q: AWS Network Firewall alert logs are sent to Amazon S3. Does traffic that matches a stateful pass rule appear in them?
    a: "No. Alert logs cover rules with the action drop, alert or reject.\nFlow logs record the traffic flows."
    facts: [alert-log-actions, logging-destinations]
diagrams:
  - id: network-firewall-internet-path
    title: Example outbound path; return traffic uses the same endpoint
    width: 800
    height: 170
    nodes:
      - id: n0
        label: EC2 workload
        icon: res-ec2-instance
        tone: compute
        x: 20
        y: 40
        w: 220
        h: 86
      - id: n1
        label: Firewall endpoint
        icon: network-firewall
        tone: network
        x: 290
        y: 40
        w: 220
        h: 86
      - id: n2
        label: Internet
        tone: neutral
        x: 560
        y: 40
        w: 220
        h: 86
    edges:
      - from: n0
        to: n1
        step: 1
      - from: n1
        to: n2
        step: 2
    steps:
      - The customer subnet route sends internet-bound traffic to the firewall endpoint.
      - The firewall subnet route sends inspected internet-bound traffic to the internet gateway; return routing inserts the same endpoint.
---

AWS Network Firewall filters VPC traffic that is routed through its firewall endpoints. Stateless rules filter individual packets, while stateful rules inspect flows and can examine packet payloads. An endpoint is the insertion point for inspection. Creating the firewall and steering packets through it are separate parts of the setup.

### How it works

1. Reserve dedicated firewall subnets in the selected Availability Zones. Keep application resources in other subnets.
2. Create endpoints with the firewall policy. A policy selects the stateless packet rules and stateful flow inspection rules.
3. Update route tables, which choose the next destination for packets, to insert the endpoint into the required path. In the internet-gateway example, the customer subnet sends internet traffic to the endpoint and the firewall subnet sends it to the gateway.
4. Route the response through the same endpoint. Stateful inspection needs both directions of the flow, the related request and response packets.
5. Configure stateful-engine logging when needed. Use Firewall Manager for centrally managed deployments across an organization.

| Firewall Manager model | Deployment |
|---|---|
| Distributed | Firewalls and endpoints in accounts and VPCs within scope |
| Centralized | A firewall in a single VPC |
| Import existing firewalls | Existing firewalls governed by a Firewall Manager policy |

### Exam cues

- If the question says a firewall exists but traffic bypasses it, think route tables, because the endpoint inspects traffic routed through it.
- If the question says requests and responses take different firewall paths, think symmetric routing, because stateful inspection needs the same endpoint for both directions.
- If the question says deliver firewall flow logs to a stream, think a Firehose log destination, because Network Firewall supports it directly.
- If the question says no alert log entry for dropped traffic in a Next Generation policy, think a missing `alert` keyword, because drop rules of the firewall engine do not alert by themselves.

### Remember

- Reserve endpoint subnets exclusively for Network Firewall.
- An endpoint cannot inspect traffic that enters or leaves the subnet where it resides.
- Endpoint associations support additional endpoints and VPCs within the documented zone constraints.
- Stateful log destinations are S3, CloudWatch Logs, and Firehose; log types include flow, alert, and TLS.
- A firewall can attach directly to a transit gateway.
- TLS inspection decrypts, inspects and re-encrypts traffic. Inbound inspection uses domain server certificates in AWS Certificate Manager (ACM); outbound inspection uses an imported certificate authority (CA) certificate in ACM.

> **Trap:** Adding a firewall without changing the required routes does not put application traffic on the inspection path.
