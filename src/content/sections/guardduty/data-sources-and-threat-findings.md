---
title: Data sources and threat findings
level: associate
order: 10
facts:
  - id: finding
    text: A GuardDuty finding represents a potential security issue detected in AWS accounts, workloads, or data.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings.html
  - id: cloudtrail-stream
    text: GuardDuty consumes CloudTrail management events through an independent duplicate stream without changing existing CloudTrail configurations.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_data-sources.html#guardduty_controlplane
  - id: flow-stream
    text: GuardDuty uses an independent duplicate stream of EC2 VPC flow logs without requiring the customer to create or configure flow logs.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_data-sources.html#guardduty_vpc
  - id: logs-retention
    text: GuardDuty extracts fields for profiling and anomaly detection and discards the foundational source logs.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_data-sources.html#guardduty_data-sources
  - id: optional-s3
    text: S3 Protection analyzes S3 data events to detect potential risks such as data exfiltration and destruction.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html#features-of-guardduty
  - id: optional-eks
    text: EKS Audit Log Monitoring analyzes Kubernetes audit logs for suspicious activity.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html#features-of-guardduty
  - id: optional-malware
    text: Malware Protection for EC2 scans associated EBS volumes, while Malware Protection for S3 scans newly uploaded S3 objects.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html#features-of-guardduty
  - id: s3-independent
    text: Malware Protection for S3 can be used without enabling GuardDuty, unlike the other protection plans.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html#features-of-guardduty
  - id: trial
    text: First-time GuardDuty use in a Region provides a 30-day free trial for foundational detection.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_data-sources.html#guardduty_data-sources
  - id: runtime-default
    text: Runtime Monitoring is not enabled by default when GuardDuty is enabled.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty-pricing.html#using-guardduty-30-day-free-trial
  - id: finding-retention
    text: GuardDuty retains findings for 90 days and exports active findings to EventBridge; new active
      findings are exported within about 5 minutes.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_exportfindings.html#guardduty_exportfindings
  - id: finding-export-permissions
    text: S3 findings export requires a bucket policy allowing GuardDuty to upload and a KMS key policy
      allowing GuardDuty to generate a data key; source account and detector ARN can restrict access.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_exportfindings.html#guardduty-exporting-findings-kms-policy
  - id: global-events
    text: GuardDuty replicates relevant CloudTrail global service events for processing in each Region
      where GuardDuty is enabled.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_data-sources.html#cloudtrail_global
  - id: org-regional
    text: The GuardDuty delegated administrator and members must be configured in each desired Region,
      using the same delegated administrator account across Regions.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_organizations.html#delegated_admin_important
  - id: s3-malware-role
    text: Malware Protection for S3 requires a service role with permissions for the managed EventBridge
      rule and S3 objects; KMS access is needed for supported KMS-encrypted objects.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/malware-protection-s3-iam-policy-prerequisite.html#malware-protection-s3-iam-policy-prerequisite
  - id: invited-members
    text: "Amazon GuardDuty administrator accounts can manage members added through AWS Organizations or members that accept an administrator invitation."
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_organizations.html#delegated_admin_important
  - id: extended-threat-detection
    text: "GuardDuty Extended Threat Detection is enabled by default and correlates signals across data sources, resources and time into findings describing multi-stage attack sequences."
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty-extended-threat-detection.html
  - id: root-credential-usage
    text: "GuardDuty can generate the finding `Policy:IAMUser/RootCredentialUsage` when an API request uses an AWS account root user sign-in credential."
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_finding-types-iam.html#policy-iam-rootcredentialusage
  - id: remediate-ec2-isolate
    text: To contain a potentially compromised EC2 instance, AWS recommends moving it to a dedicated isolation security group and removing its other security groups, then investigating it.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/compromised-ec2.html
  - id: remediate-credentials
    text: A GuardDuty credential finding identifies the affected IAM user or role in its resource details.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/compromised-creds.html
  - id: replace-compromised-keys
    text: AWS recommends replacing a potentially compromised IAM access key and deleting the old key.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/securing_access-keys.html
