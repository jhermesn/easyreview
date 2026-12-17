---
title: Gateway endpoints and endpoint policies
level: associate
order: 30
facts:
  - id: gateway-routes
    text: "A gateway endpoint adds a service prefix-list route to associated route tables. Clients use the service public endpoint through that route. AWS manages the route: associate or disassociate the route table to add or remove it; direct edits and deletion are not allowed."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html#gateway-endpoint-routing
  - id: gateway-boundary
    text: An S3 gateway endpoint cannot be extended through VPN, peering, Transit Gateway, or Direct
      Connect; use an interface endpoint for those access paths.
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html#gateway-endpoint-considerations-s3
  - id: gateway-controls
    text: Client security groups and subnet ACLs must allow service traffic; security groups can
      reference service prefix lists but ACLs cannot.
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html#gateway-endpoint-security
  - id: policy-boundary
    text: An endpoint policy controls use of the endpoint and does not replace or override identity or
      resource policies.
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-access.html#vpc-endpoints-access
  - id: policy-default
    text: The default endpoint policy permits full access through the endpoint, subject to other
      applicable authorization policies.
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-access.html#default-endpoint-policy
  - id: policy-deny
    text: An explicit deny in an applicable IAM policy overrides an allow.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html#reference_policies_evaluation-logic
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
  - id: s3-policy-resources
    text: "For direct bucket access in an S3 endpoint policy, s3:ListBucket uses a bucket ARN, while s3:GetObject uses object ARNs."
    source: https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazons3.html#list_s3-actions-as-permissions
  - id: s3-source-vpce
    text: "An S3 bucket policy can deny requests that do not arrive through a specified VPC endpoint ID by checking aws:SourceVpce with StringNotEquals."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-bucket-policies-vpc-endpoint.html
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
cards:
  - id: vpc-006
    q: An S3 gateway endpoint policy allows a bucket, but the request is denied. Why can that happen?
    a: The endpoint policy does not replace IAM or bucket policies. Other applicable policies must
      authorize the request, and an explicit deny overrides an allow.
    trap: true
    facts:
      - policy-boundary
      - policy-deny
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
  - id: vpc-096
    q: "Must an Amazon VPC S3 gateway endpoint have an endpoint network interface in each Availability Zone?"
    a: "No. Associate the client subnet route tables with the gateway endpoint; matching service traffic follows the endpoint route."
    facts: [gateway-routes]
  - id: vpc-097
    q: "Must an application change its standard Amazon S3 service hostname to use a VPC gateway endpoint?"
    a: "No. Requests to the service public endpoint follow the matching gateway endpoint route in the associated route table."
    facts: [gateway-routes]
  - id: vpc-098
    q: "An on-premises client resolves an AWS PrivateLink interface endpoint hostname to private IP addresses. Is DNS resolution alone enough to reach it?"
    a: "No. The client also needs network connectivity to the endpoint network interface private addresses."
    facts: [interface-network]
  - id: vpc-099
    q: "Amazon EC2 in a public VPC subnet reaches the public Amazon S3 endpoint through an internet gateway. Does this traffic leave the AWS network?"
    a: "No. This service traffic stays on the AWS network even though it uses the internet gateway."
    facts: [service-public-path]
  - id: vpc-116
    q: "How can an Amazon S3 gateway endpoint policy allow access to specific buckets and their objects?"
    a: "List the bucket and object ARNs in the policy Resource field."
    facts: [s3-policy-resources]
  - id: vpc-127
    q: "How can an Amazon S3 bucket policy block all requests except those arriving through a specific VPC endpoint?"
    a: "Add a Deny statement with a `StringNotEquals` condition on `aws:SourceVpce` matching the VPC endpoint ID."
    facts: [s3-source-vpce]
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
  - id: vpc-136
    q: "How can an Amazon VPC remove an AWS-managed S3 gateway endpoint route from one subnet route table?"
    a: "Disassociate that route table from the gateway endpoint. The endpoint route cannot be deleted or edited directly."
    facts: [gateway-routes]
  - id: vpc-137
    q: "An Amazon S3 endpoint policy allows GetObject on a bucket ARN but object reads fail. Which resource ARN should the policy allow?"
    a: "An object ARN, such as `arn:aws:s3:::example-bucket/*`. `s3:ListBucket` uses the bucket ARN; `s3:GetObject` uses object ARNs."
    facts: [s3-policy-resources]
  - id: vpc-166
    q: How can an on-premises application use an Amazon S3 gateway endpoint indirectly?
    a: Send requests through a reachable HTTP proxy in the VPC. The proxy forwards the S3 requests through the gateway endpoint.
    facts: [gateway-boundary, gateway-proxy]
