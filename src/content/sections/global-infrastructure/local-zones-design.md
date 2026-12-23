---
title: Designing with Local Zones
level: professional
order: 40
facts:
  - id: opt-in
    text: To use a Local Zone you opt in to it through its zone group, create a VPC subnet in it and launch resources there.
    source: https://docs.aws.amazon.com/local-zones/latest/ug/getting-started.html
  - id: routing
    text: Local Zone subnets use route tables, security groups and network ACLs like Availability Zone subnets. Outbound internet traffic leaves from the Local Zone, and Direct Connect traffic to it does not pass through the parent Region.
    source: https://docs.aws.amazon.com/local-zones/latest/ug/how-local-zones-work.html
  - id: limits
    text: Local Zone subnets cannot hold VPC endpoints or take a transit gateway VPC attachment, Site-to-Site VPN is not available there, and on-premises traffic sent through Transit Gateway hairpins through the Region.
    source: https://docs.aws.amazon.com/local-zones/latest/ug/how-local-zones-work.html
  - id: border-group
    text: Each Local Zone belongs to a network border group, a set from which AWS advertises public IP addresses.
    source: https://docs.aws.amazon.com/local-zones/latest/ug/available-local-zones.html
  - id: services
    text: Local Zones offer services such as EC2, EBS, VPC, Application Load Balancer, ECS and EKS. Amazon RDS, FSx and NAT gateway are listed only for some zones, so check the zone.
    source: https://aws.amazon.com/about-aws/global-infrastructure/localzones/features/
  - id: control-plane
    text: Each Local Zone is associated with an Availability Zone in its parent Region, which handles certain control plane operations such as API calls.
    source: https://aws.amazon.com/about-aws/global-infrastructure/localzones/faqs/
  - id: price
    text: Resources in Local Zones are priced differently from the parent Region, and EC2 there can be bought On-Demand, with Savings Plans or as Spot Instances.
    source: https://aws.amazon.com/about-aws/global-infrastructure/localzones/faqs/
  - id: uses
    text: AWS lists low-latency applications, hybrid migrations that keep low latency, and state or local data residency as reasons to use Local Zones.
    source: https://docs.aws.amazon.com/local-zones/latest/ug/what-is-aws-local-zones.html
  - id: failover-region
    text: With Route 53 failover records and health checks, traffic can go to a Local Zone and move to the parent Region if the zone is unavailable.
    source: https://aws.amazon.com/blogs/compute/building-highly-resilient-applications-with-on-premises-interdependencies-using-aws-local-zones/
  - id: parent-az
    text: A Local Zone extends a single Availability Zone of its Region. For failover between sites, anchor each to a different parent Availability Zone or Region.
    source: https://aws.amazon.com/blogs/compute/planning-for-disaster-recovery-using-aws-local-zones-and-aws-outposts-racks/
  - id: compare
    text: Outposts serves workloads that must stay on your premises, Local Zones give single-digit millisecond latency without your own data center, and Wavelength places compute inside 5G provider networks.
    source: https://aws.amazon.com/about-aws/global-infrastructure/localzones/faqs/
  - id: cloudfront
    text: Amazon CloudFront is a web service that speeds up delivery of static and dynamic web content through a worldwide network of edge locations.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html
  - id: local-snapshots
    text: "EBS snapshots of volumes in a Local Zone go to Amazon S3 in the parent Region by default. Where the Local Zone supports Amazon S3, they can be stored in the Local Zone instead."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshots-localzones.html
  - id: local-snapshots-control
    text: "IAM policies can stop principals from storing snapshots of Local Zone volumes in a Region, and a local snapshot can create volumes only in the same Local Zone."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshots-localzones.html