cards:
  - id: guardduty-044
    q: "A security team wants to detect API requests made with AWS account root user credentials. Which service can generate a finding for this activity?"
    a: "Amazon GuardDuty can generate a finding when an API request uses root user sign-in credentials."
    facts: [root-credential-usage]
  - id: guardduty-007
    q: A team has not configured a CloudTrail trail or VPC Flow Logs delivery. Can GuardDuty analyze foundational events?
    a: Yes. GuardDuty consumes independent streams without changing the customer's CloudTrail or flow log configuration.
    trap: true
    facts: [cloudtrail-stream, flow-stream]
  - id: guardduty-009
    q: Which GuardDuty protection plans address suspicious S3 data activity and malware in newly uploaded S3 objects?
    a: S3 Protection analyzes data events; Malware Protection for S3 scans newly uploaded objects.
    facts: [optional-s3, optional-malware]
  - id: guardduty-023
    q: A security team needs GuardDuty findings retained beyond the service retention period. What
      should it configure?
    a: Export findings to S3. GuardDuty retains findings for 90 days and sends active findings to EventBridge.
    facts: [finding-retention]
  - id: guardduty-025
    q: A central S3 bucket receives GuardDuty findings encrypted with a KMS key. What resource
      permissions are required?
    a: Allow GuardDuty to upload in the bucket policy and generate a data key in the KMS key policy.
      Restrict access with the source account and detector ARN.
    facts: [finding-export-permissions]
  - id: guardduty-027
    q: A company enables GuardDuty in one Region and expects centralized protection across every Region
      in AWS Organizations. What else must it configure?
    a: Configure the same delegated administrator and its members in each desired Region. GuardDuty
      processes relevant global service events in each Region where it is enabled.
    facts: [org-regional, global-events]
  - id: guardduty-031
    q: Can Malware Protection for S3 be used without enabling Amazon GuardDuty?
    a: Yes. Malware Protection for S3 can be used independently of GuardDuty.
    facts: [s3-independent]
  - id: guardduty-034
    q: "An Amazon GuardDuty administrator needs a member relationship with another account. Must membership use AWS Organizations?"
    a: "No. Members can join through AWS Organizations or by accepting the GuardDuty administrator account's invitation."
    facts: [invited-members]
  - id: guardduty-043
    q: "A security team using Amazon GuardDuty needs related suspicious actions across resources to be assessed as a multi-stage attack. Which capability fits, and must it be enabled separately?"
    a: "Extended Threat Detection. It is enabled by default and correlates signals into attack sequence findings."
    facts: [extended-threat-detection]
  - id: guardduty-046
    q: "Amazon GuardDuty reports a potentially compromised EC2 instance. What containment step does AWS recommend?"
    a: "Move the instance to a dedicated isolation security group and remove its other security groups, then investigate."
    facts: [remediate-ec2-isolate]
  - id: guardduty-047
    q: "An Amazon GuardDuty finding shows that an IAM user's access keys are being used by an attacker. What should the operator do?"
    a: "Rotate or delete the affected access keys to remove the attacker's access.\nFirst identify the user or role named in the finding."
    facts: [remediate-credentials, replace-compromised-keys]
revised:
  - date: 2026-11-23
    note: The GuardDuty cards now cover severity scores and standalone Malware Protection for S3.
    cards: [guardduty-031]
  - date: 2026-12-11
    note: "Flashcards were rewritten to match the depth of every exam that maps this section."
    cards: [guardduty-044]
---
GuardDuty findings report potential security issues in accounts, workloads, or data.

### How it works

1. Enable GuardDuty in a Region. It starts analyzing CloudTrail management events and EC2 VPC flow logs.
2. GuardDuty receives independent streams. It does not need a customer-configured trail or VPC flow log. It extracts fields for analysis and discards the source logs, so configure your own logging when you need retention.
3. GuardDuty creates findings for potential security issues. Extended Threat Detection is enabled by default and correlates signals across data sources, resources, and time into findings for multi-stage attack sequences.
4. Choose protection plans for additional signals, such as S3 data events, EKS audit logs, and malware.
5. Configure the same delegated administrator and members in each desired Region. GuardDuty processes
   relevant global service events in each enabled Region.
6. Route active findings through EventBridge or configure S3 export for longer retention. S3 export
   requires bucket and KMS key policies; restrict access using the source account and detector ARN.

| Protection | What it analyzes |
| --- | --- |
| S3 Protection | S3 data events for risks such as exfiltration, the unauthorized movement of data |
| EKS Audit Log Monitoring | Kubernetes audit logs |
| Malware Protection | EC2 EBS volumes or newly uploaded S3 objects, depending on the plan |

### Exam cues

- If the question says an API request used root user sign-in credentials, think `Policy:IAMUser/RootCredentialUsage`, because GuardDuty can report that activity.
- If the question says no trail or VPC flow log delivery exists, think foundational detection still works, because GuardDuty receives independent streams.
- If the question says scan new S3 objects for malware, think Malware Protection for S3, because S3 Protection focuses on data activity rather than object scanning.
- If S3 malware scanning cannot access encrypted uploads, check the service role's EventBridge, S3, and KMS permissions.
- If the question says a GuardDuty finding shows a compromised EC2 instance, think a dedicated isolation security group, because it contains the instance while you investigate.

### Remember

- Extended Threat Detection is enabled by default and correlates attack sequences.
- Multi-account membership can use AWS Organizations or accepted GuardDuty administrator invitations.
- First-time foundational detection has a 30-day trial per Region.
- Malware Protection for S3 can be used without enabling GuardDuty.
- Findings are retained for 90 days. New active findings are exported to EventBridge within about 5 minutes.

> **Trap:** GuardDuty's access to independent log streams does not provide retained customer logs. Configure the relevant logging service when you need to access or retain those logs.
