---
title: Regions, Availability Zones, and edge locations
level: foundational
order: 10
facts:
  - id: region
    text: A Region is a geographical location where AWS clusters data centers; each Region is made of multiple independent, physically separate Availability Zones.
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/regions.html#regions
  - id: three-azs
    text: Each public AWS Region has at least three Availability Zones.
    source: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-availability-zones.html#aws-availability-zones
  - id: region-isolation
    text: Regions are isolated and independent from each other, which limits a service failure to a single Region.
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/regions.html#regions
  - id: data-stays
    text: Resources and data created in one Region don't exist in any other Region unless you replicate or copy them.
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/regions.html#regions
  - id: choose-region
    text: Choose a Region that has the services and features you need, that is close to most of your users for lower latency, and that meets your legal requirements.
    source: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html#aws-regions
  - id: az
    text: An Availability Zone is one or more discrete data centers with independent and redundant power, networking and connectivity in a Region.
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html#availability-zones
  - id: az-distance
    text: Availability Zones in a Region are up to about 100 km (60 miles) apart to prevent correlated failures, but close enough for synchronous replication with single-digit millisecond latency.
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html#availability-zones
  - id: az-no-shared
    text: Common points of failure such as generators and cooling equipment aren't shared across Availability Zones, which are supplied by different power substations.
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html#availability-zones
  - id: multi-az
    text: An application that uses multiple Availability Zones is better protected from issues that affect one Availability Zone and, if architected correctly, stays up when one fails.
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html#availability-zones
  - id: az-code
    text: An Availability Zone code is the Region code followed by a letter, such as us-east-2a.
    source: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-availability-zones.html#aws-availability-zones
  - id: edge
    text: DNS routes a CloudFront request to the edge location (point of presence) that can best serve it, typically the nearest in latency, which returns cached content or fetches it from the origin.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowCloudFrontWorks.html#HowCloudFrontWorksContentDelivery
  - id: regional-edge-cache
    text: CloudFront regional edge caches keep content closer to viewers even when it isn't popular enough to stay at an edge location.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowCloudFrontWorks.html#CloudFrontRegionaledgecaches
  - id: global-services
    text: A few AWS services are global within a partition, such as IAM, AWS Organizations, Amazon CloudFront, AWS Global Accelerator and Amazon Route 53; most services, such as EC2, RDS and Lambda, are Regional.
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/global-services.html
  - id: s3-namespace
    text: By default, S3 general purpose bucket names must be unique across all AWS accounts in a partition, but each bucket is created in one Region.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingBucket.html
  - id: regional-endpoints
    text: Most AWS services, such as Amazon EC2, Amazon RDS, AWS Lambda and Amazon Rekognition, have Regional endpoints, so their resources live in the Region you choose.
    source: https://docs.aws.amazon.com/general/latest/gr/rande.html
  - id: az-ids
    text: "AWS maps physical Availability Zones to AZ names randomly per account, so us-east-1a can differ between accounts; the AZ ID (such as use1-az1) identifies the same physical zone in every account."
    source: https://docs.aws.amazon.com/ram/latest/userguide/working-with-az-ids.html#working-with-az-ids
  - id: zonal-services
    text: "Zonal services, such as Amazon EC2 and Amazon EBS, create resources in an Availability Zone you choose, and each zone fails independently."
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/zonal-services.html#zonal-services
  - id: ebs-one-zone
    text: "An EBS volume stores its data in one Availability Zone by default; a multi-AZ volume is replicated synchronously across two."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes.html
  - id: regional-services
    text: "Regional services, such as Amazon S3, are built across several Availability Zones of one Region and spread data and requests over them."
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/regional-services.html#regional-services
  - id: govcloud
    text: "AWS GovCloud (US) consists of isolated Regions designed for workloads with specific US regulatory and compliance requirements."
    source: https://docs.aws.amazon.com/govcloud-us/latest/UserGuide/whatis.html
  - id: sts-endpoints
    text: "AWS STS provides a global endpoint and Regional endpoints."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_enable-regions.html
  - id: az-spare-capacity
    text: "A workload can pre-provision enough capacity in surviving Availability Zones to carry its load after one zone fails."
    source: https://docs.aws.amazon.com/whitepapers/latest/advanced-multi-az-resilience-patterns/data-plane-controlled-evacuation.html
