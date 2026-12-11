---
title: Security rules, remediation, and findings
level: professional
order: 70
facts:
  - id: list-key-metadata
    text: "IAM ListAccessKeys returns access key metadata including status and creation date."
    source: https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListAccessKeys.html
  - id: key-rotation-rule
    text: The periodic access-keys-rotated rule checks whether active IAM access keys exceed
      maxAccessKeyAge, which defaults to 90 days.
    source: https://docs.aws.amazon.com/config/latest/developerguide/access-keys-rotated.html
  - id: disable-unrestricted-ssh
    text: "The Systems Manager Automation runbook AWS-DisableIncomingSSHOnPort22 removes security group rules that permit unrestricted inbound SSH on TCP port 22."
    source: https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/disable-incoming-ssh.html
  - id: remediation-runbook
    text: Config remediation runs a managed or custom Systems Manager Automation document defining the
      corrective actions.
    source: https://docs.aws.amazon.com/config/latest/developerguide/remediation.html#remediation
  - id: ssh-rule
    text: The restricted-ssh rule flags unrestricted incoming SSH access from 0.0.0.0/0 or ::/0 as
      NON_COMPLIANT and uses configuration-change and periodic triggers.
    source: https://docs.aws.amazon.com/config/latest/developerguide/restricted-ssh.html#restricted-ssh
  - id: approved-ami
    text: The configuration-change rule approved-amis-by-id checks EC2 instances against the amiIds list
      and marks running instances with unlisted AMIs NON_COMPLIANT.
    source: https://docs.aws.amazon.com/config/latest/developerguide/approved-amis-by-id.html#approved-amis-by-id
  - id: encrypted-volume
    text: The configuration-change rule encrypted-volumes checks attached EBS volumes for encryption and
      optionally checks the KMS key specified by kmsId.
    source: https://docs.aws.amazon.com/config/latest/developerguide/encrypted-volumes.html#encrypted-volumes
  - id: security-hub-integration
    text: The Config integration sends managed and custom rule evaluations through EventBridge as
      Security Hub CSPM findings after the integration is activated.
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-internal-providers.html
  - id: security-hub-exclusions
    text: The Config integration sends evaluations performed after Security Hub CSPM is enabled and
      excludes service-linked rules except those created and managed by Control Tower.
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-internal-providers.html
  - id: s3-public-read
    text: The s3-bucket-public-read-prohibited rule evaluates public read access using S3 Block Public Access settings, the bucket policy, and bucket ACL.
    source: https://docs.aws.amazon.com/config/latest/developerguide/s3-bucket-public-read-prohibited.html#s3-bucket-public-read-prohibited
  - id: s3-public-write
    text: The s3-bucket-public-write-prohibited rule evaluates public write access using S3 Block Public Access settings, the bucket policy, and bucket ACL.
    source: https://docs.aws.amazon.com/config/latest/developerguide/s3-bucket-public-write-prohibited.html#s3-bucket-public-write-prohibited
  - id: s3-public-bucket
    text: The AWS Config rule `s3-bucket-level-public-access-prohibited` flags public bucket-level settings unless the bucket is listed in excludedPublicBuckets.
    source: https://docs.aws.amazon.com/config/latest/developerguide/s3-bucket-level-public-access-prohibited.html#s3-bucket-level-public-access-prohibited
  - id: rds-storage-encrypted
    text: The AWS Config rds-storage-encrypted managed rule checks whether storage encryption is enabled for RDS DB instances.
    source: https://docs.aws.amazon.com/config/latest/developerguide/rds-storage-encrypted.html
  - id: rds-cluster-encrypted-at-rest
    text: The AWS Config rds-cluster-encrypted-at-rest managed rule checks whether RDS DB clusters are encrypted at rest.
    source: https://docs.aws.amazon.com/config/latest/developerguide/rds-cluster-encrypted-at-rest.html
cards:
  - id: config-060
    q: "How can a team identify old inactive IAM user access keys that the AWS Config access-keys-rotated rule does not evaluate?"
    a: "List the user access keys and compare their status and creation dates independently."
    facts: [list-key-metadata, key-rotation-rule]
  - id: config-067
    q: "AWS Config flags unrestricted inbound SSH on a security group. Which Systems Manager Automation runbook can remove that exposure?"
    a: "`AWS-DisableIncomingSSHOnPort22`. Configure it as the remediation action for the security group reported as noncompliant."
    facts: [disable-unrestricted-ssh, remediation-runbook, ssh-rule]
  - id: config-031
    q: A team needs AWS Config to find running EC2 instances launched from images outside an approved
      AMI ID list. Which rule and parameter fit?
    a: Use approved-amis-by-id with amiIds. It evaluates configuration changes and marks running
      instances with unlisted AMIs NON_COMPLIANT.
    facts:
      - approved-ami
  - id: config-032
    q: A team needs AWS Config to find attached EBS volumes without encryption or using an unapproved
      KMS key. What should it use?
    a: Use encrypted-volumes and optionally set kmsId to the required key. Its scope is attached EBS
      volumes, and its trigger is configuration changes.
    facts:
      - encrypted-volume
  - id: config-036
    q: A security team wants AWS Config managed and custom rule evaluations alongside Security Hub CSPM
      findings. Which integration is needed?
    a: Activate the AWS Config integration. It sends evaluations through EventBridge; only evaluations
      performed after Security Hub CSPM was enabled are sent. Service-linked rules are excluded
      except Control Tower rules.
    facts:
      - security-hub-integration
      - security-hub-exclusions
  - id: config-049
    q: Which AWS Config managed rules check S3 buckets for public read access, public write access, or public bucket-level settings with an exclusion list?
    a: Use s3-bucket-public-read-prohibited, s3-bucket-public-write-prohibited, and s3-bucket-level-public-access-prohibited, respectively. The first two check Block Public Access, bucket policy, and bucket ACL; the last accepts excludedPublicBuckets.
    facts: [s3-public-read, s3-public-write, s3-public-bucket]
  - id: config-064
    q: Which AWS Config managed rules check encryption at rest for RDS DB instances versus RDS DB clusters?
    a: Use rds-storage-encrypted for RDS DB instances and rds-cluster-encrypted-at-rest for RDS DB clusters.
    facts: [rds-storage-encrypted, rds-cluster-encrypted-at-rest]
