---
title: Gateway endpoints and endpoint policies
level: associate
order: 30
facts:
  - id: gateway-routes
    text: "A gateway endpoint adds a service prefix-list route to associated route tables. Clients use the service public endpoint through that route. AWS manages the route: associate or disassociate the route table to add or remove it; direct edits and deletion are not allowed."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html#gateway-endpoint-routing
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
  - id: s3-policy-resources
    text: "For direct bucket access in an S3 endpoint policy, s3:ListBucket uses a bucket ARN, while s3:GetObject uses object ARNs."
    source: https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazons3.html#list_s3-actions-as-permissions
  - id: s3-source-vpce
    text: "An S3 bucket policy can deny requests that do not arrive through a specified VPC endpoint ID by checking aws:SourceVpce with StringNotEquals."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-bucket-policies-vpc-endpoint.html
cards:
  - id: vpc-006
    q: An S3 gateway endpoint policy allows a bucket, but the request is denied. Why can that happen?
    a: The endpoint policy does not replace IAM or bucket policies. Other applicable policies must
      authorize the request, and an explicit deny overrides an allow.
    trap: true
    facts:
      - policy-boundary
      - policy-deny
  - id: vpc-096
    q: "Must an Amazon VPC S3 gateway endpoint have an endpoint network interface in each Availability Zone?"
    a: "No. Associate the client subnet route tables with the gateway endpoint; matching service traffic follows the endpoint route."
    facts: [gateway-routes]
  - id: vpc-097
    q: "Must an application change its standard Amazon S3 service hostname to use a VPC gateway endpoint?"
    a: "No. Requests to the service public endpoint follow the matching gateway endpoint route in the associated route table."
    facts: [gateway-routes]
  - id: vpc-116
    q: "How can an Amazon S3 gateway endpoint policy allow access to specific buckets and their objects?"
    a: "List the bucket and object ARNs in the policy Resource field."
    facts: [s3-policy-resources]
  - id: vpc-127
    q: "How can an Amazon S3 bucket policy block all requests except those arriving through a specific VPC endpoint?"
    a: "Add a Deny statement with a `StringNotEquals` condition on `aws:SourceVpce` matching the VPC endpoint ID."
    facts: [s3-source-vpce]
  - id: vpc-136
    q: "How can an Amazon VPC remove an AWS-managed S3 gateway endpoint route from one subnet route table?"
    a: "Disassociate that route table from the gateway endpoint. The endpoint route cannot be deleted or edited directly."
    facts: [gateway-routes]
  - id: vpc-137
    q: "An Amazon S3 endpoint policy allows GetObject on a bucket ARN but object reads fail. Which resource ARN should the policy allow?"
    a: "An object ARN, such as `arn:aws:s3:::example-bucket/*`. `s3:ListBucket` uses the bucket ARN; `s3:GetObject` uses object ARNs."
    facts: [s3-policy-resources]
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

A gateway endpoint adds an AWS-managed service prefix-list route to associated route tables, so clients reach a service through its public endpoint. Its endpoint policy is one layer of authorization, not a replacement for identity or resource policies.

### How it works

1. Associate the route tables with the gateway endpoint. AWS adds a route whose destination is the service prefix list and whose target is the endpoint. Clients continue to use the service public endpoint.
2. AWS manages the endpoint route. Associate or disassociate a route table to add or remove it; the route cannot be edited or deleted directly.
3. Permit service traffic in client security groups and subnet ACLs. Security groups can reference service prefix lists, but ACLs cannot.
4. Apply the endpoint policy alongside identity and resource policies, such as IAM and S3 bucket policies. The default endpoint policy permits full access through the endpoint, subject to other applicable policies, and an applicable explicit deny overrides an allow.
5. Match S3 policy resources to the action: `s3:ListBucket` uses a bucket ARN, while `s3:GetObject` uses object ARNs. A bucket policy can deny requests that do not arrive through a specified VPC endpoint ID with `aws:SourceVpce` and `StringNotEquals`.

### Exam cues

- If the question says remove an AWS-managed endpoint route from one route table, think disassociate that route table, because the route cannot be edited or deleted directly.
- If the question says use the standard service hostname with a gateway endpoint, think the matching route table entry, because clients reach the service public endpoint through that route.
- If the question says permit traffic through an endpoint but an S3 request is denied, think identity and resource policy evaluation, because the endpoint policy does not replace those policies.
- If the question says allow S3 bucket listing and object reads, think bucket ARN for `s3:ListBucket` and object ARNs for `s3:GetObject`, because the actions use different resource types.
- If the question says allow S3 bucket access only through one VPC endpoint, think a bucket policy `Deny` with `StringNotEquals` on `aws:SourceVpce`, because it denies requests that do not arrive through that endpoint ID.

### Remember

- Gateway endpoint routes are AWS-managed; associate or disassociate route tables to add or remove them.
- Security groups can reference service prefix lists; subnet ACLs cannot.
- The default endpoint policy permits full endpoint access subject to other applicable policies.
- `s3:ListBucket` uses a bucket ARN; `s3:GetObject` uses object ARNs.
- A bucket policy can use `aws:SourceVpce` with `StringNotEquals` to deny requests outside a specified endpoint.

> **Trap:** An allow in an endpoint policy does not override an applicable identity or resource policy. An explicit deny still overrides an allow.
