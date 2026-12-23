---
title: VPC origins for private load balancers and instances
level: associate
order: 140
facts:
  - id: targets
    text: "CloudFront VPC origins can be Application Load Balancers, Network Load Balancers or EC2 instances that sit in private subnets, so that all traffic enters through CloudFront."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-vpc-origins.html
  - id: igw
    text: "The VPC needs an internet gateway to denote that it can receive internet traffic, but the gateway does not route traffic to the origin and no route changes are needed."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-vpc-origins.html
  - id: ipv4
    text: "CloudFront reaches a VPC origin through a network interface it manages in the private subnet, which needs a free IPv4 address."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-vpc-origins.html
  - id: security-group
    text: "The origin must have a security group that allows either the CloudFront origin-facing managed prefix list or the service-managed `CloudFront-VPCOrigins-Service-SG`; the latter exists only after the VPC origin is created and limits traffic to your own distributions."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-vpc-origins.html
  - id: restrictions
    text: "VPC origins do not support Gateway Load Balancers, gRPC traffic or Lambda@Edge origin request and origin response triggers."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-vpc-origins.html
  - id: nlb-sg
    text: "A Network Load Balancer needs a security group attached to be used as a VPC origin."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-vpc-origins.html
  - id: nacl
    text: "Inbound network ACL rules are not evaluated for CloudFront traffic to a VPC origin, but outbound rules are evaluated on the return path."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-vpc-origins.html
  - id: sharing
    text: "VPC origins can be shared with other AWS accounts, inside or outside the organization, from CloudFront or with AWS RAM."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-vpc-origins.html
  - id: header-bypass
    text: "With an internet-facing ALB origin that checks a custom header, a client that learns the header can send requests to the ALB directly."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/restrict-access-to-load-balancer.html
  - id: oac-s3
    text: "An S3 origin is restricted to CloudFront with origin access control."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html
cards:
  - id: cloudfront-118
    q: "A team creates an Amazon CloudFront VPC origin in a VPC with only private subnets and no internet gateway. Is that acceptable?"
    a: "**No.** Attach an internet gateway to the VPC.\nIt carries no origin traffic and needs no route changes."
    trap: true
    facts: [igw]
  - id: cloudfront-119
    q: "Which security group source gives a CloudFront VPC origin the tightest inbound rule, limited to your own distributions?"
    a: "**`CloudFront-VPCOrigins-Service-SG`.**\nIt exists after the VPC origin is created. The managed prefix list is broader."
    facts: [security-group]
  - id: cloudfront-120
    q: "An internet-facing ALB trusts a secret header added by Amazon CloudFront. Why are Amazon CloudFront VPC origins a stronger design?"
    a: "**The ALB stops being reachable from the internet.**\nWith the header pattern, anyone who learns the value can call the ALB and skip the edge."
    facts: [targets, header-bypass]
  - id: cloudfront-121
    q: "An application behind Amazon CloudFront serves gRPC from an internal ALB. Can the ALB be a VPC origin?"
    a: "**No.** VPC origins don't support gRPC."
    trap: true
    facts: [restrictions]
  - id: cloudfront-122
    q: "A CloudFront distribution uses Lambda@Edge on origin request. Can its custom origin move to a VPC origin unchanged?"
    a: "**No.** VPC origins don't support origin request or origin response triggers.\nMove the logic or keep another origin design."
    trap: true
    facts: [restrictions]
  - id: cloudfront-123
    q: "A central account runs Amazon CloudFront and workload accounts own private ALBs. How does the distribution use them?"
    a: "**Workload accounts share their VPC origins** with the central account, from CloudFront or with AWS RAM."
    facts: [sharing]
  - id: cloudfront-124
    q: "Amazon CloudFront must be the only reader of a private S3 bucket. Is a VPC origin the answer?"
    a: "**No.** Use origin access control.\nVPC origins are for load balancers and EC2 instances."
    trap: true
    facts: [oac-s3, targets]
---
A VPC origin lets CloudFront reach a load balancer or instance that has no public address. It replaces the workarounds that keep a public origin and try to reject everyone except CloudFront.

### How it works

1. Attach an internet gateway to the VPC and keep the origin in a private subnet.
2. Create the VPC origin from the ALB, NLB or instance. CloudFront adds a network interface in the subnet.
3. Allow CloudFront in the origin's security group.
4. Select the VPC origin in the distribution. Share it with other accounts when needed.

| Origin | Keep it private with |
|---|---|
| Internal ALB, NLB or EC2 instance | VPC origin |
| S3 bucket | Origin access control |
| Public ALB or server you can't move | Managed prefix list, plus a secret header |

### Exam cues

- If the question says nobody may bypass WAF at the edge and the ALB should be private, think VPC origin, because all traffic to the private ALB then enters through CloudFront.
- If the question says a secret header or prefix list to protect a public ALB and asks for less to manage, think VPC origin, because the origin leaves the internet and there is no header to keep secret.
- If the question says one distribution account and many workload accounts, think sharing VPC origins, because other accounts can share theirs from CloudFront or with AWS RAM.
- If the question says S3, think origin access control, because VPC origins cover load balancers and EC2 instances, not buckets.

### Remember

- Targets: ALB, NLB, EC2.
- Internet gateway attached, no route to the origin needed.
- Not supported: Gateway Load Balancer, gRPC, Lambda@Edge origin triggers.

> **Trap:** An internet gateway is required even though no traffic to the origin goes through it.