---
AWS Config managed security rules detect common identity, network, compute, and storage misconfigurations, and its integrations route evaluations to Systems Manager Automation and Security Hub CSPM. Pair each rule's trigger and scope with its remediation or finding path so detections turn into action.

### How it works

1. For IAM credential hygiene, the periodic `access-keys-rotated` rule checks whether active IAM access keys exceed `maxAccessKeyAge`, which defaults to 90 days. Because it evaluates active keys, use IAM `ListAccessKeys` to inspect access key status and creation dates when you also need to find old inactive keys.
2. For network exposure, `restricted-ssh` uses configuration-change and periodic triggers to flag unrestricted incoming SSH from `0.0.0.0/0` or `::/0` as `NON_COMPLIANT`. Configure a managed or custom Systems Manager Automation document such as `AWS-DisableIncomingSSHOnPort22` as the remediation action to remove security group rules that permit unrestricted inbound SSH on TCP port 22.
3. For compute and database compliance, `approved-amis-by-id` evaluates configuration changes against `amiIds` and marks running EC2 instances with unlisted AMIs `NON_COMPLIANT`. `encrypted-volumes` evaluates configuration changes on attached EBS volumes for encryption and can check a required KMS key in `kmsId`. For RDS encryption at rest, `rds-storage-encrypted` checks RDS DB instances, whereas `rds-cluster-encrypted-at-rest` checks RDS DB clusters.
4. For S3 public access, `s3-bucket-public-read-prohibited` and `s3-bucket-public-write-prohibited` evaluate S3 Block Public Access settings, the bucket policy, and the bucket ACL. `s3-bucket-level-public-access-prohibited` flags public bucket-level settings unless the bucket is listed in `excludedPublicBuckets`.
5. To surface managed and custom rule evaluations as Security Hub CSPM findings, activate the AWS Config integration. Config sends evaluations through EventBridge after Security Hub CSPM is enabled, excluding service-linked rules except those created and managed by Control Tower.

### Exam cues

- If the question says find old inactive IAM user access keys that `access-keys-rotated` misses, think IAM `ListAccessKeys`, because it returns key status and creation dates while `access-keys-rotated` checks active keys.
- If the question says automatically remove unrestricted inbound SSH flagged by Config, think `restricted-ssh` with `AWS-DisableIncomingSSHOnPort22`, because that Automation runbook removes security group rules allowing unrestricted inbound SSH on TCP port 22.
- If the question says detect running EC2 instances launched from unapproved AMIs, think `approved-amis-by-id` with `amiIds`, because it checks configuration changes and flags running instances with unlisted AMIs as `NON_COMPLIANT`.
- If the question says audit attached EBS volumes for encryption or a specific KMS key, think `encrypted-volumes` with optional `kmsId`, because it checks attached EBS volumes on configuration changes.
- If the question says view Config rule evaluations alongside Security Hub CSPM findings, think the AWS Config integration, because activating it sends managed and custom rule evaluations through EventBridge.
- If the question says check S3 public read access, public write access, or bucket-level public settings with exclusions, think `s3-bucket-public-read-prohibited`, `s3-bucket-public-write-prohibited`, and `s3-bucket-level-public-access-prohibited` with `excludedPublicBuckets`, because each targets that specific public-access scope.
- If the question says check encryption at rest for RDS DB instances versus RDS DB clusters, think `rds-storage-encrypted` and `rds-cluster-encrypted-at-rest`, because separate managed rules evaluate instances and clusters.

### Remember

- `access-keys-rotated` runs periodically and defaults `maxAccessKeyAge` to 90 days.
- `restricted-ssh` flags `0.0.0.0/0` and `::/0` on configuration changes and periodically; `AWS-DisableIncomingSSHOnPort22` removes unrestricted TCP port 22 rules.
- `approved-amis-by-id` and `encrypted-volumes` both use configuration-change triggers.
- The Security Hub CSPM integration only sends evaluations performed after Security Hub CSPM is enabled and excludes service-linked rules except Control Tower rules.

> **Trap:** `access-keys-rotated` only checks active IAM access keys, and `encrypted-volumes` only checks attached EBS volumes. Use `ListAccessKeys` to inspect inactive keys, and do not assume `encrypted-volumes` covers unattached volumes.
