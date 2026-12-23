---
title: Outposts networking, capacity and failure behaviour
level: professional
order: 20
facts:
  - id: service-link
    text: The service link is a set of encrypted VPN connections from the Outpost to its home Region, initiated by the Outpost. It carries management traffic and VPC traffic between the Outpost and the Region.
    source: https://docs.aws.amazon.com/outposts/latest/userguide/service-links.html
  - id: link-needs
    text: The service link can use Direct Connect or the internet, and AWS requires redundant connectivity of at least 500 Mbps per compute rack with at most 175 ms round trip latency.
    source: https://docs.aws.amazon.com/outposts/latest/userguide/service-links.html
  - id: anchor
    text: Each Outpost is anchored to one Availability Zone of a Region, chosen when ordering, and failures there or in the Region can cost you Outpost management.
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-outposts-high-availability-design/aws-outposts-high-availability-design.html
  - id: routing-modes
    text: The local gateway advertises addresses to the site with BGP. Direct VPC routing, the default, uses instance private IPs without NAT. The other mode uses a customer-owned IP pool that you provide.
    source: https://docs.aws.amazon.com/outposts/latest/userguide/routing.html
  - id: disconnect
    text: While an Outpost is disconnected, running instances and their EBS volumes stay reachable through the local gateway. Requests to launch, start, stop or terminate instances take effect only after the service link is restored, and CloudWatch metrics are not backfilled.
    source: https://aws.amazon.com/outposts/rack/faqs/
  - id: eks-local
    text: Amazon EKS local clusters run wholly on an Outpost. During a disconnect IAM is unavailable, so prepare X.509 certificates, local DNS and locally reachable container images.
    source: https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-network-disconnects.html
  - id: capacity
    text: Outpost capacity is finite, so order enough for an N+M model, where M is spare capacity that absorbs server failures.
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-outposts-high-availability-design/thinking-in-terms-of-failure-modes.html
  - id: spread
    text: A spread placement group on an Outpost can spread instances across hosts, which works with a single rack, or across racks.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups-outpost.html
  - id: multi-outpost
    text: Running an application on several Outposts that are anchored to different Availability Zones removes the dependency on any one zone.
    source: https://docs.aws.amazon.com/outposts/latest/userguide/disaster-recovery-resiliency.html
  - id: rack-services
    text: Outposts racks support EC2, EBS, S3 on Outposts, ECS, EKS nodes, RDS, ElastiCache, EMR and Application Load Balancers. Outposts servers run EC2 and ECS but not EBS, S3, RDS, EKS nodes or ALB.
    source: https://docs.aws.amazon.com/outposts/latest/userguide/what-is-outposts.html
  - id: server-lni
    text: On Outposts servers, a local network interface connects an instance to the on-premises network. It supports ARP and DHCP but not general layer 2 broadcasts.
    source: https://docs.aws.amazon.com/outposts/latest/server-userguide/local-network-interface.html
  - id: share
    text: An Outpost owner can share Outposts with other accounts in the same AWS organization using AWS RAM, and the owner is billed for the Outposts.
    source: https://docs.aws.amazon.com/outposts/latest/userguide/sharing-outposts.html