cards:
  - id: global-infrastructure-001
    q: How do AWS Regions and Availability Zones relate to each other?
    a: A Region is a geographic area that contains multiple isolated Availability Zones. Each public Region has at least three.
    facts: [region, three-azs]
  - id: global-infrastructure-002
    q: For an AWS workload designed to withstand a local infrastructure failure, why can spreading resources across Availability Zones reduce shared-failure risk?
    a: Each Availability Zone consists of one or more data centers with independent, redundant power, networking and connectivity within a Region.
    facts: [az]
  - id: global-infrastructure-003
    q: A company runs its web servers in one Availability Zone and wants the application to survive the loss of that zone. What should it do?
    a: Run the servers in at least two Availability Zones of the Region. AZs share no single points of failure, so one can fail while the others keep serving.
    facts: [multi-az, az-no-shared]
  - id: global-infrastructure-004
    q: Why can a database replicate synchronously between Availability Zones in the same AWS Region?
    a: AZs are close enough (up to about 100 km apart) for single-digit millisecond latency, while far enough apart to avoid correlated failures.
    facts: [az-distance]
  - id: global-infrastructure-005
    q: A company stores data in an Amazon S3 bucket in one AWS Region. Does AWS copy that data to other Regions automatically?
    a: No. Data stays in its Region unless you replicate or copy it.
    trap: true
    facts: [data-stays]
  - id: global-infrastructure-006
    q: Which three factors should a company weigh when choosing an AWS Region?
    a: "- The services and features it needs are available there\n- Closeness to most users, for lower latency\n- Legal and data residency requirements"
    facts: [choose-region]
  - id: global-infrastructure-007
    q: What role do edge locations play in the AWS global infrastructure?
    a: They serve Amazon CloudFront content from the location nearest the user, returning cached content or fetching it from the origin.
    facts: [edge, regional-edge-cache]
  - id: global-infrastructure-009
    q: Does an outage in one AWS Region normally affect workloads running in other Regions?
    a: No. Regions are isolated and independent, which limits a service failure to one Region.
    facts: [region-isolation]
  - id: global-infrastructure-010
    q: Are Availability Zones the same thing as edge locations?
    a: No. AZs are data centers inside a Region where you run resources. Edge locations are separate sites that cache and deliver content, such as CloudFront content, close to users.
    trap: true
    facts: [az, edge]
  - id: global-infrastructure-016
    q: "Which of these AWS services are global rather than Regional: IAM, Amazon CloudFront, Amazon EC2, Amazon RDS, Amazon Route 53?"
    a: IAM, CloudFront and Route 53. EC2 and RDS are Regional.
    facts: [global-services]
  - id: global-infrastructure-017
    q: Is Amazon S3 a global service because bucket names are unique worldwide?
    a: No. Bucket names share a global namespace by default, but each bucket and its data live in one Region.
    trap: true
    facts: [s3-namespace]
  - id: global-infrastructure-019
    q: "How are AWS Regions and Availability Zones related?"
    a: "Each AWS Region is a geographical location made up of multiple independent, physically separate Availability Zones."
    facts: [region]
  - id: global-infrastructure-020
    q: "Why can using multiple Availability Zones improve an application’s availability?"
    a: "An application designed across multiple Availability Zones is better protected from a failure affecting one zone."
    facts: [multi-az]
  - id: global-infrastructure-021
    q: "Sort these by scope: IAM, CloudFront, Route 53, S3, EFS, AWS Batch, EC2, EBS."
    a: "Global: IAM, CloudFront, Route 53. Regional: S3, EFS, AWS Batch. Zonal: EC2 instances and EBS volumes, which live in one Availability Zone by default."
    facts: [global-services, regional-services, zonal-services, ebs-one-zone]
  - id: global-infrastructure-023
    q: "Why do Availability Zones in the same AWS Region not share single points of failure?"
    a: "Availability Zones are supplied by different power substations and do not share common points of failure such as generators and cooling equipment."
    facts: [az-no-shared]
  - id: global-infrastructure-024
    q: "How do Regional AWS services such as Amazon S3 achieve high availability inside a Region?"
    a: "They are built across several Availability Zones in one Region and spread data and requests over them."
    facts: [regional-services]
  - id: global-infrastructure-026
    q: "How can a Multi-AZ workload avoid waiting for new capacity after an Availability Zone fails?"
    a: "Pre-provision enough capacity in the surviving Availability Zones to carry the workload."
    facts: [az-spare-capacity]
