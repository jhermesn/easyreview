---
title: Shared endpoint VPCs, their DNS and their cost
level: professional
order: 30
facts:
  - id: price
    text: "Each interface endpoint is billed per hour in every Availability Zone where it is provisioned, plus per GB processed."
    source: https://aws.amazon.com/privatelink/pricing/
  - id: central
    text: "Instead of interface endpoints in every VPC, they can be hosted in a central VPC that other VPCs reach through Transit Gateway."
    source: https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/centralized-access-to-vpc-private-endpoints.html
  - id: dns
    text: "The managed private DNS zone works only in the endpoint's VPC. For shared use, disable private DNS, create a private hosted zone with an alias to the endpoint and associate it with the other VPCs."
    source: https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/centralized-access-to-vpc-private-endpoints.html
  - id: profiles
    text: "A Route 53 Profile can apply private hosted zones and interface VPC endpoints to many VPCs, and can be shared through AWS RAM with accounts in the same Region."
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/profiles.html
  - id: policy
    text: "A central endpoint has one policy for every consumer VPC. It grows harder to keep least privilege, has a larger blast radius and is limited to 20,480 characters."
    source: https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/centralized-access-to-vpc-private-endpoints.html
  - id: org
    text: "aws:PrincipalOrgID compares the requesting principal's organization with the one named in a policy."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html
  - id: gateway
    text: "Gateway endpoints have no additional charge, but cannot be used from on premises, from peered VPCs in other Regions or through a transit gateway."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html
  - id: tgw-hour
    text: "Transit gateway VPC attachments are billed hourly to the VPC account owner."
    source: https://aws.amazon.com/transit-gateway/pricing/
  - id: tgw-data
    text: "Transit gateway data processing is charged per GB to the VPC owner that sends the traffic."
    source: https://aws.amazon.com/transit-gateway/pricing/
cards:
  - id: privatelink-026
    q: Forty VPCs each need interface endpoints for ten AWS services in two zones. Why does the PrivateLink bill grow so fast?
    a: "Hours multiply by VPC, service and zone.\nThat is 800 endpoint-hours each hour, before per-GB charges."
    facts: [price]
  - id: privatelink-027
    q: Spoke VPCs reach a central interface endpoint over Transit Gateway, but the service name still resolves to public addresses. Private DNS is on for the endpoint. What is the fix?
    a: "Turn private DNS off and use your own private hosted zone with an alias, associated with the spoke VPCs.\nThe managed zone works only in the endpoint's VPC."
    facts: [dns]
  - id: privatelink-028
    q: "Teams with different access needs share one central PrivateLink interface endpoint. What is the drawback of its endpoint policy?"
    a: "**One policy covers every consumer VPC**.\nLeast privilege gets harder, a mistake affects all of them, and the policy is limited to 20,480 characters."
    facts: [policy]
  - id: privatelink-029
    q: One central interface endpoint serves many accounts. What can limit its endpoint policy to principals of the company?
    a: "An `aws:PrincipalOrgID` condition.\nThe one policy applies to all consumers and still does not replace IAM or resource policies."
    facts: [org, policy]
  - id: privatelink-030
    q: A company centralizes its interface endpoints. Should spoke VPCs also share one central S3 gateway endpoint over Transit Gateway?
    a: "No. Keep an S3 gateway endpoint in each VPC.\nGateway endpoints do not work through a transit gateway and cost nothing extra."
    trap: true
    facts: [gateway]
  - id: privatelink-031
    q: A spoke VPC sends very large volumes to a service through a central PrivateLink endpoint over Transit Gateway. What can lower its cost?
    a: "A local interface endpoint in that VPC.\nIt adds endpoint hours but removes the transit gateway per-GB charge."
    facts: [tgw-data, price, central]
  - id: privatelink-032
    q: A spoke account uses a central PrivateLink endpoint over Transit Gateway. Which transit gateway charges does that spoke account pay?
    a: "Its VPC attachment hours and data processing for the traffic it sends."
    facts: [tgw-hour, tgw-data]
---

Sharing interface endpoints from one VPC trades many hourly charges for some network plumbing and transit cost. It suits many VPCs with light use.

### How it works

1. Create the interface endpoints in a central VPC, with private DNS off.
2. Create private hosted zones with aliases and apply them to the other VPCs, directly or with a Route 53 Profile.
3. Route the other VPCs to the central VPC through Transit Gateway or peering.
4. Keep S3 and DynamoDB gateway endpoints in each VPC.

For N VPCs, central endpoints save the hours of N minus 1 endpoint sets. They add transit charges, so compare the saved hours with the GB sent times the transit price.

| Situation | Choose |
|---|---|
| Many VPCs, low volume | Central endpoints |
| One VPC with heavy volume | Local endpoint |
| Strict per-team endpoint policy | Local endpoint |
| S3 or DynamoDB from inside a VPC | Gateway endpoint in that VPC |

### Exam cues

- If the question says reduce endpoint cost across many VPCs, think a central endpoint VPC with private hosted zones.
- If the question says resolution fails from spoke VPCs, think private DNS off plus your own zone.
- If the question says least privilege per VPC with central endpoints is getting hard, think local endpoints.

### Remember

- Endpoint: per zone-hour plus per GB.
- Endpoint policy limit: 20,480 characters.
- Gateway endpoints: per VPC, no extra charge.
- Transit gateway per GB is paid by the sending VPC owner.

> **Trap:** Central is not always cheaper. At high volume the per-GB transit charge can exceed the hours saved.
