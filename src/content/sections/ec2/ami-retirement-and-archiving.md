---
title: Retiring and archiving AMIs
level: associate
order: 12
facts:
  - id: deprecate-hides
    text: "A deprecated AMI no longer appears in the default image list of the accounts that use it, but those who know its ID can still launch it with the API, CLI or SDKs."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-deprecate.html
  - id: deprecate-owner
    text: "The owner of a deprecated AMI still sees it in DescribeImages and in the console, and still pays for its snapshots."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-deprecate.html
  - id: deprecate-references
    text: "Launch templates and Auto Scaling groups can go on using a deprecated AMI, and running instances are not affected."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-deprecate.html
  - id: deregister-stops
    text: "After an AMI is deregistered, nobody can launch new instances from it. Instances already launched keep running."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/deregister-ami.html
  - id: unshare
    text: "Removing a launch permission of an AMI ends the sharing with that account, organization or OU, but an account keeps access while an organization or OU that contains it has the permission. The owner always keeps launch permission."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/share-amis-org-ou-manage.html#share-amis-org-ou
  - id: share-without-snapshots
    text: "To share an EBS-backed AMI, you share only the AMI. EC2 gives the launch access to the snapshots, but a KMS key that encrypts them must be shared as well."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/sharingamis-explicit.html#considerations-for-sharing-AMI-with-accounts
  - id: store-task
    text: "A store task (CreateStoreImageTask) packs an AMI and its metadata into a single object in an S3 bucket that you choose."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-store-restore.html#archival-copies
  - id: restore-new-id
    text: "An AMI restored from S3 gets a new AMI ID."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-store-restore.html#ami-store-restore-limitations
  - id: copy-versus-store
    text: "CopyImage is the recommended way to copy an AMI inside a partition, and it creates another AMI. It cannot copy to another partition, which store and restore can."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-store-restore.html
cards:
  - id: ec2-302
    q: "An EC2 AMI is out of date. New users should not find it, but existing Auto Scaling groups must keep launching from it. What fits?"
    a: "Deprecate the AMI.\nIt disappears from the default list of other accounts, and launches by ID still work. Deregistering would stop every new launch."
    facts: [deprecate-hides, deprecate-references, deregister-stops]
  - id: ec2-284
    q: "An administrator deprecated an EC2 AMI and still sees it in `DescribeImages`. Did the deprecation fail?"
    a: "No. The owner always sees its deprecated images.\nOther accounts see them only when they ask for deprecated images or give the ID."
    trap: true
    facts: [deprecate-owner, deprecate-hides]
  - id: ec2-285
    q: "An EC2 AMI is shared with several account IDs. One account must lose the ability to launch it, while the others keep it. Which change does that?"
    a: "Remove the launch permission of that account.\nDeprecation does not block launches by ID, and deregistering stops everyone."
    trap: true
    facts: [unshare, deprecate-hides, deregister-stops]
  - id: ec2-286
    q: "An EBS-backed AMI with unencrypted snapshots is shared with another account. Must the snapshots be shared too?"
    a: "No. EC2 gives access to them for the launch.\nOnly a customer managed KMS key that encrypts the snapshots needs separate access."
    trap: true
    facts: [share-without-snapshots]
  - id: ec2-287
    q: "Old EC2 AMIs must be kept for years in a chosen S3 bucket at low cost. What do you use, and what changes on restore?"
    a: "A store image task, which writes the AMI as one object that can use a cheaper S3 storage class.\nThe restored AMI has a new ID."
    facts: [store-task, restore-new-id]
  - id: ec2-288
    q: "Does `CopyImage` place an EC2 AMI in an S3 bucket that you choose?"
    a: "No. It creates another AMI in the target Region.\nUse a store task to write the image to your bucket."
    trap: true
    facts: [copy-versus-store, store-task]
---

An AMI has a life after its last update: it can be hidden, blocked, unshared or archived. Each action has a different effect on people who still use the image.

### How it works

1. Deprecate an AMI to steer new users away from it.
2. Remove a launch permission to stop one account, organization or OU.
3. Deregister the AMI when nobody should launch it again.
4. Store it in S3 first if you may need it later.

| Action | Launch by ID still works | Who is affected |
| --- | --- | --- |
| Deprecate | Yes | Other accounts no longer see it by default |
| Remove launch permission | Not for that account | The accounts you remove |
| Deregister | No | Everyone |

### Exam cues

- If the question says discourage new use but keep existing launches, think deprecation, because launches by ID still work.
- If the question says archive an image in a specific bucket, think a store image task, because `CopyImage` creates another AMI.
- If the question says move an AMI to AWS GovCloud (US), think store and restore, because `CopyImage` stays inside one partition.

### Remember

- Deprecation hides. Deregistration blocks.
- Restoring from S3 gives a new AMI ID.

> **Trap:** The owner still sees a deprecated AMI and pays for its snapshots.