diagrams:
  - id: vpc-s3-gateway-path
    title: S3 traffic follows the gateway endpoint route
    width: 1000
    height: 230
    nodes:
      - id: client
        label: EC2 instance
        icon: res-ec2-instance
        tone: compute
        x: 25
        y: 85
        w: 230
        h: 72
      - id: vpc
        label: VPC
        icon: virtual-private-cloud
        tone: network
        x: 365
        y: 85
        w: 230
        h: 72
      - id: s3
        label: S3
        icon: simple-storage-service
        tone: storage
        x: 705
        y: 85
        w: 230
        h: 72
    edges:
      - from: client
        to: vpc
        step: 1
        label: prefix route
      - from: vpc
        to: s3
        step: 2
        label: to S3
    steps:
      - The client subnet uses a route table associated with the S3 gateway endpoint.
      - The AWS-managed S3 prefix-list route sends matching traffic through the endpoint.
---

A gateway endpoint gives a VPC a route to S3 or DynamoDB without NAT or an internet gateway. A prefix list is an AWS-managed set of service address ranges used as the route destination. The endpoint policy controls what requests may pass through that endpoint.

### How it works

1. Create the gateway endpoint for S3 or DynamoDB in the service's Region.
2. Associate the subnets' route tables. AWS adds a route whose destination is the service prefix list and whose target is the endpoint. Clients keep using the service endpoint hostname; there is no endpoint network interface to place in each AZ.
3. Permit the service traffic in client security groups and subnet ACLs. Groups can reference the prefix list; ACL rules need address ranges.
4. Evaluate the endpoint policy alongside identity and resource policies, such as IAM and S3 bucket policies. The endpoint policy does not replace them, and an applicable explicit deny wins.
5. For source-address conditions on S3 endpoint requests, use `aws:VpcSourceIp` with a VPC or endpoint condition. In an S3 bucket policy, use `aws:SourceVpce` to deny requests outside a specified VPC endpoint ID. Use `aws:ResourceOrgID` to restrict access by the resource owner's organization and `aws:PrincipalOrgID` to restrict by the caller's organization.

For a gateway endpoint role restriction, use `Principal: *` with an `aws:PrincipalArn` condition. Match S3 policy resources to the action: a bucket ARN for `s3:ListBucket` and object ARNs for `s3:GetObject`.

An S3 interface endpoint supports private DNS. Limiting private DNS to the inbound Resolver endpoint lets on-premises requests use the interface endpoint while VPC requests use the gateway endpoint. Check the target Region for interface endpoint service support before choosing this design.

### Exam cues

- If the question says an on-premises client must use an S3 gateway endpoint indirectly, think a reachable proxy in the VPC, because the proxy can forward its S3 requests through the endpoint.

- If the question says restrict S3 gateway endpoint access to specific buckets and objects, think bucket and object ARNs in the endpoint policy, because its resource list limits requests through the endpoint.
- If the question says instances need S3 access without NAT in the same Region, think gateway endpoint plus route-table association, because its prefix-list route reaches S3 without an internet gateway.
- If the question says clients connect from on premises or a peered VPC, think an S3 interface endpoint, because the gateway endpoint cannot extend across those connections. An interface endpoint provides a private network interface for the service.
- If the question says a permissive endpoint policy still yields AccessDenied, think IAM and resource policy evaluation, because endpoint permission alone does not replace authorization.
- If the question says allow S3 bucket access only through one VPC endpoint, think an S3 bucket policy `Deny` with `StringNotEquals` on `aws:SourceVpce`, because it blocks requests from outside that endpoint ID.
- If the question says restrict a VPC endpoint to resources owned by your organization versus callers from your organization, think `aws:ResourceOrgID` for resource ownership and `aws:PrincipalOrgID` for caller identity.

### Remember

- Gateway endpoint routes are managed by AWS; change route-table associations to add or remove them.
- S3 interface endpoints support private DNS, including an inbound-Resolver-only option.

- Gateway endpoints support S3 and DynamoDB, have no additional endpoint charge, and do not use PrivateLink.
- Interface endpoint clients need connectivity to the endpoint private addresses as well as DNS resolution.
- Traffic to S3 or DynamoDB through an internet gateway can stay on the AWS network.
- Prefix lists are Region-specific. A gateway endpoint route does not cover a service in another Region.
- The default endpoint policy permits full endpoint access subject to other applicable policies.
- Use `aws:VpcSourceIp` with `aws:SourceVpc`, `aws:SourceVpce`, or `aws:SourceVpcArn`.

> **Trap:** An allowed private IP range is not a unique VPC identity. Unrelated VPCs can use the same addresses, so pair source-address conditions with a VPC or endpoint identifier.
