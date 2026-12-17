---
title: Incident response and forensics
level: professional
order: 90
facts:
  - id: delegated
    text: GuardDuty rules in the delegated administrator account can match findings from associated member accounts, and the finding identifies its originating account.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings_eventbridge.html
  - id: event-target
    text: An EventBridge rule can start a Step Functions state machine when an event matches.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/tutorial-cloudwatch-events-s3.html
  - id: role-caller
    text: A cross-account AssumeRole caller needs sts:AssumeRole permission on the target role ARN.
    source: https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html#API_AssumeRole
  - id: role-trust
    text: The target role trust policy must trust the caller or its account for cross-account AssumeRole.
    source: https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html#API_AssumeRole
  - id: memory
    text: The Automated Forensics Orchestrator uses Systems Manager Run Command to capture instance memory and store the dump in a forensic account S3 bucket, with operating system and kernel metadata tags.
    source: https://docs.aws.amazon.com/solutions/latest/automated-forensics-orchestrator-for-amazon-ec2/forensic-memory-and-disk-acquisition-service.html
  - id: memory-order
    text: AWS guidance for compromised EKS worker nodes lists memory capture before EBS volume snapshots.
    source: https://docs.aws.amazon.com/eks/latest/best-practices/incident-response-and-forensics.html
  - id: bucket-policy
    text: Cross-account S3 access can be granted by the bucket policy and delegated to the calling principal by its own account.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-walkthroughs-managing-access-example2.html
  - id: snapshot-data
    text: EBS snapshots include data written to the volume when requested, excluding application and operating system data still cached in memory.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-creating-snapshot.html#ebs-creating-snapshot
  - id: isolate
    text: AWS recommends isolating a potentially compromised EC2 instance with a dedicated security group and removing its other security groups.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/compromised-ec2.html
  - id: connections
    text: Changing security groups does not terminate existing tracked connections on an EC2 instance.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/compromised-ec2.html
  - id: termination
    text: EC2 termination protection blocks console and API termination, but Auto Scaling can still terminate the instance.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_ChangingDisableAPITermination.html#Using_ChangingDisableAPITermination
  - id: detach
    text: Detaching an instance from an Auto Scaling group leaves it running independently of that group.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-detach-attach-instances.html
  - id: revoke
    text: Revoking IAM role sessions attaches a deny policy for credentials issued before a cutoff; propagation takes time and newer sessions remain usable.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_revoke-sessions.html
  - id: tags
    text: Instance tags can be read from instance metadata when access to tags in metadata has been enabled.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/work-with-tags-in-IMDS.html
  - id: snapshot-share
    text: An EBS snapshot can be shared with another AWS account.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-modifying-snapshot-permissions.html
  - id: key-share
    text: When sharing an encrypted EBS snapshot, the customer managed key used to encrypt it must also be shared with the recipient.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/share-kms-key.html
  - id: key-permissions
    text: Cross-account use of a KMS key requires permission in the key policy and an IAM policy in the external account.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html
  - id: copy
    text: AWS recommends copying a shared encrypted snapshot using a key owned by the recipient to protect access if the source key is compromised or access is revoked.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-copy-snapshot.html
  - id: copy-fail
    text: A copy of an encrypted snapshot can fail when the encryption key is inaccessible, with the copy reporting the key is not accessible.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-copy-snapshot.html
  - id: investigation
    text: The Automated Forensics Orchestrator creates a volume from a shared snapshot and attaches it to a forensic instance; it also analyzes memory dumps from S3.
    source: https://docs.aws.amazon.com/solutions/latest/automated-forensics-orchestrator-for-amazon-ec2/forensic-investigation-and-reporting-service.html
  - id: detective
    text: Amazon Detective helps investigate security findings and suspicious activity by collecting log data and building visualizations to find the root cause.
    source: https://docs.aws.amazon.com/detective/latest/userguide/what-is-detective.html#what-is-detective
  - id: athena
    text: Athena can query CloudTrail log files in S3 using a table that points to the logs, including logs for multiple accounts.
    source: https://docs.aws.amazon.com/athena/latest/ug/create-cloudtrail-table.html
  - id: org-trail
    text: Organization trails cover the management and member accounts and members cannot change the trail.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/creating-trail-organization.html#creating-trail-organization
  - id: recovery
    text: Malware response can rebuild an instance from a clean patched image and redeploy its applications and configuration after identifying how the malware entered.
    source: https://docs.aws.amazon.com/managedservices/latest/userguide/sir-malware.html
  - id: errors
    text: Step Functions can catch task errors and retry failed states; by default an unhandled error fails the execution.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html
  - id: sns
    text: A Step Functions task can publish a message to an SNS topic.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-sns.html
  - id: sfn-api
    text: Step Functions can call AWS service APIs through SDK integrations.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/integrate-services.html
  - id: scope
    text: Incident analysis compares observed activity with expected workload behavior and considers affected accounts, instances, roles and network activity.
    source: https://docs.aws.amazon.com/managedservices/latest/userguide/sir-malware.html
  - id: dlq
    text: An EventBridge target dead-letter queue retains events that could not be delivered; missing target permissions are an example of a non-retryable error.
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rule-dlq.html
diagrams:
  - id: incident-response-and-forensics
    title: Contain a workload and investigate evidence across accounts
    width: 1500
    height: 1050
    facts: [delegated, event-target, role-caller, role-trust, memory, memory-order, bucket-policy, snapshot-data, isolate, connections, termination, detach, revoke, tags, snapshot-share, key-share, key-permissions, copy, copy-fail, investigation, detective, athena, org-trail, recovery, errors, sns, sfn-api, scope, dlq]
    groups:
      - { label: Workload account, x: 20, y: 20, w: 450, h: 1000, tone: neutral, icon: group-aws-account }
      - { label: Workload VPC, x: 40, y: 250, w: 410, h: 440, tone: network }
      - { label: Security tooling account, x: 500, y: 20, w: 460, h: 1000, tone: security, icon: group-aws-account }
      - { label: Forensics account, x: 990, y: 20, w: 490, h: 1000, tone: neutral, icon: group-aws-account }
      - { label: Forensics VPC, x: 1010, y: 570, w: 450, h: 230, tone: network }
    nodes:
      - { id: finding, label: GuardDuty, sub: workload finding, x: 70, y: 75, w: 150, h: 86, tone: security, icon: guardduty }
      - { id: role, label: Response role, sub: trusts security account, x: 270, y: 190, w: 160, h: 86, tone: security, icon: res-identity-access-management-role }
      - { id: instance, label: EC2 instance, sub: suspect workload, x: 70, y: 310, w: 150, h: 86, tone: compute, icon: res-ec2-instance }
      - { id: isolation, label: Isolation group, sub: restrict traffic, x: 270, y: 310, w: 150, h: 86, tone: security, icon: cat-security-identity }
      - { id: ssm, label: Systems Manager, sub: memory capture, x: 70, y: 510, w: 150, h: 86, tone: mgmt, icon: systems-manager }
      - { id: snapshot, label: EBS snapshot, sub: disk evidence, x: 270, y: 510, w: 150, h: 86, tone: storage, icon: res-elastic-block-store-snapshot }
      - { id: key, label: Source KMS key, sub: key policy, x: 270, y: 750, w: 150, h: 86, tone: security, icon: key-management-service }
      - { id: clean, label: Clean AMI, sub: recovery instance, x: 70, y: 900, w: 150, h: 86, tone: compute, icon: res-ec2-ami }
      - { id: admin, label: GuardDuty admin, sub: delegated administrator, x: 550, y: 75, w: 160, h: 86, tone: security, icon: guardduty }
      - { id: rule, label: EventBridge rule, sub: matching finding, x: 750, y: 75, w: 160, h: 86, tone: integration, icon: res-eventbridge-rule }
      - { id: workflow, label: Step Functions, sub: response workflow, x: 750, y: 310, w: 160, h: 86, tone: integration, icon: step-functions }
      - { id: alert, label: SNS topic, sub: notify responders, x: 750, y: 600, w: 160, h: 86, tone: integration, icon: res-simple-notification-service-topic }
      - { id: detective, label: Detective, sub: root cause, x: 550, y: 700, w: 160, h: 86, tone: security, icon: detective }
      - { id: logs, label: CloudTrail logs, sub: S3 organization trail, x: 550, y: 900, w: 160, h: 86, tone: storage, icon: res-simple-storage-service-bucket }
      - { id: athena, label: Athena, sub: search logs, x: 750, y: 900, w: 160, h: 86, tone: mgmt, icon: athena }
      - { id: memorybucket, label: Memory bucket, sub: S3 memory dump, x: 1270, y: 40, w: 170, h: 86, tone: storage, icon: res-simple-storage-service-bucket }
      - { id: evidence, label: Evidence copy, sub: snapshot copy, x: 1050, y: 310, w: 170, h: 86, tone: storage, icon: res-elastic-block-store-snapshot }
      - { id: forensic, label: Forensic EC2, sub: disk and memory, x: 1050, y: 640, w: 170, h: 86, tone: compute, icon: res-ec2-instance }
    edges:
      - { from: finding, to: admin, step: 1 }
      - { from: admin, to: rule, step: 1 }
      - { from: rule, to: workflow, step: 1 }
      - { from: workflow, to: role, step: 3 }
      - { from: role, to: instance, step: 4 }
      - { from: instance, to: ssm, step: 5 }
      - { from: ssm, to: snapshot, step: 5 }
      - { from: ssm, to: memorybucket, step: 2 }
      - { from: instance, to: isolation, step: 6 }
      - { from: snapshot, to: evidence, step: 7 }
      - { from: key, to: evidence, step: 8 }
      - { from: evidence, to: forensic, step: 9 }
      - { from: memorybucket, to: forensic, step: 9 }
      - { from: logs, to: athena, step: 10 }
      - { from: detective, to: athena, step: 10 }
      - { from: forensic, to: clean, step: 11 }
      - { from: workflow, to: alert, step: 12, dashed: true }
      - { from: evidence, to: alert, step: 12, dashed: true }
    steps:
      - A workload GuardDuty finding reaches the delegated administrator, and a matching EventBridge rule starts the Step Functions response.
      - The forensics S3 bucket policy grants the workload capture principal permission to write memory evidence, and the workload account delegates that permission to the principal.
      - The workflow assumes a workload response role. The caller needs sts:AssumeRole permission and the target role must trust the caller.
      - The response records instance metadata and tags, detaches the instance from Auto Scaling, and enables termination protection.
      - Systems Manager captures memory before disk snapshots. Memory is held separately in S3 with operating system and kernel tags.
      - Replace the instance security groups with an isolation group and revoke compromised role sessions. Existing tracked network connections can remain open.
      - Share the EBS snapshot with the forensics account and copy it with a key owned by that account.
      - The source KMS key policy allows the forensics account to use the key, and its IAM policy grants the corresponding access.
      - In the forensics account, attach a volume from the snapshot copy to a forensic instance and examine disk and memory evidence.
      - Analysts compare the evidence with Detective visualizations and query organization CloudTrail logs in S3 using Athena to validate findings, scope activity and investigate root cause.
      - After identifying the entry point, remove the cause and rebuild the workload from a clean patched AMI, redeploying applications and configuration.
      - If containment fails, catch the task error and alert responders through SNS. Poll snapshot copy status; if the copy fails because a key is inaccessible, alert responders and retry after fixing permissions.
