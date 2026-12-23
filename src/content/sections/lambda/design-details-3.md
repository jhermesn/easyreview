---
title: "Scaling, shared files, and network paths"
level: associate
order: 920
facts:
  - id: scaling-rate
    text: "Each Lambda function can scale by up to 1,000 execution environments every 10 seconds in each Region, and unused scaling capacity does not accrue."
    source: https://docs.aws.amazon.com/lambda/latest/dg/scaling-behavior.html#scaling-rate
  - id: event-function-pricing
    text: On-demand Lambda Event Function charges depend on request count and execution duration measured using configured memory.
    source: https://aws.amazon.com/lambda/pricing/
  - id: firehose-volume-pricing
    text: Amazon Data Firehose charges for ingested data volume, with additional charges for certain optional features.
    source: https://aws.amazon.com/firehose/pricing/
  - id: efs-mount
    text: Lambda can mount shared EFS files through an access point to a local directory beginning with /mnt/.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem-efs.html#configuration-filesystem-efs
  - id: efs-az
    text: Create EFS mount targets in every Availability Zone used by the Lambda function.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem-efs.html#configuration-filesystem-efs
  - id: efs-network
    text: EFS mount targets must be reachable from the Lambda subnets, with NFS traffic on port 2049 allowed by function and mount-target security groups.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem-efs.html#configuration-filesystem-efs
  - id: efs-permissions
    text: With a user-configured EFS IAM policy, Lambda needs ClientMount and, for writes, ClientWrite permissions plus VPC connectivity permissions.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem-efs.html#configuration-filesystem-efs
  - id: efs-cross-account
    text: Cross-account Lambda access to EFS requires network visibility through VPC routing or peering and IAM permissions to mount the file system.
    source: https://aws.amazon.com/blogs/aws/new-a-shared-file-system-for-your-lambda-functions/
  - id: ipv6
    text: Outbound IPv6 support is disabled by default and requires all selected Lambda subnets to be dual stack.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html#configuration-vpc-ipv6
  - id: ipv6-egress
    text: An egress-only internet gateway provides an outbound internet route for IPv6 in the Lambda VPC internet-access setup.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc-internet.html#configuration-vpc-internet
  - id: eni-limit
    text: "Network connectivity errors for a VPC-connected function can come from running out of IP addresses or network interfaces; ENILimitReachedException means the VPC hit its network interface quota (3,000 per VPC by default)."
    source: https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-networking.html#troubleshooting-networking-limit
  - id: peered-vpc-access
    text: "A VPC-connected Lambda function can access a resource in a peered VPC when routing and resource permissions allow it."
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc-cross-account.html
  - id: multi-az
    text: "Lambda runs a function in multiple Availability Zones of the Region, so it can still process events when one zone has a service interruption."
    source: https://docs.aws.amazon.com/lambda/latest/dg/security-resilience.html
  - id: vpc-multi-az
    text: "For a function connected to a VPC, AWS says to specify subnets in multiple Availability Zones for high availability."
    source: https://docs.aws.amazon.com/lambda/latest/dg/security-resilience.html
