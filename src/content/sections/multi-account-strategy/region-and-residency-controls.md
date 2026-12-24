---
title: Keeping data in allowed Regions
level: associate
order: 60
facts:
  - id: residency-ct-landing
    text: The Control Tower Region deny control for the landing zone applies to all enrolled OUs, cannot be configured per OU and cannot deny the home Region.
    source: https://docs.aws.amazon.com/controltower/latest/userguide/region-deny.html
  - id: residency-ct-ou
    text: The OU Region deny control applies to a chosen OU and takes allowed Regions, exempted actions and exempted principal ARNs as parameters.
    source: https://docs.aws.amazon.com/controltower/latest/controlreference/ou-region-deny.html
  - id: residency-ct-controls
    text: Control Tower offers elective data residency controls with preventive and detective behavior that help inhibit and detect creating, sharing or copying data outside selected Regions.
    source: https://docs.aws.amazon.com/controltower/latest/controlreference/data-residency-controls.html
  - id: residency-ct-network
    text: The data residency control that disallows cross-Region networking for EC2, CloudFront and Global Accelerator prevents VPC peering and transit gateway peering.
    source: https://docs.aws.amazon.com/controltower/latest/controlreference/data-residency-preventive-controls.html
  - id: residency-requested
    text: The aws:RequestedRegion condition key compares the Region that was called in the request.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-requestedregion
  - id: residency-ami-copy
    text: An AMI copy must be initiated in the destination Region.
    source: https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CopyImage.html
  - id: residency-s3-repl
    text: Creating an S3 replication configuration, which names the destination buckets, requires the s3:PutReplicationConfiguration permission.
    source: https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutBucketReplication.html
  - id: residency-kms
    text: S3 cross-Region replication decrypts and re-encrypts data keys under KMS keys in the two Regions, even with multi-Region keys.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html
  - id: residency-optin
    text: A Region introduced after 20 March 2019 is an opt-in Region, off until you enable it.
    source: https://docs.aws.amazon.com/accounts/latest/reference/manage-acct-regions.html
  - id: residency-public
    text: Block public access for EBS snapshots is an account setting applied per Region, and it does not stop private sharing.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/block-public-access-snapshots.html
  - id: residency-bedrock
    text: "With Bedrock geographic cross-Region inference, SCPs that block Regions must either allow every destination Region of the inference profile or add an exception for the profile."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/geographic-cross-region-inference.html
  - id: residency-macie
    text: Macie discovers sensitive data in S3 and reports findings.
    source: https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html
  - id: residency-rds-copy
    text: "For a cross-Region copy of an RDS snapshot, CopyDBSnapshot is called in the destination Region."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_CopyDBSnapshot.html
  - id: residency-impact
    text: "aws:RequestedRegion controls which service endpoint is called, not the effect of the operation, and some services have cross-Region effects."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html
  - id: residency-redshift
    text: "Redshift EnableSnapshotCopy turns on automatic copies of cluster snapshots to a destination Region that the request names."
    source: https://docs.aws.amazon.com/redshift/latest/APIReference/API_EnableSnapshotCopy.html
