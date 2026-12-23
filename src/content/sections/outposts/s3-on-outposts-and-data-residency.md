---
title: S3 on Outposts and data that must stay on site
level: professional
order: 30
facts:
  - id: class
    text: Amazon S3 on Outposts stores objects in the OUTPOSTS storage class on the Outpost, not in a Region. Using another S3 storage class is not possible.
    source: https://docs.aws.amazon.com/AmazonS3/latest/s3-outposts/S3onOutposts.html
  - id: encryption
    text: S3 on Outposts encrypts with SSE-S3 by default, accepts SSE-C, and does not support SSE-KMS.
    source: https://docs.aws.amazon.com/AmazonS3/latest/s3-outposts/s3-outposts-data-encryption.html
  - id: access
    text: Objects are reached only through VPC access points, and the VPC needs an S3 on Outposts endpoint.
    source: https://docs.aws.amazon.com/AmazonS3/latest/s3-outposts/S3OutpostsWorkingBuckets.html
  - id: endpoint-type
    text: An endpoint uses the Private access type by default, for VPC routing that on-premises clients can reach by direct VPC routing. CustomerOwnedIp uses a customer-owned IP pool.
    source: https://docs.aws.amazon.com/AmazonS3/latest/s3-outposts/S3OutpostsNetworking.html
  - id: replication
    text: S3 Replication on Outposts copies objects between buckets on the same or different Outposts. Both buckets need versioning, and traffic crosses your network through the local gateway.
    source: https://docs.aws.amazon.com/AmazonS3/latest/s3-outposts/S3OutpostsReplication.html
  - id: lifecycle
    text: S3 Lifecycle rules on Outposts buckets can expire objects to free capacity.
    source: https://docs.aws.amazon.com/AmazonS3/latest/s3-outposts/S3OutpostsLifecycleManaging.html
  - id: datasync
    text: AWS DataSync can automate transfers between an Outpost and AWS Regions.
    source: https://docs.aws.amazon.com/AmazonS3/latest/s3-outposts/S3onOutposts.html
  - id: metadata
    text: The AWS Region may keep some S3 on Outposts reporting data, for example bucket names and metrics.
    source: https://aws.amazon.com/outposts/rack/faqs/
  - id: local-snapshots
    text: EBS snapshots of Outpost volumes go to the Region by default. With S3 on Outposts they can be local snapshots, and IAM policies can block principals from storing them in a Region.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/snapshots-outposts.html
  - id: dlz
    text: AWS Dedicated Local Zones are infrastructure built for one customer's exclusive use, in a location the customer chooses, for residency and sovereignty needs.
    source: https://aws.amazon.com/dedicatedlocalzones/
  - id: sovereign
    text: The AWS European Sovereign Cloud is designed as a separate cloud operated in the EU by qualified EU residents.
    source: https://docs.aws.amazon.com/whitepapers/latest/overview-aws-european-sovereign-cloud/design-goals.html
cards:
  - id: outposts-017
    q: A team tries to upload an object to Amazon S3 on Outposts with the S3 Standard storage class. What happens?
    a: "It does not work.\nOutpost buckets use only the `OUTPOSTS` storage class."
    facts: [class]
  - id: outposts-018
    q: Security requires AWS KMS keys for every object. Can Amazon S3 on Outposts meet this with SSE-KMS?
    a: "No.\nIt supports SSE-S3, the default, and SSE-C."
    trap: true
    facts: [encryption]
  - id: outposts-019
    q: An application in a VPC cannot use an ordinary bucket URL to reach Amazon S3 on Outposts. What does it need?
    a: "A VPC access point for the bucket and an S3 on Outposts endpoint in that VPC."
    facts: [access]
  - id: outposts-020
    q: On-premises clients must reach Amazon S3 on Outposts using addresses from the site's customer-owned IP pool. Which endpoint access type fits?
    a: "`CustomerOwnedIp`.\n`Private` is the default and relies on VPC routing."
    facts: [endpoint-type]
  - id: outposts-021
    q: Objects in Amazon S3 on Outposts need a second copy without leaving company sites. What do you configure?
    a: "S3 Replication on Outposts to a bucket on another Outpost, with versioning on both."
    facts: [replication]
  - id: outposts-022
    q: Data on volumes of an AWS Outposts rack must never be backed up into an AWS Region. What do you set up?
    a: "Local EBS snapshots on S3 on Outposts, plus IAM policies that block snapshots to a Region.\nThe default destination is the Region."
    trap: true
    facts: [local-snapshots]
  - id: outposts-023
    q: A regulator asks whether using Amazon S3 on Outposts means nothing at all is sent to the AWS Region. What is the answer?
    a: "No.\nObjects stay on the Outpost, but some data such as bucket names and metrics may be stored in the Region."
    trap: true
    facts: [class, metadata]
  - id: outposts-024
    q: Results in Amazon S3 on Outposts are allowed to go to the AWS Region on a schedule. Which service automates the copy?
    a: "AWS DataSync."
    facts: [datasync]
  - id: outposts-026
    q: A workload needs a full AWS cloud operated inside the EU by EU residents, not hardware such as AWS Outposts in its own building. What fits?
    a: "The AWS European Sovereign Cloud.\nIt separates operation, which on-site hardware alone does not."
    facts: [sovereign]
---
Data residency rules can require that content stays in a country or on a site. S3 on Outposts keeps objects on your Outpost. Mental model: the control is over where content lives, while some management data still goes to the Region.

### How it works

1. Create a bucket on the Outpost. Objects get the `OUTPOSTS` storage class.
2. Add a VPC access point and an S3 on Outposts endpoint.
3. Replicate to another Outpost, expire with lifecycle rules, or copy to the Region with DataSync when allowed.
4. Keep EBS snapshots local and block Region copies with IAM policies.

| Requirement | Fit |
|---|---|
| Data stays in your building | Outposts |
| Data stays on AWS infrastructure dedicated to you, where you choose | Dedicated Local Zones |
| AWS cloud operated in the EU by EU residents | European Sovereign Cloud |

Choose by what the law demands (a country or a site), the latency needed and who may touch the hardware.

### Exam cues

- If the question says objects must stay on premises with S3 APIs, think S3 on Outposts.
- If the question says backups must not reach the Region, think local snapshots with IAM policies.
- If the question says operated by EU residents, think European Sovereign Cloud.

### Remember

- Only the `OUTPOSTS` storage class. SSE-S3 default, no SSE-KMS.
- Access: VPC access point plus endpoint.
- Replication needs versioning on both buckets.
- Snapshots go to the Region unless you make them local.

> **Trap:** Residency of objects does not mean no data reaches the Region. Bucket names and metrics may.
