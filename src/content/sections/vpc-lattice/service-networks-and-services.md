---
title: Service networks, services and routing
level: professional
order: 10
facts:
  - id: parts
    text: A VPC Lattice service is made of listeners, rules and target groups. A service network groups services and resource configurations inside one logical boundary. VPC Lattice works with overlapping CIDR ranges.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/what-is-vpc-lattice.html
  - id: one-association
    text: Each VPC gets at most one service network association. Reaching several service networks from a VPC takes service network VPC endpoints.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/service-networks.html
  - id: endpoint-onprem
    text: Traffic from outside the VPC over VPC peering, Transit Gateway, Direct Connect or VPN can reach services through a service network VPC endpoint. Traffic over peering or a transit gateway is not allowed through a VPC association.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/service-network-associations.html
  - id: listeners
    text: VPC Lattice listeners support HTTP, HTTPS and TLS. With HTTPS, VPC Lattice provisions and manages a TLS certificate for its generated domain name. A TLS listener leaves decryption to the application.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/listeners.html
  - id: rules-weights
    text: A listener rule has a priority, conditions such as path or header match, and actions that forward requests to one or more target groups with a weight each.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/services.html
  - id: target-types
    text: Behind a VPC Lattice service you can register instances, IP addresses, Lambda functions, an ALB, ECS tasks or Kubernetes Pods.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/target-groups.html
  - id: prefix-list
    text: VPC Lattice has AWS managed prefix lists, one for IPv4 and one for IPv6, with link-local and non-routable public addresses. Target security groups allow the list for traffic and health checks, and cannot use the client security group as the source.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/security-groups.html
  - id: link-local
    text: 169.254.171.0/24 is the VPC Lattice link-local address range.
    source: https://aws.amazon.com/blogs/containers/application-networking-with-amazon-vpc-lattice-and-amazon-eks/
  - id: eks-controller
    text: The AWS Gateway API Controller watches Kubernetes Gateway and HTTPRoute objects and creates VPC Lattice objects from them, such as service networks, services, listeners and target groups.
    source: https://aws.amazon.com/blogs/containers/securing-api-endpoints-using-amazon-api-gateway-and-amazon-vpc-lattice/
  - id: ecs-tasks
    text: An Amazon ECS service can be associated with a VPC Lattice target group of type IP, and ECS registers its tasks at launch and replaces tasks that fail VPC Lattice health checks.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-vpc-lattice.html
  - id: service-connect-scope
    text: ECS Service Connect links ECS services within one AWS Region, even when they sit in different clusters or VPCs.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/interconnecting-services.html
  - id: service-connect-outside
    text: Applications outside Amazon ECS cannot resolve ECS Service Connect endpoint names.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect-concepts.html