cards:
  - id: reference-architectures-225
    q: A security account must automatically respond to GuardDuty findings from its member accounts. Which design fits?
    a: A GuardDuty delegated administrator with an EventBridge rule targeting a Step Functions state machine.
    facts: [delegated, event-target]
  - id: reference-architectures-226
    q: A Step Functions workflow in a security account needs to contain an EC2 instance in a workload account. What cross-account permissions are needed?
    a: Allow the caller to use sts:AssumeRole on the workload role and configure that role to trust the caller or its account.
    facts: [role-caller, role-trust]
  - id: reference-architectures-227
    q: Responders need EC2 memory evidence and EBS disk evidence from a compromised instance. What should they capture first?
    a: Capture memory first with Systems Manager and a suitable acquisition tool, then snapshot the EBS volumes. Snapshots exclude data still cached in memory.
    facts: [memory, snapshot-data]
  - id: reference-architectures-228
    q: A GuardDuty finding identifies a compromised EC2 instance that must remain available for forensic capture. How can responders contain it?
    a: Replace its security groups with an isolation security group and revoke compromised IAM role sessions. Check existing tracked connections separately.
    facts: [isolate, connections, revoke]
  - id: reference-architectures-229
    q: An EC2 instance in an Auto Scaling group has termination protection enabled. Is that enough to preserve it for investigation?
    a: No. Auto Scaling can still terminate it. Detach it from the group and retain termination protection against console and API termination.
    trap: true
    facts: [termination, detach]
  - id: reference-architectures-230
    q: A forensics account must copy an encrypted EBS snapshot shared by a workload account. What permissions must be configured?
    a: Share the snapshot and its customer managed KMS key. The source key policy and the forensics account IAM policy must allow key use.
    facts: [snapshot-share, key-share, key-permissions]
  - id: reference-architectures-231
    q: A forensics account needs continued access to a shared encrypted EBS snapshot even if access to the source KMS key is revoked. What should it do?
    a: Copy the snapshot and encrypt the copy with a KMS key owned by the forensics account.
    facts: [copy]
  - id: reference-architectures-232
    q: Analysts need to examine an EC2 disk snapshot and memory dump away from a compromised workload. What architecture fits?
    a: Use a separate forensics account. Create a volume from the shared snapshot copy, attach it to a forensic EC2 instance there, and analyze it alongside the memory dump.
    facts: [investigation, copy]
  - id: reference-architectures-233
    q: Investigators must correlate CloudTrail activity across accounts to validate a GuardDuty finding and scope its impact. Which query path fits?
    a: Query organization CloudTrail logs in S3 with Athena, using a table that covers the account logs. Compare results with expected activity.
    facts: [athena, org-trail, scope]
  - id: reference-architectures-234
    q: Analysts need to investigate the root cause of a GuardDuty finding using related activity visualizations. Which AWS service fits?
    a: Amazon Detective collects log data and builds visualizations for investigating findings and suspicious activity.
    facts: [detective]
  - id: reference-architectures-235
    q: After a malware incident on EC2, the entry point is understood and evidence is preserved. How can the workload be recovered?
    a: Remove the cause and rebuild from a clean patched AMI, then redeploy the applications and configuration.
    facts: [recovery]
  - id: reference-architectures-236
    q: A Step Functions containment task or shared EBS snapshot copy fails during incident response. How should responders be notified?
    a: Catch task failures and publish an SNS notification. Inspect snapshot copy status and KMS permissions before retrying an inaccessible key failure.
    facts: [errors, sns, copy-fail]
  - id: reference-architectures-237
    q: A compromised EC2 instance is moved to a restrictive security group. Are existing tracked connections necessarily closed?
    a: No. Changing security groups does not end already tracked connections; responders must address those connections separately.
    trap: true
    facts: [connections]
  - id: reference-architectures-238
    q: An EventBridge rule cannot invoke the Step Functions target because target permissions are missing. How can the finding be retained for later processing?
    a: Configure an EventBridge target dead-letter queue. Missing permissions are an example of an error sent there without retry.
    facts: [dlq]
  - id: reference-architectures-239
    q: A workload account must write an EC2 memory dump to an S3 bucket in a separate forensics account. What access does it need?
    a: Allow the capture principal to write through the forensics bucket policy and its own account IAM policy.
    facts: [bucket-policy, memory]
