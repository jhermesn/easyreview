---
title: Endpoint paths and policy conditions
level: associate
order: 190
facts:
  - id: gateway-boundary
    text: An S3 gateway endpoint cannot be extended through VPN, peering, Transit Gateway, or Direct
      Connect; use an interface endpoint for those access paths.
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html#gateway-endpoint-considerations-s3
  - id: vpc-source-ip
    text: For S3 requests through a VPC endpoint, use aws:VpcSourceIp rather than aws:SourceIp for
      source-address conditions.
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html#gateway-endpoint-considerations-s3
  - id: pair-source-conditions
    text: Pair aws:VpcSourceIp with aws:SourceVpc, aws:SourceVpce, or aws:SourceVpcArn because unrelated
      VPCs can use overlapping private addresses.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-vpcsourceip
  - id: interface-network
    text: "An interface endpoint provides private-addressed network interfaces for a PrivateLink service. Clients need network connectivity to those addresses; DNS resolves the service name to endpoint interface addresses."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-access-aws-services.html#interface-endpoint-overview
  - id: service-public-path
    text: "Traffic from a VPC public subnet to the public S3 or DynamoDB endpoint can leave through the internet gateway while remaining on the AWS network."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html#gateway-endpoint-overview
  - id: org-id-condition-keys
    text: "The aws:ResourceOrgID condition key identifies the AWS organization of the resource-owning account, whereas aws:PrincipalOrgID identifies the AWS organization of the requesting principal."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html
  - id: gateway-policy-principal
    text: "To limit a gateway endpoint to an IAM role, keep Principal set to * and match the role ARN with the aws:PrincipalArn condition key."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-access.html#vpc-endpoint-policies-gateway
  - id: s3-private-dns
    text: "An Amazon S3 interface endpoint supports private DNS. With private DNS limited to the inbound Resolver endpoint, on-premises requests use the interface endpoint while requests from the VPC use its S3 gateway endpoint."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html#private-dns-s3
  - id: interface-service-availability
    text: "Check the AWS PrivateLink services available in the target Region before choosing an interface endpoint; the service listing for that Region identifies supported services."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/aws-services-privatelink-support.html#vpce-view-available-services
  - id: gateway-proxy
    text: An HTTP proxy in a VPC can forward on-premises S3 requests through an S3 gateway endpoint.
    source: https://aws.amazon.com/blogs/architecture/connect-amazon-s3-file-gateway-using-aws-privatelink-for-amazon-s3/
  - id: aws-backbone
    text: "Traffic between two AWS resources stays on the AWS global network even when they use public IP addresses, also across Regions. The exceptions are AWS China Regions and the AWS European Sovereign Cloud."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/how-it-works.html#what-is-aws-global-network
cards:
  - id: vpc-018
    q: On-premises clients need private access to S3 through the VPC. Can they use its S3 gateway
      endpoint over VPN?
    a: No. Use an S3 interface endpoint with suitable connectivity. Gateway endpoint access cannot
      extend through VPN, peering, Transit Gateway, or Direct Connect.
    facts:
      - gateway-boundary
  - id: vpc-019
    q: An S3 policy must restrict requests through a VPC endpoint to a private source address. Which
      condition keys should it use?
    a: aws:VpcSourceIp together with aws:SourceVpc, aws:SourceVpce, or aws:SourceVpcArn. aws:SourceIp
      does not serve endpoint requests, and a private address alone is not globally unique.
    facts:
      - vpc-source-ip
      - pair-source-conditions
  - id: vpc-098
    q: "An on-premises client resolves an AWS PrivateLink interface endpoint hostname to private IP addresses. Is DNS resolution alone enough to reach it?"
    a: "No. The client also needs network connectivity to the endpoint network interface private addresses."
    facts: [interface-network]
  - id: vpc-099
    q: "Amazon EC2 in a public VPC subnet reaches the public Amazon S3 endpoint through an internet gateway. Does this traffic leave the AWS network?"
    a: "No. This service traffic stays on the AWS network even though it uses the internet gateway."
    facts: [service-public-path]
  - id: vpc-128
    q: "In a VPC endpoint or resource policy, how do aws:ResourceOrgID and aws:PrincipalOrgID differ?"
    a: "`aws:ResourceOrgID` identifies the organization of the account that owns the accessed resource, while `aws:PrincipalOrgID` identifies the organization of the requesting principal."
    facts: [org-id-condition-keys]
  - id: vpc-133
    q: "How should an Amazon VPC S3 gateway endpoint policy restrict access to a particular IAM role?"
    a: "Set `Principal` to `*` and use an `aws:PrincipalArn` condition matching the role ARN."
    facts: [gateway-policy-principal]
  - id: vpc-134
    q: "An Amazon S3 design needs on-premises access through an interface endpoint and VPC access through a gateway endpoint. Which private DNS setting preserves those paths?"
    a: "Enable private DNS only for the inbound Resolver endpoint. On-premises requests use the interface endpoint; VPC requests use the gateway endpoint."
    facts: [s3-private-dns]
  - id: vpc-135
    q: "An application plans to use AWS PrivateLink interface endpoints in a new AWS Region. What service support must the team check first?"
    a: "Check that the required service appears in the interface endpoint service listing for that Region."
    facts: [interface-service-availability]
  - id: vpc-166
    q: How can an on-premises application use an Amazon S3 gateway endpoint indirectly?
    a: Send requests through a reachable HTTP proxy in the VPC. The proxy forwards the S3 requests through the gateway endpoint.
    facts: [gateway-boundary, gateway-proxy]
  - id: vpc-277
    q: "Two EC2 instances in different commercial AWS Regions talk through their public IP addresses. Does the traffic cross the public internet?"
    a: "No. Traffic that starts and ends in AWS stays on the AWS global network.\nThe instances still need a public route and public addresses. Use peering or a transit gateway for private addressing."
    trap: true
    facts: [aws-backbone]