cards:
  - id: vpc-lattice-001
    q: In Amazon VPC Lattice, what is the difference between a service and a service network?
    a: "A service is one application front with listeners, rules and target groups.\nA service network is the boundary that groups services and resource configurations for clients."
    facts: [parts]
  - id: vpc-lattice-002
    q: A VPC is already associated with one Amazon VPC Lattice service network. Its clients must also reach a second service network. What do you add?
    a: "A VPC endpoint of type service network for the second one.\nA VPC can have an association with only one service network."
    trap: true
    facts: [one-association]
  - id: vpc-lattice-003
    q: On-premises hosts connected over Direct Connect must call services in an Amazon VPC Lattice service network. How should the VPC connect to the service network?
    a: "With a service network VPC endpoint.\nTraffic from outside the VPC can use the endpoint, not the plain VPC association."
    trap: true
    facts: [endpoint-onprem]
  - id: vpc-lattice-004
    q: A service on Amazon VPC Lattice must send a small share of requests to a new version and the rest to the old one. What do you configure?
    a: "A listener rule that forwards to two target groups with different weights.\nMove the weights for a canary or blue/green cutover."
    facts: [rules-weights]
  - id: vpc-lattice-005
    q: An application on Amazon VPC Lattice must decrypt TLS itself, so Lattice must not terminate it. Which listener protocol fits?
    a: "A TLS listener.\nIt passes decryption to the application. An HTTPS listener has VPC Lattice handle the certificate."
    facts: [listeners]
  - id: vpc-lattice-006
    q: Two VPCs with the same CIDR range must call each other's HTTP services. Does Amazon VPC Lattice work here?
    a: "Yes. VPC Lattice supports overlapping CIDR ranges.\nThere is no need to renumber either VPC."
    facts: [parts]
  - id: vpc-lattice-007
    q: Amazon VPC Lattice health checks fail for EC2 targets whose security group allows only the client security group. What is the fix?
    a: "Allow the VPC Lattice managed prefix list on the target and health check ports.\nTraffic comes from VPC Lattice, so the client security group cannot be the source."
    trap: true
    facts: [prefix-list]
  - id: vpc-lattice-008
    q: An Amazon EKS team wants Amazon VPC Lattice configured with Kubernetes objects. What do they install and define?
    a: "The AWS Gateway API Controller, with Gateway and HTTPRoute objects.\nThe controller creates the matching VPC Lattice objects."
    facts: [eks-controller]
  - id: vpc-lattice-009
    q: How do Amazon ECS tasks become targets of an Amazon VPC Lattice service?
    a: "Associate the ECS service with a Lattice target group of type IP.\nECS registers tasks as they launch, so no load balancer is needed for this."
    facts: [ecs-tasks]
  - id: vpc-lattice-010
    q: AWS Lambda functions and EC2 instances must call an Amazon ECS service by a stable name. Is ECS Service Connect or Amazon VPC Lattice the better fit?
    a: "VPC Lattice.\nService Connect names cannot be resolved by applications outside ECS, while Lattice serves many compute types."
    facts: [service-connect-outside, target-types]
diagrams:
  - id: vpc-lattice-request-path
    title: Two ways into a service network
    width: 800
    height: 300
    nodes:
      - id: client
        label: Client in a VPC
        icon: res-ec2-instance
        tone: compute
        x: 20
        y: 30
        w: 220
        h: 86
      - id: onprem
        label: On-premises client
        tone: neutral
        x: 20
        y: 180
        w: 220
        h: 86
      - id: network
        label: Service network
        icon: vpc-lattice
        tone: network
        x: 300
        y: 105
        w: 220
        h: 86
      - id: target
        label: Service targets
        tone: compute
        x: 580
        y: 105
        w: 200
        h: 86
    edges:
      - from: client
        to: network
        step: 1
      - from: onprem
        to: network
        step: 2
      - from: network
        to: target
        step: 3
    steps:
      - A client in an associated VPC calls the service DNS name.
      - An on-premises client comes through a service network VPC endpoint.
      - A listener rule picks the target group and Lattice sends the request to a healthy target.
---

VPC Lattice connects applications across VPCs and accounts at the application layer. Mental model: publish each application as a service, put services in a service network, then connect client VPCs to that network.

### How it works

1. Create a service with listeners, rules and target groups.
2. Associate the service with one or more service networks.
3. Connect client VPCs, either with a VPC association or with a service network VPC endpoint.
4. Clients call the service DNS name. A rule matches the request and forwards it to target groups by weight.
5. Allow the VPC Lattice managed prefix list in the target security groups.

| Way to connect a VPC | Service networks per VPC | Callers from outside the VPC |
|---|---|---|
| VPC association | One | Not through peering or a transit gateway |
| Service network VPC endpoint | Several | Yes, over peering, Transit Gateway, Direct Connect or VPN |

### Exam cues

- If the question says HTTP services across many VPCs and accounts with overlapping CIDRs, think VPC Lattice, because it supports overlap.
- If the question says shift part of the traffic to a new version, think weighted target groups in a listener rule.
- If the question says Kubernetes objects should create the networking, think the AWS Gateway API Controller.
- If the question says only ECS services in one Region call each other, consider ECS Service Connect first. Callers on other compute types point to VPC Lattice.

### Remember

- A service: listeners, rules, target groups. A service network: the group.
- One VPC association per VPC. Use endpoints for more networks or for outside callers.
- Listeners: HTTP, HTTPS, TLS.
- Targets: instances, IPs, Lambda, ALB, ECS tasks, Pods.
- 169.254.171.0/24 is the link-local range. Allow the managed prefix lists rather than typing ranges.

> **Trap:** A client security group cannot be the source rule on a target. Traffic arrives from VPC Lattice addresses.
