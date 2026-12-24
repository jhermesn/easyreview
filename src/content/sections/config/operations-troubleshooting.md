---
title: Config operations and troubleshooting
level: associate
order: 90
facts:
  - id: periodic-frequencies
    text: "A periodic custom Config rule can run every 1, 3, 6, 12 or 24 hours."
    source: https://docs.aws.amazon.com/config/latest/APIReference/API_SourceDetail.html#config-Type-SourceDetail-MaximumExecutionFrequency
  - id: volume-transient
    text: "The AWS Config ec2-volume-inuse-check rule can briefly report NON_COMPLIANT after an EC2 lifecycle event and corrects itself after state propagation and reevaluation."
    source: https://docs.aws.amazon.com/config/latest/developerguide/ec2-volume-inuse-check.html
  - id: public-read-rule
    text: "The managed rule s3-bucket-public-read-prohibited looks for public read access in three places: the ACL, the bucket policy and the Block Public Access settings of an S3 bucket."
    source: https://docs.aws.amazon.com/config/latest/developerguide/s3-bucket-public-read-prohibited.html
  - id: versioning-rule
    text: The managed rule s3-bucket-versioning-enabled checks on configuration changes whether an S3 bucket has versioning.
    source: https://docs.aws.amazon.com/config/latest/developerguide/s3-bucket-versioning-enabled.html
  - id: versioning-runbook
    text: The Systems Manager runbook AWS-ConfigureS3BucketVersioning sets versioning on a bucket, with Enabled as the default state.
    source: https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-aws-configures3bucketversioning.html
  - id: open-ports-rule
    text: The managed rule vpc-sg-open-only-to-authorized-ports flags security groups that open TCP or UDP ports to 0.0.0.0/0 or ::/0 unless the ports are in its list of authorized ports.
    source: https://docs.aws.amazon.com/config/latest/developerguide/vpc-sg-open-only-to-authorized-ports.html
  - id: tags-custom-runbook
    text: AWS-SetRequiredTags does not work as remediation for the required-tags rule; you need your own Automation runbook.
    source: https://docs.aws.amazon.com/config/latest/developerguide/required-tags.html
  - id: api-step
    text: A custom Automation runbook can call most AWS API operations with the aws:executeAwsApi action, such as those of Amazon EC2 or Amazon RDS.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-action-executeAwsApi.html
  - id: terminate-runbook
    text: The Systems Manager runbook AWS-TerminateEC2Instance terminates the EC2 instances given in its InstanceId parameter.
    source: https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-aws-terminateec2instance.html
cards:
  - id: config-073
    q: "An AWS Config custom rule must reevaluate compliance daily. How should the operator schedule it?"
    a: "Configure a periodic custom rule with a 24-hour evaluation interval."
    facts: [periodic-frequencies]
  - id: config-080
    q: "An AWS Config ec2-volume-inuse-check result briefly becomes NON_COMPLIANT after an EC2 instance terminates. What can explain it?"
    a: "The result can be transient while EC2 state propagates. AWS Config reevaluates the volume and corrects the result."
    facts: [volume-transient]
  - id: config-081
    q: "Can AWS Config use the runbook `AWS-SetRequiredTags` to remediate its `required-tags` rule?"
    a: "No. The runbook does not work with this rule, so the remediation needs an Automation runbook of your own."
    trap: true
    facts: [tags-custom-runbook]
  - id: config-082
    q: Only ports 80 and 443 may be open to the internet in any security group. Which AWS Config managed rule checks it?
    a: "`vpc-sg-open-only-to-authorized-ports`, with 80 and 443 as authorized TCP ports."
    facts: [open-ports-rule]
  - id: config-083
    q: AWS Config must replace an open security group rule with an approved source range, and no managed runbook does this. What do you build?
    a: A custom Automation runbook that calls the EC2 API with `aws:executeAwsApi`.
    facts: [api-step]
  - id: config-084
    q: S3 buckets must have versioning, and a bucket without it must be corrected with no manual step. How does AWS Config do this?
    a: Use the rule `s3-bucket-versioning-enabled` with automatic remediation by `AWS-ConfigureS3BucketVersioning`.
    facts: [versioning-rule, versioning-runbook]
  - id: config-085
    q: Does the AWS Config rule `s3-bucket-public-read-prohibited` look only at the bucket policy?
    a: No. It also checks Block Public Access and the bucket ACL.
    facts: [public-read-rule]
---
AWS Config operations include selecting a periodic custom rule's frequency and interpreting temporary volume compliance results after EC2 lifecycle events.

### How it works

1. Choose a supported frequency for a periodic custom rule: every 1, 3, 6, 12 or 24 hours.
2. When ec2-volume-inuse-check briefly reports NON_COMPLIANT after an EC2 lifecycle event, account for state propagation.
3. Config reevaluates the volume and corrects the transient result after the state propagates.
4. To correct a finding, first look for a managed runbook, such as `AWS-ConfigureS3BucketVersioning` or `AWS-TerminateEC2Instance`. If none fits, write one that calls the API with `aws:executeAwsApi`.

### Exam cues

- If the question says schedule a periodic custom Config rule, think 1, 3, 6, 12 or 24 hours, because those are the supported intervals.
- If the question says ec2-volume-inuse-check briefly reports noncompliance after an EC2 lifecycle event, think propagation and reevaluation, because the result can correct itself.
- If the question says only listed ports may be open to the world, think `vpc-sg-open-only-to-authorized-ports`, because it takes the allowed ports as parameters.
- If the question says add missing tags as remediation, think a custom runbook, because `AWS-SetRequiredTags` does not work with `required-tags`.

### Remember

- Periodic custom rule intervals are 1, 3, 6, 12 or 24 hours.
- A volume rule result can be transient after an EC2 lifecycle event.

> **Trap:** A brief NON_COMPLIANT volume result after an EC2 lifecycle event can reflect state propagation; Config corrects that transient result on reevaluation.
