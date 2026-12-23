---
title: TCP resources, access logs and Lattice cost
level: professional
order: 30
facts:
  - id: gateway
    text: A resource gateway is the point of ingress into the VPC where resources live, and it can span several Availability Zones. A resource configuration attached to it represents what clients may reach.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/resource-gateway.html
  - id: types
    text: A resource configuration can identify a resource by IP address, domain name, CIDR range or ARN. Amazon RDS databases are the resources supported by ARN.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/resource-configuration.html
  - id: access-paths
    text: Consumers reach a resource configuration directly through a PrivateLink resource endpoint or through a service network. CIDR configurations cannot join a service network and use a tunnel endpoint.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/resource-configuration.html
  - id: source-ip
    text: A resource sees traffic coming from the resource gateway IP address, and the gateway security groups control its outbound traffic to the resource.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/resource-gateway.html
  - id: logs
    text: Access logs are disabled by default and can go to CloudWatch Logs, Amazon S3 or Data Firehose, for service networks, services and resource configurations. Service entries include the caller, the reason for an auth denial, the target and durations.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/monitoring-access-logs.html
  - id: metrics
    text: VPC Lattice publishes CloudWatch metrics for services and target groups, such as request counts, HTTP response code counts and connection counts.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/monitoring-cloudwatch.html
  - id: service-price
    text: A VPC Lattice service is billed per hour, per GB processed and per HTTP request or TLS connection above 300,000 per hour, with no extra charge for traffic between Availability Zones.
    source: https://aws.amazon.com/vpc/lattice/pricing/
  - id: resource-price
    text: For resources, the owner pays per GB through the resource gateway, and the consumer pays per GB and per hour for each resource added to a service network. VPC associations and service network endpoints cost nothing extra.
    source: https://aws.amazon.com/vpc/lattice/pricing/
  - id: no-auth
    text: Auth policies are not supported on resource configurations.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/what-is-vpc-lattice.html
  - id: regional
    text: VPC Lattice services, resource configurations and service networks are Regional. Cross-Region access relies on connectivity such as VPC peering, Transit Gateway, Direct Connect or Cloud WAN.
    source: https://aws.amazon.com/vpc/lattice/faqs/
  - id: tgw
    text: AWS Transit Gateway is a network transit hub that interconnects VPCs and on-premises networks.
    source: https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html
  - id: app-mesh
    text: AWS ended support for AWS App Mesh on September 30, 2026.
    source: https://docs.aws.amazon.com/app-mesh/latest/userguide/what-is-app-mesh.html
cards:
  - id: vpc-lattice-021
    q: Clients in other accounts need TCP access to one database in your VPC through Amazon VPC Lattice. Which two objects do you create?
    a: "A resource gateway in the database VPC and a resource configuration for the database.\nShare the configuration so consumers can connect."
    facts: [gateway, types]
  - id: vpc-lattice-022
    q: A database published with an Amazon VPC Lattice resource configuration refuses connections although consumers are set up. Which source must its security group allow?
    a: "The resource gateway.\nThe database sees the gateway address, not the client address."
    trap: true
    facts: [source-ip]
  - id: vpc-lattice-023
    q: A consumer needs only one Amazon VPC Lattice resource configuration and no service network. How can it connect?
    a: "With a resource endpoint in its VPC.\nA service network is not required for direct access."
    facts: [access-paths]
  - id: vpc-lattice-024
    q: An auditor asks who was denied by an Amazon VPC Lattice service and why. What must be in place?
    a: "Access logs, which are off by default.\nService log entries show the caller and the auth denial reason. Send them to CloudWatch Logs, S3 or Firehose."
    facts: [logs]
  - id: vpc-lattice-025
    q: Which tool raises an alarm on rising server errors of an Amazon VPC Lattice service without parsing logs?
    a: "A CloudWatch alarm on the service response code metrics."
    facts: [metrics]
  - id: vpc-lattice-026
    q: Which items appear on the bill for an Amazon VPC Lattice service with an HTTPS listener?
    a: "Service hours, data processed and HTTP requests above 300,000 per hour.\nThere is no separate cross-AZ charge."
    facts: [service-price]
  - id: vpc-lattice-027
    q: Two Regions run workloads and one Amazon VPC Lattice service network in Region A should serve clients in Region B. Can VPC Lattice alone do it?
    a: "No. Lattice objects are Regional.\nAdd cross-Region connectivity such as VPC peering or Transit Gateway, or build Lattice in each Region."
    trap: true
    facts: [regional]
  - id: vpc-lattice-028
    q: A network must give full IP routing between many VPCs and on-premises. Is Amazon VPC Lattice or AWS Transit Gateway the better fit?
    a: "Transit Gateway.\nIt is a network hub. Lattice publishes selected services and resources instead."
    facts: [tgw, gateway]
  - id: vpc-lattice-029
    q: Can a team still choose AWS App Mesh for new service-to-service traffic, instead of Amazon VPC Lattice or ECS Service Connect?
    a: "No.\nAWS ended support for App Mesh on September 30, 2026."
    facts: [app-mesh]
---
Not everything is an HTTP service. VPC Lattice also publishes TCP resources such as databases to other VPCs and accounts. Mental model: the resource gateway is the door into the resource VPC, and the resource configuration says what is behind it.

### How it works

1. In the resource VPC, create a resource gateway across Availability Zones.
2. Create a resource configuration for an IP address, domain name, RDS database or CIDR range.
3. Share it. A consumer connects through a resource endpoint, or adds it to a service network.
4. Turn on access logs and watch CloudWatch metrics.

| Need | Fit |
|---|---|
| HTTP services with identity policies | VPC Lattice service |
| One TCP resource for another VPC | Resource configuration and resource endpoint |
| Routed network between many VPCs and sites | Transit Gateway |

### Exam cues

- If the question says share an RDS database privately with another account without connecting the networks, think resource gateway and resource configuration.
- If the question says the database rejects Lattice clients, allow the resource gateway in its security group.
- If the question says record each caller and auth result, think VPC Lattice access logs.

### Remember

- Resource types: IP, domain name, CIDR, ARN (RDS).
- Logs: off by default; CloudWatch Logs, S3 or Firehose.
- Service price: hours, GB, requests or connections above 300,000 per hour.
- Regional service.
- App Mesh support ended on September 30, 2026.

> **Trap:** Auth policies protect services, not TCP resource configurations.
