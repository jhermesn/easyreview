---
title: Keeping traffic in the zone and off the NAT gateway
level: professional
order: 240
facts:
  - id: nat-price
    text: "A NAT gateway is charged per gateway-hour and per GB processed, whatever the source or destination, and standard data transfer charges apply on top."
    source: https://aws.amazon.com/vpc/pricing/
  - id: gateway-saves
    text: "Sending S3 traffic through a gateway endpoint instead of the NAT gateway avoids the NAT data processing charge."
    source: https://aws.amazon.com/vpc/pricing/
  - id: endpoint-price
    text: "An interface endpoint is billed per hour in each Availability Zone where it is provisioned, plus per GB processed."
    source: https://aws.amazon.com/privatelink/pricing/
  - id: nat-az
    text: "To reduce cross-zone data transfer, keep resources in the same zone as their NAT gateway or create a NAT gateway in each zone that has resources."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-pricing.html
  - id: central-egress
    text: "Centralizing NAT gateways behind a transit gateway saves gateway-hours but adds transit gateway data processing charges."
    source: https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/using-nat-gateway-for-centralized-egress.html
  - id: transfer
    text: "Traffic between EC2 instances or network interfaces in one Availability Zone is free, cross-zone traffic is charged per GB in each direction, and so is traffic through public or Elastic IPv4 addresses."
    source: https://aws.amazon.com/ec2/pricing/on-demand/
  - id: nlb-affinity
    text: "NLB Availability Zone affinity routing makes client DNS queries favor the load balancer address in their own zone. It applies only to clients that resolve through Route 53 Resolver."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html
  - id: eks-topology
    text: "Kubernetes topology aware routing and traffic distribution can prefer endpoints in the same zone. Spreading pods evenly across zones helps avoid overloading endpoints."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/cost-opt-networking.html
  - id: ecs-zone
    text: "Since July 2026, ECS Service Connect has zone-aware routing on by default, preferring endpoints in the caller's zone. Existing services need one redeployment."
    source: https://aws.amazon.com/about-aws/whats-new/2026/07/ecs-service-connect-zone-aware/
  - id: msk-rack
    text: "Kafka consumers on Amazon MSK can fetch from the closest replica in their own zone instead of the partition leader, by setting client.rack and the broker replica selector."
    source: https://aws.amazon.com/blogs/big-data/reduce-network-traffic-costs-of-your-amazon-msk-consumers-with-rack-awareness/
  - id: usage-type
    text: "Cross-zone data transfer appears in billing under usage types ending in DataTransfer-Regional-Bytes."
    source: https://docs.aws.amazon.com/cur/latest/userguide/cur-data-transfers-charges.html
  - id: cross-zone-off
    text: "With cross-zone load balancing disabled, each load balancer node sends traffic only to targets in its own zone, so zones with unequal target counts give targets unequal load."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html
cards:
  - id: vpc-229
    q: Private subnets send large volumes to Amazon S3 in the same Region through a NAT gateway. What removes the NAT processing charge?
    a: "An S3 gateway endpoint.\nThe traffic stops passing through the NAT gateway."
    facts: [gateway-saves, nat-price]
  - id: vpc-230
    q: "A workload reaches an AWS service through a NAT gateway. When does adding an interface VPC endpoint save money?"
    a: "When the per-GB saving exceeds the endpoint hours.\nCompare NAT per-GB processing with the endpoint's per-GB price plus its hourly charge in each zone."
    facts: [nat-price, endpoint-price]
  - id: vpc-231
    q: A company removes NAT gateways from many VPCs and centralizes egress through Transit Gateway. Which charge grows?
    a: "Transit Gateway data processing on the egress traffic.\nThe saving is in NAT gateway-hours."
    trap: true
    facts: [central-egress]
  - id: vpc-232
    q: Two EC2 instances in one Availability Zone of a VPC talk to each other through their public IPv4 addresses. Is that traffic free?
    a: "No. Use private addresses.\nSame-zone private traffic is free, but traffic through public or Elastic IPv4 addresses is charged."
    trap: true
    facts: [transfer]
  - id: vpc-233
    q: Clients in a VPC should reach the Network Load Balancer address in their own Availability Zone. Which NLB setting does this?
    a: "Availability Zone affinity client routing.\nClients must resolve the name through Route 53 Resolver."
    facts: [nlb-affinity]
  - id: vpc-234
    q: Amazon EKS services send most pod-to-pod traffic across Availability Zones. What keeps it local without changing the application?
    a: "Topology aware routing or traffic distribution on the Kubernetes Service.\nSpread pods evenly so that one zone's endpoints are not overloaded."
    facts: [eks-topology]
  - id: vpc-235
    q: An older Amazon ECS service uses Service Connect and still sends calls across zones. What enables zone-aware routing for it?
    a: "Redeploy the service once.\nZone-aware routing is on by default, but existing services need the redeployment."
    facts: [ecs-zone]
  - id: vpc-236
    q: Amazon MSK consumers pay cross-zone transfer because partition leaders are often in other zones. What reduces it?
    a: "Closest replica fetching with rack awareness.\nSet `client.rack` to the consumer's zone and configure the broker replica selector."
    facts: [msk-rack]
  - id: vpc-237
    q: A VPC bill has grown and the team suspects traffic between Availability Zones. Which usage type should they look for?
    a: "Usage types ending in `DataTransfer-Regional-Bytes`."
    facts: [usage-type]
---

Network cost is often path cost: bytes that cross a zone or pass through a NAT gateway are billed again. Keep each request local and take the cheapest door out.

### How it works

1. Find the traffic by usage type and by VPC Flow Logs.
2. Move S3 and DynamoDB traffic to gateway endpoints.
3. For other AWS services, compare interface endpoint cost with NAT processing.
4. Give each zone its own NAT gateway, and make clients prefer same-zone targets and replicas.

The break-even per zone is the endpoint hourly price divided by the difference between the NAT and endpoint per-GB prices.

| NAT layout | Fits | Cost and risk |
|---|---|---|
| One per zone | Production | More gateway-hours, no cross-zone path |
| One shared | Low-traffic non-production | Cross-zone charges, one zone to fail |
| Central egress VPC | Many VPCs | Fewer NAT hours, transit gateway per GB |

### Exam cues

- If the question says large S3 traffic through NAT, think gateway endpoint, because it removes NAT processing.
- If the question says reduce cross-zone charges for service calls, think zonal routing features, because moving to public addresses adds cost.
- If the question says many VPCs with little egress each, think central egress, because hours dominate there.

### Remember

- NAT: per hour and per GB.
- Same zone over private IPs: free. Cross-zone and public IPv4: charged.
- NLB zonal affinity needs Route 53 Resolver.
- Cross-zone usage type: `DataTransfer-Regional-Bytes`.

> **Trap:** Keeping traffic in one zone concentrates load. Zones with fewer targets can be overloaded, so keep capacity even.