cards:
  - id: global-infrastructure-028
    q: A team cannot select an AWS Local Zone when creating a subnet in its VPC. What has to happen first?
    a: "Opt in to the Local Zone's zone group.\nThen create a subnet in that zone from the same VPC."
    facts: [opt-in]
  - id: global-infrastructure-029
    q: Instances in an AWS Local Zone subnet need private access to a service through a VPC endpoint in that same subnet. Is this possible?
    a: "No.\nVPC endpoints cannot be created in Local Zone subnets."
    trap: true
    facts: [limits]
  - id: global-infrastructure-030
    q: On-premises users must reach an AWS Local Zone with the shortest path. Should they go through a transit gateway or Direct Connect to the zone?
    a: "Direct Connect to the zone.\nTraffic through Transit Gateway hairpins via the parent Region."
    trap: true
    facts: [routing, limits]
  - id: global-infrastructure-031
    q: A design puts Amazon RDS in an AWS Local Zone. What should the architect check before committing?
    a: "That the specific Local Zone offers RDS.\nService support differs from zone to zone."
    facts: [services]
  - id: global-infrastructure-032
    q: Which pool do public IP addresses for resources in an AWS Local Zone come from?
    a: "The pool of the zone's network border group.\nAllocate addresses for that group, not the Region's."
    facts: [border-group]
  - id: global-infrastructure-033
    q: An application runs in one AWS Local Zone and must survive its loss. How can Amazon Route 53 help?
    a: "Failover records with health checks that send users to a copy in the parent Region.\nThe standby needs its own data."
    facts: [failover-region]
  - id: global-infrastructure-034
    q: Two AWS Local Zones back each other up. What should be checked about their parent locations?
    a: "That they are anchored to different parent Availability Zones or Regions.\nOtherwise one parent failure can affect both."
    facts: [parent-az]
  - id: global-infrastructure-035
    q: A company wants low latency for a city but does not want to run its own data center. Is AWS Outposts or an AWS Local Zone the better fit?
    a: "A Local Zone.\nOutposts is for workloads that must stay on your premises."
    facts: [compare]
  - id: global-infrastructure-036
    q: A workload needs its own servers and database close to users in one city. Is Amazon CloudFront or an AWS Local Zone the fit?
    a: "A Local Zone.\nCloudFront speeds up content delivery from edge locations. A Local Zone runs resources in VPC subnets."
    facts: [cloudfront, opt-in, uses]
  - id: global-infrastructure-037
    q: "Data on EBS volumes in an AWS Local Zone must not leave that city, and this includes backups. Are default EBS snapshots acceptable?"
    a: "No. By default they go to the parent Region.\nStore local snapshots, if the zone supports Amazon S3, and enforce it with an IAM policy."
    trap: true
    facts: [local-snapshots, local-snapshots-control]
---
A Local Zone puts selected AWS resources near a city while the Region remains home for the rest. Mental model: one more subnet location for your VPC, with fewer services than an Availability Zone.

### How it works

1. Opt in to the zone group.
2. Create a subnet in the Local Zone inside the existing VPC.
3. Launch resources there, using the zone's own internet egress or Direct Connect.
4. Keep shared state in the Region and plan failover with Route 53.

| Need | Fit |
|---|---|
| Latency near a city without your own site | Local Zone |
| Workload must stay in your building | Outposts |
| 5G devices on a carrier network | Wavelength |
| Faster content delivery | CloudFront |

### Exam cues

- If the question says single-digit millisecond latency for one city, think Local Zone.
- If the question says residency inside a state or country, check for a Local Zone there before building on premises.
- If the question says backups must stay in the Local Zone, think local EBS snapshots with an IAM policy, because the default destination is the parent Region.
- If the question says VPN or VPC endpoint inside the zone, rule that out.

### Remember

- Opt in, then add a subnet.
- No VPC endpoints, no transit gateway attachment subnet, no Site-to-Site VPN in the zone.
- EBS snapshots go to the parent Region unless you choose local snapshots.
- Services vary by zone.
- Prices differ from the Region. On-Demand, Savings Plans or Spot.
- One parent Availability Zone per Local Zone.

> **Trap:** A Local Zone is not a second Region or a spare Availability Zone. It depends on its parent for control plane operations.