cards:
  - id: multi-account-strategy-043
    q: In AWS Control Tower, one OU needs a different set of allowed Regions from the rest of the landing zone. Which Region deny control fits?
    a: "The **OU Region deny** control, which takes allowed Regions per OU.\nThe landing zone control cannot be configured per OU."
    facts: [residency-ct-ou, residency-ct-landing]
  - id: multi-account-strategy-044
    q: A Region deny policy is in place in an AWS account. Can an administrator in an allowed Region still set up S3 replication to a bucket in a denied Region?
    a: "Possibly: the configuration call goes to an allowed Region.\nDeny or restrict `s3:PutReplicationConfiguration` separately."
    trap: true
    facts: [residency-requested, residency-s3-repl]
  - id: multi-account-strategy-045
    q: An AWS Region deny SCP using aws:RequestedRegion covers a Region. Can a member-account user copy an AMI into that Region?
    a: "No. The copy must be started in the destination Region, so the request is for the denied Region."
    facts: [residency-requested, residency-ami-copy]
  - id: multi-account-strategy-046
    q: A team relies on single-Region AWS KMS keys to guarantee that S3 objects are never replicated to another Region. Is that enough?
    a: "No. Replication decrypts and re-encrypts with a key in each Region.\nControl the replication configuration itself."
    trap: true
    facts: [residency-kms, residency-s3-repl]
  - id: multi-account-strategy-047
    q: A new AWS account must not run workloads in a Region launched after March 2019. What is its default state?
    a: "The Region is **disabled**: it is an opt-in Region that must be enabled first."
    facts: [residency-optin]
  - id: multi-account-strategy-048
    q: An AWS account enables block public access for EBS snapshots in one Region. Are snapshots protected everywhere and from all sharing?
    a: "No. The setting applies per Region, and private sharing with other accounts is still possible."
    trap: true
    facts: [residency-public]
  - id: multi-account-strategy-049
    q: A Region deny SCP allows only one European Region, and Amazon Bedrock calls using an EU geographic inference profile fail. Why?
    a: "The profile can route to other EU Regions.\nAllow every destination Region in the SCP, or add an inference profile exception."
    facts: [residency-bedrock]
  - id: multi-account-strategy-050
    q: An AWS Control Tower team enables the data residency control against cross-Region networking. A VPC peering connection within one Region now fails. Is that expected?
    a: "Yes. The control prevents VPC peering and transit gateway peering."
    trap: true
    facts: [residency-ct-network]
  - id: multi-account-strategy-051
    q: "An AWS Control Tower team wants to prevent and also detect data being created, shared or copied outside its chosen Regions. Which controls does it turn on?"
    a: "The elective **data residency controls**.\nThey come with preventive and detective behavior."
    facts: [residency-ct-controls]
  - id: multi-account-strategy-069
    q: "Amazon RDS snapshots may be copied only to approved Regions, while all other actions stay allowed everywhere. Which IAM policy statement does this?"
    a: "Deny `rds:CopyDBSnapshot` when `aws:RequestedRegion` is not in the approved list. The copy is called in the destination Region, so the condition sees it."
    facts: [residency-rds-copy, residency-requested]
  - id: multi-account-strategy-070
    q: "An IAM policy blocks requests to other Regions, but Amazon Redshift snapshots still appear in one of them. Which action was missed?"
    a: "`redshift:EnableSnapshotCopy`. It is called in the allowed source Region and names the destination, so the Region condition does not stop it. Deny the action itself."
    trap: true
    facts: [residency-redshift, residency-impact]
---

Residency rules say data must stay in certain Regions. On AWS that needs two layers: stop requests to other Regions, and stop features in allowed Regions from sending copies elsewhere.

### How it works

1. Keep opt-in Regions you do not use disabled.
2. Deny requests to other Regions, with your own service control policy (SCP) or a Control Tower Region deny control. Global services need exceptions.
3. Deny the settings that copy data out from an allowed Region, such as S3 replication, and review each service you use for similar features.
4. Turn on the Control Tower data residency controls you need, preventive and detective.
5. Find sensitive data with Macie and check for drift.

| Control | Stops | Misses |
| --- | --- | --- |
| Region deny | Calls made to other Regions | Copies configured from an allowed Region |
| Deny on replication setup | New S3 replication rules | Other copy paths, existing rules |
| Deny on RDS snapshot copy with a Region condition | Copies to Regions outside the list | Copies set up in the source Region, such as Redshift snapshot copy |
| Data residency controls | Selected networking, access and sharing paths | Anything outside their list |
| KMS key design | Who can use a key | Services that re-encrypt while copying |

### Exam cues

- If the question says one OU needs its own allowed Regions in Control Tower, think OU Region deny, because the landing zone control is all or nothing.
- If the question says data is copied out despite a Region deny, think a source-side feature such as replication, because the call is made in an allowed Region.
- If the question says a Bedrock profile fails under a Region deny, think destination Regions, because inference can be routed to any of them.
- If the question says Region not available in a new account, think opt-in Region.
- If the question says keep database snapshots in approved Regions, think a deny on the copy action with aws:RequestedRegion, because an RDS copy is requested in the destination Region.
- If the question says Redshift backups must not leave the Region, think a deny on snapshot copy itself, because that setting is made in the source Region.

### Remember

- The home Region cannot be denied in Control Tower.
- Opt-in Regions (newer than 20 March 2019) start disabled.
- Snapshot block public access is set per account and Region.

> **Trap:** A Region deny limits where requests go. It is not a guarantee about where data ends up.