cards:
  - id: lambda-065
    q: "How fast can one Lambda function add concurrency during a sudden burst?"
    a: "Up to 1,000 more execution environments every 10 seconds per function per Region, within the account concurrency quota."
    facts: [scaling-rate]
  - id: lambda-101
    q: What usage should a team compare when estimating the cost of on-demand AWS Lambda Event Functions and Amazon Data Firehose for a streaming workload?
    a: Compare Lambda requests, duration and configured memory with Firehose data volume and any optional feature usage.
    facts: [event-function-pricing, firehose-volume-pricing]
  - id: lambda-049
    q: Multiple Lambda environments need access to the same persistent files. What should the team configure?
    a: Mount EFS through an access point under /mnt/. Provide mount targets in the function Availability Zones, allow NFS port 2049, and configure the required IAM permissions.
    facts:
      - efs-mount
      - efs-az
      - efs-network
      - efs-permissions
  - id: lambda-050
    q: A Lambda function can mount local EFS but cannot mount EFS in another account after an IAM grant. What else must the team establish?
    a: Provide routed VPC connectivity, such as peering, to the EFS mount targets and allow NFS traffic. IAM permission alone does not establish the network path.
    facts:
      - efs-cross-account
      - efs-network
  - id: lambda-051
    q: Can a VPC-connected Lambda function use outbound IPv6 without an IPv4 NAT gateway?
    a: Yes, with outbound IPv6 enabled, dual-stack selected subnets, and the appropriate IPv6 internet route, such as an egress-only internet gateway. IPv4 NAT is not the only internet-access path.
    trap: true
    facts:
      - ipv6
      - ipv6-egress
  - id: lambda-064
    q: "A VPC-connected Lambda function in a small /27 subnet starts failing with network interface errors as load grows. What are likely causes?"
    a: "The subnet ran out of free IP addresses, or the VPC reached its network interface quota (ENILimitReachedException). Use larger subnets or raise the quota."
    facts: [eni-limit]
  - id: lambda-103
    q: "How can a VPC-connected AWS Lambda function access a resource in a peered VPC?"
    a: "Configure VPC peering, routes and permissions for the resource."
    facts: [peered-vpc-access]
  - id: lambda-203
    q: "An AWS Lambda function connected to a VPC uses one private subnet. Lambda already runs in several Availability Zones, so is the function highly available?"
    a: "No. Its VPC connection depends on one zone.\nSelect subnets in multiple Availability Zones. A function with no VPC connection needs no setup for this."
    trap: true
    facts: [multi-az, vpc-multi-az]
---
Lambda scaling, shared storage, network access, and usage pricing each have distinct limits and requirements. Match the configuration to the workload rather than assuming capacity or permissions in one area provide the others.

### How it works

1. A Lambda function can add up to 1,000 execution environments every 10 seconds in each Region. Unused scaling capacity does not accumulate for a later burst.
2. To share files, mount EFS through an access point at a local path beginning with `/mnt/`. Provide mount targets in every Availability Zone used by the function and allow NFS traffic on port 2049 between the function and mount-target security groups. With a user-configured EFS IAM policy, grant `ClientMount`, `ClientWrite` for writes, and VPC connectivity permissions.
3. For cross-account EFS, provide both network visibility to the mount targets through VPC routing or peering and IAM permission to mount the file system.
4. Outbound IPv6 is disabled by default. Enable it with dual-stack subnets, then provide an IPv6 outbound route such as an egress-only internet gateway.
5. To estimate on-demand Lambda Event Function and Amazon Data Firehose charges, compare Lambda request count and execution duration at configured memory with Firehose ingested data volume and optional features.
6. If a VPC-connected function has network connectivity errors, check for exhausted subnet IP addresses and the VPC network interface quota. `ENILimitReachedException` indicates the interface quota was reached.
7. Lambda runs functions across Availability Zones by itself. For a VPC-connected function, select subnets in several zones to keep that property.

### Exam cues

- If a sudden burst needs more execution environments, think up to 1,000 per 10 seconds per function per Region, because unused scaling capacity does not accrue.
- If Lambda environments need shared persistent files, think EFS mounted through an access point, because it exposes shared files at a local `/mnt/` path.
- If cross-account EFS access has IAM permission but cannot reach the mount targets, think VPC routing or peering, because IAM does not provide network visibility.
- If a VPC-connected function needs outbound IPv6 without an IPv4 NAT path, think dual-stack subnets and an egress-only internet gateway, because IPv6 has its own outbound route.
- If network errors appear for a VPC-connected function, think subnet IP availability or the VPC network interface quota, because either can block connectivity.
- If comparing Lambda Event Functions with Data Firehose costs, think requests, duration, and configured memory versus ingested data volume and optional features, because the services use different pricing measures.

### Remember

- Scaling capacity does not accumulate between bursts.
- EFS NFS traffic uses port 2049; the Lambda mount path begins with `/mnt/`.
- Every selected Lambda subnet must be dual stack for outbound IPv6.
- The default VPC network interface quota is 3,000.
- A VPC-connected function needs subnets in more than one Availability Zone for high availability.

> **Trap:** IAM permission alone does not provide cross-account network access to EFS. The function also needs a routed network path to the mount targets.