diagrams:
  - id: region-azs-edge
    title: A Region, its Availability Zones, and edge locations
    width: 800
    height: 300
    groups:
      - { label: AWS Region, x: 20, y: 30, w: 565, h: 240, tone: network }
    nodes:
      - { id: az-a, label: Availability Zone A, sub: data centers, x: 40, y: 110, w: 170, h: 60, tone: network }
      - { id: az-b, label: Availability Zone B, sub: data centers, x: 220, y: 110, w: 170, h: 60, tone: network }
      - { id: az-c, label: Availability Zone C, sub: data centers, x: 400, y: 110, w: 170, h: 60, tone: network }
      - { id: edge, label: Edge location, sub: CloudFront cache, x: 620, y: 60, w: 160, h: 60, tone: user }
      - { id: users, label: Users, x: 620, y: 190, w: 160, h: 56, tone: user }
    edges:
      - { from: users, to: edge, step: 1 }
      - { from: edge, to: az-c, step: 2, dashed: true }
    steps:
      - Users reach the nearest edge location, which answers from its cache when it can.
      - On a cache miss, the edge location fetches the content from the origin in the Region.
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [global-infrastructure-023, global-infrastructure-024]
  - date: 2026-12-23
    note: An EBS volume is in one Availability Zone by default, because multi-AZ volumes now exist.
    cards: [global-infrastructure-021]
---
The AWS global infrastructure has three building blocks. A Region is a geographic area. Inside it, Availability Zones (AZs) are isolated groups of data centers. Edge locations, outside the Regions, deliver content close to users. Regions · Availability Zones

### How it works

1. You pick a Region for each resource. Regions are isolated from each other, and data stays in its Region unless you copy it.
2. Inside the Region, you spread resources over two or more AZs. Each AZ has its own power, networking and connectivity, and AZs share no generators or cooling.
3. AZs are close enough for synchronous replication, so a database or load-balanced fleet can span them.
4. Edge locations cache content for Amazon CloudFront near users; on a miss they fetch it from the origin in the Region.

| Building block | What it is | Used for |
|---|---|---|
| Region | Geographic area with at least three AZs | Where resources and data live; latency, data residency |
| Availability Zone | One or more data centers with independent power and networking | High availability inside a Region |
| Edge location | Cache site near users | Fast content delivery with CloudFront |

### Exam cues

- If the question says a workload must survive a zone failure without provisioning capacity, think spare capacity across Availability Zones, because the remaining zones must carry the load.
- If the question says call AWS STS in a particular Region, think its Regional endpoint, because STS provides both Regional and global endpoints.
- If the question says a workload has US government regulatory requirements, think AWS GovCloud (US), because its isolated Regions are designed for such needs.
- If the question says survive a data center failure, think multiple Availability Zones.
- If the question says users far away see slow static content, think edge locations with CloudFront.
- If the question says data must stay in a country, think choose a Region there; data stays in its Region unless copied.

### Remember

- Every public Region has at least three AZs.
- AZs are up to about 100 km (60 miles) apart, with single-digit millisecond latency between them.
- AZ codes are the Region code plus a letter, such as us-east-2a.
- Global: IAM, Organizations, CloudFront, Route 53, Global Accelerator. Most others are Regional.

> **Trap:** One AZ is not highly available. A single AZ can fail as a unit, so high availability needs at least two AZs.