---
Gateway and interface endpoints provide different paths to AWS services. Choose an endpoint based on where clients connect from, then use policy conditions that identify the source VPC or endpoint when needed.

### How it works

1. An S3 gateway endpoint is limited to clients using the VPC path. It cannot be extended through VPN, peering, Transit Gateway, or Direct Connect. An HTTP proxy in the VPC can forward on-premises S3 requests through it.
2. An interface endpoint provides private-addressed network interfaces for a PrivateLink service. DNS can resolve the service name to those addresses, but clients also need network connectivity to them.
3. Traffic from a public subnet to the public S3 or DynamoDB endpoint can pass through an internet gateway and still remain on the AWS network.
4. For S3, private DNS can be limited to the inbound Resolver endpoint. In that design, on-premises requests use the interface endpoint and VPC requests use the gateway endpoint.
5. Before choosing an interface endpoint, check that the service is available through AWS PrivateLink in the target Region.
6. For S3 endpoint requests, use `aws:VpcSourceIp` rather than `aws:SourceIp` for source-address conditions. Pair it with `aws:SourceVpc`, `aws:SourceVpce`, or `aws:SourceVpcArn`.
7. `aws:ResourceOrgID` identifies the organization of the resource-owning account; `aws:PrincipalOrgID` identifies the organization of the requesting principal. To restrict an S3 gateway endpoint policy to an IAM role, keep `Principal` as `*` and match the role ARN with `aws:PrincipalArn`.

### Exam cues

- If the question says an on-premises client needs private S3 access through a VPC, think interface endpoint, because a gateway endpoint cannot extend through VPN or Direct Connect.
- If the question says an on-premises S3 client must use a gateway endpoint indirectly, think HTTP proxy in the VPC, because it can forward the requests through that endpoint.
- If the question says DNS resolves an interface endpoint hostname to private IP addresses, think network connectivity is still required, because resolution alone does not reach the endpoint interfaces.
- If the question says traffic from a public subnet reaches the public S3 endpoint through an internet gateway, think it can remain on the AWS network, because that path is supported.
- If the question says on-premises and VPC clients need different S3 endpoint paths, think inbound-Resolver-only private DNS, because it sends on-premises requests to the interface endpoint and VPC requests to the gateway endpoint.
- If the question says an interface endpoint is planned in a new Region, think check that Region's PrivateLink service listing, because it identifies the supported services there.
- If the question says restrict endpoint requests by private source address, think `aws:VpcSourceIp` paired with a VPC or endpoint key, because private addresses can overlap across VPCs.
- If the question says distinguish the resource owner's organization from the caller's organization, think `aws:ResourceOrgID` for the owner and `aws:PrincipalOrgID` for the principal.
- If the question says restrict an S3 gateway endpoint to one IAM role, think `Principal: *` with an `aws:PrincipalArn` condition matching the role ARN.

### Remember

- Gateway endpoint access cannot extend through VPN, peering, Transit Gateway, or Direct Connect.
- Interface endpoint clients need both DNS resolution and network connectivity to the private addresses.
- Check service support in the target Region before selecting an interface endpoint.
- Use `aws:VpcSourceIp` with `aws:SourceVpc`, `aws:SourceVpce`, or `aws:SourceVpcArn`.
- `aws:ResourceOrgID` identifies the resource owner's organization; `aws:PrincipalOrgID` identifies the caller's organization.
- An S3 gateway endpoint policy can match a role ARN through `aws:PrincipalArn` while keeping `Principal` as `*`.
- A public IP address does not mean a path over the internet when both ends are in AWS.

> **Trap:** A private source IP address does not uniquely identify a VPC. Pair `aws:VpcSourceIp` with a VPC or endpoint condition key.