cards:
  - id: outposts-007
    q: An AWS Outposts rack loses its service link for an hour. What happens to instances already running and serving the local site?
    a: "They keep running and stay reachable through the local gateway.\nLaunch, start and stop requests do not take effect until the link returns."
    facts: [disconnect]
  - id: outposts-008
    q: A plant expects AWS Outposts to launch new instances while its connection to the Region is down. Will this work?
    a: "No.\nA launch takes effect only after the service link is restored. Run the needed capacity beforehand."
    trap: true
    facts: [disconnect]
  - id: outposts-009
    q: Which connectivity can carry the AWS Outposts service link, and what are the minimum requirements?
    a: "Direct Connect or the internet, with redundant links.\nAt least 500 Mbps per compute rack and at most 175 ms round trip."
    facts: [link-needs, service-link]
  - id: outposts-010
    q: Operators must manage an Amazon EKS cluster on AWS Outposts even when the link to the Region fails. What do you deploy and prepare?
    a: "A local cluster, with X.509 client certificates and local DNS.\nIAM authentication is unavailable while disconnected."
    facts: [eks-local]
  - id: outposts-011
    q: How should compute be sized on AWS Outposts so that a failed server does not stop a critical application?
    a: "Order N+M capacity, with M spare for failures.\nCapacity on site is finite and cannot burst into more hardware on demand."
    facts: [capacity]
  - id: outposts-012
    q: A single-rack AWS Outposts deployment must keep replicas on different physical hardware. What do you use?
    a: "A spread placement group at host level.\nRack-level spread needs more than one rack to be useful."
    facts: [spread]
  - id: outposts-013
    q: An on-premises application on AWS Outposts must survive the loss of one Availability Zone in the parent Region. What design helps?
    a: "Two Outposts anchored to different Availability Zones."
    facts: [anchor, multi-outpost]
  - id: outposts-014
    q: A small branch needs EBS volumes and an Application Load Balancer on site. Is an AWS Outposts server enough?
    a: "No. Choose a rack.\nOutposts servers run EC2 and ECS, without EBS or ALB."
    trap: true
    facts: [rack-services]
  - id: outposts-015
    q: Application accounts in the same organization must launch resources on one AWS Outposts rack owned by a central account. How?
    a: "Share the Outpost with AWS RAM.\nThe owner is billed for the Outpost itself."
    facts: [share]
  - id: outposts-016
    q: An EC2 instance on an AWS Outposts server must talk directly to the on-premises LAN. What interface does it use?
    a: "A local network interface.\nIt handles ARP and DHCP, but not general layer 2 broadcasts."
    facts: [server-lni]
diagrams:
  - id: outposts-rack-paths
    title: Two separate paths out of an Outposts rack
    width: 800
    height: 300
    nodes:
      - id: rack
        label: Outposts rack
        icon: outposts-family
        tone: compute
        x: 290
        y: 105
        w: 220
        h: 86
      - id: region
        label: Parent Region anchor AZ
        tone: network
        x: 570
        y: 30
        w: 220
        h: 86
      - id: lgw
        label: Local gateway
        tone: network
        x: 290
        y: 210
        w: 220
        h: 76
      - id: site
        label: On-premises network
        tone: neutral
        x: 20
        y: 210
        w: 220
        h: 76
    edges:
      - from: rack
        to: region
        step: 1
      - from: rack
        to: lgw
        step: 2
      - from: lgw
        to: site
        step: 3
    steps:
      - The service link connects the rack to its anchor Availability Zone over encrypted VPN.
      - Outpost subnets route site traffic to the local gateway.
      - The local gateway exchanges routes with site routers by BGP, so local traffic does not cross the Region.
---
An Outpost has two ways out: one to the Region that manages it and one to your own network. Mental model: the service link is the management umbilical, the local gateway is the front door to your site.

### How it works

1. AWS installs the rack and the service link to the anchor Availability Zone.
2. Outpost subnets route site traffic to the local gateway, which speaks BGP with your routers.
3. If the service link drops, running workloads continue locally, but instance changes wait for reconnection.
4. You keep spare capacity and, for stronger resilience, a second Outpost on another zone.

| Form | Services | Site network |
|---|---|---|
| Rack | Broad subset, including EBS, S3, RDS, ALB | Local gateway |
| Server | EC2 and ECS, no EBS or S3 | Local network interface |

### Exam cues

- If the question says keep processing when the WAN fails, think workloads already running plus local dependencies, not new launches.
- If the question says Kubernetes must work disconnected, think EKS local clusters.
- If the question says avoid dependence on one zone, think two Outposts anchored to different zones.

### Remember

- Service link: VPN over Direct Connect or internet, 500 Mbps per compute rack, 175 ms maximum.
- Anchor zone is chosen at order time.
- Capacity is finite: N+M.
- Share with RAM inside the organization.

> **Trap:** Local instances surviving a disconnect does not mean you can launch, stop or scale them.
