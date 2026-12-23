---
title: IPv6 across hybrid links, load balancers, DNS and EKS
level: professional
order: 230
facts:
  - id: tgw
    text: "IPv6 support on a transit gateway VPC attachment is disabled by default. Enabling it gives the attachment interface an IPv6 address and lets VPC IPv6 CIDRs propagate. An attachment cannot use IPv6-only subnets."
    source: https://docs.aws.amazon.com/vpc/latest/tgw/tgw-vpc-attachments.html
  - id: dx
    text: "A Direct Connect virtual interface can carry one IPv4 and one IPv6 BGP session, but not two sessions of the same address family. Public virtual interfaces accept IPv6 prefixes from /1 to /64."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/WorkingWithVirtualInterfaces.html
  - id: vpn
    text: "A Site-to-Site VPN connection carries IPv4 or IPv6 inner packets, not both. IPv6 inner traffic needs a transit gateway or Cloud WAN, and IPv6 cannot be enabled on an existing connection."
    source: https://docs.aws.amazon.com/vpn/latest/s2svpn/ipv4-ipv6.html
  - id: alb
    text: "Application Load Balancers offer ipv4, dualstack and dualstack-without-public-ipv4 address types. Traffic to targets follows the IP address type of the target group."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html
  - id: nlb
    text: "Network Load Balancers offer ipv4 and dualstack address types."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html
  - id: cloudfront
    text: "With IPv6 enabled on a CloudFront distribution, Route 53 needs two alias records for it, one for IPv4 (A) and one for IPv6 (AAAA)."
    source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-to-cloudfront-distribution.html
  - id: eks-family
    text: "An EKS cluster's IP family is chosen at creation and cannot be changed. An IPv6 cluster needs Nitro or Fargate nodes and does not support custom networking; its VPC CNI uses prefix delegation on EC2 nodes."
    source: https://docs.aws.amazon.com/eks/latest/userguide/cni-ipv6.html
  - id: eks-pods
    text: "In an EKS IPv6 cluster, pods and services get only IPv6 addresses. Pods reach IPv4-only destinations through NAT on the node, so DNS64 and NAT64 are not needed."
    source: https://docs.aws.amazon.com/eks/latest/userguide/cni-ipv6.html
  - id: eks-ipv4
    text: "For an IPv4 EKS cluster running short of addresses, options include prefix delegation for more addresses per network interface and custom networking that places pods in subnets from a secondary CIDR, such as one from 100.64.0.0/10."
    source: https://docs.aws.amazon.com/eks/latest/best-practices/ip-opt.html
  - id: endpoint-records
    text: "An interface endpoint's DNS record IP type sets the records created: A for IPv4, AAAA for IPv6, or both for dualstack. It must be compatible with the endpoint's IP address type."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-share-your-services.html
  - id: endpoint-service
    text: "An endpoint service can accept IPv6 when its Network Load Balancers are dualstack, even if the targets support only IPv4."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-share-your-services.html
cards:
  - id: vpc-220
    q: An Amazon VPC and its Transit Gateway attachment subnets have IPv6 CIDRs, but the transit gateway route table shows no IPv6 VPC route. What is the likely cause?
    a: "IPv6 support is not enabled on the VPC attachment.\nIt is off by default, and it is what propagates the IPv6 CIDRs."
    facts: [tgw]
  - id: vpc-221
    q: A Direct Connect virtual interface already has an IPv4 BGP session. How can it also route IPv6?
    a: "Add an IPv6 BGP peering session to the same virtual interface.\nA virtual interface can have one session per address family."
    facts: [dx]
  - id: vpc-222
    q: An existing IPv4 Site-to-Site VPN on a transit gateway must now carry IPv6 traffic too. Can IPv6 be switched on for that connection?
    a: "No. Create an IPv6 connection.\nOne connection carries only one inner family, so keep a second one for IPv4."
    trap: true
    facts: [vpn]
  - id: vpc-223
    q: IPv6 clients must reach an Application Load Balancer that should have no public IPv4 addresses. Which address type fits?
    a: "`dualstack-without-public-ipv4`.\nPlain `dualstack` also serves public IPv4. Network Load Balancers list only `ipv4` and `dualstack`."
    facts: [alb, nlb]
  - id: vpc-224
    q: A team runs an IPv4 Amazon EKS cluster and wants its pods to use IPv6. Can the cluster be switched?
    a: "No. Create a new IPv6 cluster.\nThe IP family is fixed at creation."
    trap: true
    facts: [eks-family]
  - id: vpc-225
    q: Pods in an Amazon EKS IPv6 cluster must call an IPv4-only API. Must the team set up DNS64 and a NAT64 gateway route?
    a: "No. The node translates the pod traffic to IPv4.\nDNS64 and NAT64 are for other IPv6-only workloads."
    trap: true
    facts: [eks-pods]
  - id: vpc-226
    q: An Amazon EKS cluster must stay IPv4, but the routable subnets are running out of pod addresses. What can the team use?
    a: "Custom networking with pod subnets from a secondary CIDR, such as `100.64.0.0/10`.\nPrefix delegation raises pod density per node."
    facts: [eks-ipv4]
  - id: vpc-227
    q: An interface VPC endpoint is dualstack, but IPv6 clients get no address for the service name. Which endpoint DNS setting controls the AAAA records?
    a: "The DNS record IP type.\nUse `ipv6` or `dualstack` so that AAAA records are created."
    facts: [endpoint-records]
  - id: vpc-228
    q: A provider wants IPv6 consumers on its PrivateLink endpoint service, but the servers behind the NLB support only IPv4. Is that possible?
    a: "Yes. Make the NLBs dualstack and enable IPv6 on the service.\nThe targets do not need IPv6."
    facts: [endpoint-service]
---

A dual-stack VPC is only the start. Each service at its edge has its own IPv6 switch, limit or new resource.

### How it works

1. Turn on IPv6 on each transit gateway attachment and check IPv6 routes separately from IPv4.
2. Add an IPv6 BGP session on Direct Connect, and a separate IPv6 VPN connection where needed.
3. Set load balancers and endpoints to an IPv6-capable address type.
4. Publish AAAA records next to A records.

| Component | What IPv6 takes |
|---|---|
| Transit gateway attachment | Enable IPv6 support |
| Direct Connect | Second BGP session, one per family |
| Site-to-Site VPN | Separate IPv6 connection on TGW or Cloud WAN |
| ALB, NLB | `dualstack` type |
| CloudFront | Enable IPv6 and add an AAAA alias |
| EKS | New IPv6 cluster |

### Exam cues

- If the question says pods exhaust IPv4 addresses and a new cluster is acceptable, think EKS IPv6, because pods stop using VPC IPv4 addresses.
- If the question says the cluster must stay IPv4, think prefix delegation or custom networking.
- If the question says IPv6 over a virtual private gateway VPN, eliminate it, because IPv6 inner traffic needs a transit gateway or Cloud WAN.

### Remember

- TGW attachment IPv6 support: off by default.
- VPN: one inner family per connection.
- NLB types: `ipv4`, `dualstack`. ALB adds `dualstack-without-public-ipv4`.
- EKS family: set at creation.

> **Trap:** Enabling IPv6 on a VPC does not enable it on attachments, load balancers, VPN connections or clusters.
