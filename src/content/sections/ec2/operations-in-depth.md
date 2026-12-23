---
title: AMI controls, recovery and placement exceptions
level: professional
order: 90
facts:
  - id: launch-snapshots
    text: To launch from a shared AMI, the backing EBS snapshots need not be shared separately.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/sharingamis-explicit.html#considerations-for-sharing-AMI-with-accounts
  - id: copy-snapshots
    text: Copying a shared EBS-backed AMI requires read permission for its backing snapshots.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/how-ami-copy-works.html#copy-ami-across-accounts
  - id: copy-permissions
    text: AMI copying does not copy the source AMI launch permissions to the target AMI.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/CopyingAMIs.html#copy-ami-considerations
  - id: copy-distinct
    text: An AMI copy has a new AMI ID and remains independent of changes to the source AMI.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/how-ami-copy-works.html#how-ami-copy-works
  - id: imagebuilder-distribution
    text: Image Builder cross-account distribution delivers an AMI into destination accounts that can launch or modify it.
    source: https://docs.aws.amazon.com/imagebuilder/latest/userguide/cross-account-dist.html#cross-account-dist
  - id: imagebuilder-keys
    text: Encrypted Image Builder cross-account distribution requires access to source and destination KMS keys.
    source: https://docs.aws.amazon.com/imagebuilder/latest/userguide/cross-account-dist.html#cross-account-dist-prereqs
  - id: imagebuilder-reencrypt
    text: Image Builder re-encrypts distributed encrypted images using the designated destination Region key.
    source: https://docs.aws.amazon.com/imagebuilder/latest/userguide/cross-account-dist.html#cross-account-dist-prereqs
  - id: efa-excluded
    text: Neither simplified automatic recovery nor CloudWatch action based recovery supports instances using an Elastic Fabric Adapter.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/cloudwatch-recovery.html#requirements-for-cloudwatch-action-based-recovery
  - id: missing-data
    text: AWS recommends treating missing data as missing and triggering EC2 action alarms only in ALARM state.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/UsingAlarmActions.html#UsingAlarmActions
  - id: dedicated-instance-limits
    text: Spread placement groups do not support Dedicated Instances, and a partition placement group with Dedicated Instances can have at most two partitions.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-strategies.html#placement-groups-spread
cards:
  - id: ec2-006
    q: A team can launch from a shared EBS-backed EC2 AMI but cannot copy it. Which additional resource permission should it check?
    a: Read permission on the backing EBS snapshots. Launch permission alone does not grant that access for copying.
    facts: [launch-snapshots, copy-snapshots]
    trap: true
  - id: ec2-010
    q: A team copies an EC2 AMI that was shared with several accounts. Does the new AMI retain those launch permissions?
    a: No. Reapply launch permissions to the copy. It has its own AMI ID and is independent of the source image.
    facts: [copy-permissions, copy-distinct]
    trap: true
  - id: ec2-012
    q: A team needs encrypted EC2 images delivered into other accounts through Image Builder. What key access is required?
    a: Access to source and destination KMS keys. Image Builder re-encrypts the distributed image with the designated destination Region key; destination accounts can launch or modify their images.
    facts: [imagebuilder-distribution, imagebuilder-keys, imagebuilder-reencrypt]
  - id: ec2-019
    q: An EC2 workload uses an Elastic Fabric Adapter. Can either simplified automatic recovery or CloudWatch action based recovery restore the instance after a host failure?
    a: No. Both mechanisms exclude instances using EFA.
    facts: [efa-excluded]
    trap: true
  - id: ec2-024
    q: How should missing data be handled for a CloudWatch alarm configured to recover an EC2 instance?
    a: Treat missing data as missing and trigger the action only in ALARM state. AWS recommends this configuration for EC2 action alarms.
    facts: [missing-data]
  - id: ec2-261
    q: EC2 instances must be Dedicated Instances and must also sit in a rack-level spread placement group. Is that combination possible?
    a: "No. Spread placement groups do not support Dedicated Instances.\nA partition group does, but with at most two partitions."
    trap: true
    facts: [dedicated-instance-limits]
revised:
  - date: 2026-12-14
    note: "AMI launch approval and AWS Config allowlist cards moved to AMI scope and sharing."
    cards: []
---
EC2 operations can require control over how Amazon Machine Images (AMIs) are distributed and used, as well as attention to recovery and placement limits. Sharing, copying and distribution have different permission requirements, while recovery depends on the instance configuration and alarm settings.

### How it works

1. To launch from a shared AMI, the backing EBS snapshots need not be shared separately. Copying a shared EBS-backed AMI requires read permission for those snapshots.
2. A copy has a new AMI ID and is independent of its source. Its launch permissions are not copied, so grant them on the new AMI.
3. Image Builder cross-account distribution delivers images that destination accounts can launch or modify. For encrypted images, provide access to the source and destination KMS keys; Image Builder re-encrypts with the designated destination Region key.
4. Check recovery eligibility: neither simplified nor CloudWatch action based recovery supports instances using an Elastic Fabric Adapter (EFA). For EC2 action alarms, AWS recommends treating missing data as missing and triggering actions only in `ALARM` state.

### Exam cues

- If the question says a shared AMI launches but cannot be copied, think backing snapshot read permission, because copying needs access that launching does not.
- If the question says encrypted images must reach other accounts through Image Builder, think source and destination KMS key access, because distribution re-encrypts with the destination Region key.
- If the question says an instance uses EFA, think recovery exclusion, because neither recovery mechanism supports it.
- If the question says Dedicated Instances on separate racks, think a partition placement group with at most two partitions, because spread groups do not support them.

### Remember

- Shared AMI launch does not require separate snapshot sharing; copying requires snapshot read permission.
- AMI copies have new IDs and need their own launch permissions.
- For EC2 action alarms, treat missing data as `missing` and trigger actions only in `ALARM` state.
- Dedicated Instances: no spread placement groups, and at most two partitions in a partition group.

> **Trap:** Permission to launch a shared AMI does not supply the snapshot read permission needed to copy it. A copy also does not inherit the source AMI's launch permissions.
