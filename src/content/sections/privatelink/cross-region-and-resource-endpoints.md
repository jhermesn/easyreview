---
title: Cross-Region PrivateLink and resource endpoints
level: professional
order: 20
facts:
  - id: cross-region
    text: "Since November 2024, a provider can host an endpoint service in one Region and make it available in other supported Regions; the consumer selects the service Region when creating the endpoint. AWS still recommends intra-Region access where possible, for lower latency and cost."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-share-your-services.html
  - id: launch
    text: "Cross-Region access for endpoint services was released on November 26, 2024."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/doc-history.html
  - id: permissions
    text: "IAM entities need the permission-only action vpce:AllowMultiRegion to make a service available across Regions or to access one. ec2:VpceServiceRegion limits the service Regions an endpoint can select, and ec2:VpceSupportedRegion limits the Regions a service can support."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-share-your-services.html
  - id: failover
    text: "With cross-Region access, PrivateLink manages failover between Availability Zones, not between Regions."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-share-your-services.html
  - id: aws-services
    text: "Some AWS services also accept interface endpoints from another Region. Clients must use the Regional DNS name, because zonal DNS is not supported in that case."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/aws-services-cross-region-privatelink-support.html
  - id: resource-endpoint
    text: "A resource endpoint reaches a resource such as a database, instance, IP address or domain-name target in another VPC or on premises, without a load balancer."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-access-resources.html
  - id: resource-protocol
    text: "Resource endpoints support TCP and not UDP."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-access-resources.html
  - id: resource-direction
    text: "Connections to a resource must start from the VPC with the resource endpoint; the resource VPC cannot initiate connections into it."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-access-resources.html
  - id: gateway
    text: "The provider side uses a resource gateway, the entry point into the resource VPC, with a resource configuration that describes the resource. The gateway does not load balance, and the resource sees traffic from the gateway's address."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/resource-gateway.html
  - id: service-network
    text: "A service-network endpoint gives access to the resources and services of one VPC Lattice service network through a single endpoint, from the VPC or from on premises."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-access-service-networks.html
  - id: nlb-service
    text: "An endpoint service is fronted by a Network Load Balancer or a Gateway Load Balancer."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/create-endpoint-service.html
cards:
  - id: privatelink-017
    q: Consumers in another Region must reach a PrivateLink endpoint service privately. Is VPC peering or Transit Gateway required between the Regions?
    a: "No. Enable cross-Region access on the service.\nThe consumer creates an interface endpoint and selects the service Region."
    trap: true
    facts: [cross-region]
  - id: privatelink-018
    q: A role cannot add supported Regions to a PrivateLink endpoint service, although it can manage endpoint services. Which permission should be checked?
    a: "`vpce:AllowMultiRegion`.\nIt is a permission-only action, needed to offer or to access a service across Regions."
    facts: [permissions]
  - id: privatelink-019
    q: An organization must limit which Regions its PrivateLink interface endpoints can connect to. Which IAM condition key does this?
    a: "`ec2:VpceServiceRegion`.\n`ec2:VpceSupportedRegion` is for the Regions a provider offers."
    facts: [permissions]
  - id: privatelink-020
    q: A PrivateLink endpoint service is offered cross-Region from one host Region. Does PrivateLink fail over to another Region if that Region has a problem?
    a: "No. It manages failover only between Availability Zones.\nDeploy the service in more than one Region and handle Regional failover yourself."
    trap: true
    facts: [failover]
  - id: privatelink-021
    q: An application uses a cross-Region PrivateLink interface endpoint to an AWS service. Which endpoint DNS name should it use?
    a: "The Regional name.\nZonal DNS is not supported for AWS services accessed in another Region."
    facts: [aws-services]
  - id: privatelink-022
    q: One VPC must reach a single TCP database in another VPC through PrivateLink, without running a load balancer. What should be used?
    a: "A resource endpoint, with a resource gateway and resource configuration on the database side."
    facts: [resource-endpoint, gateway]
  - id: privatelink-023
    q: A UDP server in one VPC must be reached from another VPC through AWS PrivateLink. Can a resource endpoint carry it?
    a: "No. Resource endpoints support only TCP.\nDo not confuse them with endpoint services, which can carry UDP."
    trap: true
    facts: [resource-protocol]
  - id: privatelink-024
    q: A VPC reaches a database through a PrivateLink resource endpoint. Can the database VPC open connections back into that VPC?
    a: "No. Only the VPC with the endpoint initiates.\nTraffic that must start on the other side needs its own path."
    facts: [resource-direction]
  - id: privatelink-025
    q: On-premises and VPC clients need many services and resources of one VPC Lattice service network. How many PrivateLink endpoints are needed in a VPC for that network?
    a: "One service-network endpoint.\nIt covers the resources and services associated with that network."
    facts: [service-network]
---

PrivateLink can cross Regions, and it can reach more than load-balanced services. Each option publishes one defined thing to consumers instead of joining two networks.

### How it works

1. For a published service, the provider puts an NLB behind an endpoint service and, if wanted, adds supported Regions.
2. For a single resource, the provider creates a resource gateway and a resource configuration and shares it.
3. The consumer creates the matching endpoint type: interface, resource or service-network.
4. The consumer opens the connections.

| Need | Choose |
|---|---|
| Publish a scaled service to many consumers | NLB endpoint service |
| Reach one TCP resource, no load balancer | Resource endpoint |
| Reach many services and resources of a Lattice network | Service-network endpoint |

### Exam cues

- If the question says consumers in another Region and no peering, think cross-Region endpoint service, because the consumer picks the service Region.
- If the question says a database in another VPC and no NLB, think resource endpoint.
- If the question says overlapping ranges in two Regions and one TCP service, think endpoint service with cross-Region access, because no routes between the VPCs are added.

### Remember

- `vpce:AllowMultiRegion` for cross-Region offer and use.
- No automatic failover between Regions.
- Cross-Region AWS service endpoints: Regional DNS only.
- Resource endpoints: TCP only.

> **Trap:** PrivateLink is one-way for connection setup. If both sides must initiate, plan an endpoint in each direction.