---
Incident response connects a workload finding to containment, evidence preservation, investigation and recovery. The security account coordinates the response, while a separate forensics account holds copies for analysis.

### How it works

1. GuardDuty sends a member finding to the delegated administrator. An EventBridge rule starts Step Functions in the security account.
2. The workflow assumes a trusted role in the workload account. Record instance metadata and tags, detach the instance from Auto Scaling and enable termination protection.
3. Capture memory with Systems Manager before taking EBS snapshots. The memory dump and its operating system and kernel tags are stored in S3.
4. Replace the instance security groups with an isolation group and revoke compromised IAM role sessions. Check tracked connections separately.
5. Allow the capture principal to write to the forensics S3 bucket through its bucket policy and IAM policy. Share the snapshot and its customer managed KMS key with the forensics account. The key policy and the recipient IAM policy must both allow key use. Copy the snapshot under a key owned by the forensics account.
6. Analyze memory and a volume from the snapshot copy on a forensic instance in the forensics account. Query CloudTrail logs with Athena and use Detective to validate findings, scope affected activity and investigate the root cause.
7. Remove the cause and rebuild from a clean patched AMI. Catch workflow failures, inspect snapshot copy status and notify responders with SNS.

| Need | Choice |
|---|---|
| Automate response to member findings | GuardDuty delegated administrator, EventBridge and Step Functions |
| Act across accounts | Assume a workload role with caller permission and a matching trust policy |
| Preserve volatile evidence | Systems Manager and a memory acquisition tool before EBS snapshots |
| Contain an instance and credentials | Isolation security group and IAM role session revocation |
| Preserve an Auto Scaling instance | Detach it and enable termination protection |
| Write memory evidence across accounts | Forensics S3 bucket policy and capture principal IAM policy |
| Share encrypted disk evidence | Share the EBS snapshot and customer managed KMS key; allow use in both policies |
| Retain an independent evidence copy | Copy the snapshot using a forensics account key |
| Analyze artifacts away from the workload | Forensic EC2 instance in the forensics account |
| Search activity across accounts | Athena over organization CloudTrail logs in S3 |
| Investigate root cause visually | Amazon Detective |
| Recover the workload | Clean patched AMI and application redeployment after removing the cause |
| Handle task or copy failure | Step Functions error handling and SNS notification |
| Retain an undelivered finding | EventBridge target dead-letter queue |

### Exam cues

- If the question says capture volatile evidence, think memory before EBS snapshots, because cached data is not in the snapshot.
- If the question says share an encrypted EBS snapshot, think snapshot permissions and cross-account KMS permissions.
- If the question says correlate account activity, think Athena over CloudTrail logs, because the table can cover multiple accounts.
- If the question says trace a finding's root cause, think Detective, because it visualizes related activity.

### Remember

- Role trust and caller permission are separate requirements.
- Termination protection does not stop Auto Scaling from terminating an instance.
- Capture memory before shutdown and keep the disk evidence in a separate account.

> **Trap:** An isolation security group does not close connections already tracked by EC2.

> **Trap:** EC2 termination protection alone does not prevent Auto Scaling from terminating the instance.
