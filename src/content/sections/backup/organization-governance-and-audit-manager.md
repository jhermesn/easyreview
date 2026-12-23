---
title: Delegated administration and Backup Audit Manager
level: professional
order: 80
facts:
  - id: delegated-rights
    text: "A delegated administrator is a member account that can manage backup policies and monitor cross-account jobs, while only the management account registers delegated administrators and enables cross-account management."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/manage-cross-account.html
  - id: delegation-steps
    text: "Registering a delegated administrator alone does not enable policy management, which also needs a resource-based delegation policy in the management account and the AWSBackupOrganizationAdminAccess policy on the administrators."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/manage-cross-account.html
  - id: separate-switches
    text: "Cross-account monitoring, which shows jobs from all accounts, and cross-account backup, which lets accounts copy backups to other accounts, are separate settings."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/manage-cross-account.html
  - id: trusted-access
    text: "AWS Backup needs trusted access with AWS Organizations to monitor backup, restore and copy jobs across accounts."
    source: https://docs.aws.amazon.com/organizations/latest/userguide/services-that-can-integrate-backup.html
  - id: immutable-plan
    text: "A backup plan created by an Organizations backup policy is immutable in the member account, which can view it but not change it."
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html
  - id: role-not-created
    text: "Enabling trusted access, attaching a backup policy or creating a vault does not create the default AWS Backup role in member accounts, so jobs can start and then fail."
    source: https://docs.aws.amazon.com/organizations/latest/userguide/services-that-can-integrate-backup.html
  - id: audit-controls
    text: "Backup Audit Manager controls check whether resources are in a backup plan, plan frequency and retention, Vault Lock, cross-Region and cross-account copies, and copies in a logically air-gapped vault."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/controls-and-remediation.html
  - id: control-limit
    text: "Backup Audit Manager allows up to 50 controls per account per Region, and one control used in two frameworks counts twice."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/controls-and-remediation.html
  - id: resource-tracking
    text: "Resource tracking in AWS Config must be turned on before the first compliance framework is created."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/aws-backup-audit-manager.html
  - id: reports
    text: "Report plans deliver daily job or compliance reports to an S3 bucket in the same account; management and delegated administrator accounts can report across accounts, with frameworks created in each member account."
    source: https://docs.aws.amazon.com/aws-backup/latest/devguide/working-with-audit-reports.html
  - id: config-rule
    text: "AWS Config has managed rules such as ebs-resources-protected-by-backup-plan, which marks an EBS volume noncompliant when no backup plan covers it."
    source: https://docs.aws.amazon.com/config/latest/developerguide/ebs-resources-protected-by-backup-plan.html
  - id: scp-guard
    text: "A service control policy can deny AWS Backup administrative actions such as deleting vaults, plans and selections to member account principals, except a named role, and that deny overrides any permission in the account."
    source: https://aws.amazon.com/blogs/storage/managing-access-to-backups-using-service-control-policies-with-aws-backup/
cards:
  - id: backup-041
    q: "A central backup team must manage AWS Backup policies for the whole organization without working in the management account. What do you set up?"
    a: "Register a member account as a delegated administrator and delegate backup policies to it.\nThe management account keeps the registration and the cross-account switches."
    facts: [delegated-rights, delegation-steps]
  - id: backup-042
    q: "A registered AWS Backup delegated administrator can monitor jobs but cannot edit backup policies. What is missing?"
    a: "The delegation of backup policies and the admin permissions.\n- A resource-based delegation policy in the management account\n- `AWSBackupOrganizationAdminAccess` on the administrator principals"
    trap: true
    facts: [delegation-steps]
  - id: backup-043
    q: "AWS Backup cross-account monitoring is on. Does that also let member accounts copy backups to each other?"
    a: "No. Cross-account backup is a separate setting.\nMonitoring only shows the jobs of the accounts."
    trap: true
    facts: [separate-switches]
  - id: backup-044
    q: "A member account administrator wants to shorten the retention in a backup plan that an Organizations backup policy created. Can this be done in that account?"
    a: "No. The plan is immutable there.\nChange the backup policy in the organization."
    facts: [immutable-plan]
  - id: backup-045
    q: "An Organizations backup policy is attached to an OU, vaults exist, and jobs start but fail in new accounts that never used AWS Backup. What should you check?"
    a: "That the IAM role named in the policy exists in each account.\nAttaching the policy does not create the default AWS Backup role."
    trap: true
    facts: [role-not-created]
  - id: backup-046
    q: "Auditors want proof that every resource is in a backup plan and that backups are copied to another Region. What checks this in AWS Backup?"
    a: "A Backup Audit Manager framework with the coverage and cross-Region copy controls.\nTurn on AWS Config resource tracking first."
    facts: [audit-controls, resource-tracking]
  - id: backup-047
    q: "A team needs a daily AWS Backup job report covering all accounts of the organization. Where is the report plan created and where can it deliver?"
    a: "In the management or a delegated administrator account, to an S3 bucket in that same account.\nCross-account bucket delivery is not supported."
    facts: [reports]
  - id: backup-048
    q: "Member account administrators have full IAM rights. How can an organization stop them from deleting local AWS Backup plans and vaults?"
    a: "A service control policy that denies those actions except for a named backup role.\nIAM allows in the account cannot override an SCP deny."
    facts: [scp-guard]
---
Governance of AWS Backup at organization scale answers three questions: who manages the policies, what proves that they work, and who is able to undo them.

### How it works

1. The management account turns on trusted access and the cross-account settings it needs.
2. It registers a member account as delegated administrator and delegates backup policies to it.
3. Backup policies create plans in member accounts. Those accounts can view the plans but not change them.
4. AWS Config records backup resources, and Audit Manager frameworks evaluate their controls.
5. Report plans write daily evidence to S3.
6. A service control policy limits who in a member account can delete backup resources.

| Need | Tool |
|---|---|
| Apply the same plans to many accounts | Organizations backup policy |
| Measure compliance with backup rules | Audit Manager framework |
| Keep dated evidence | Report plan |
| Find one resource type outside any plan | AWS Config managed rule |
| Block deletion by account administrators | Service control policy |

### Exam cues

- If the question says manage backups outside the management account, think delegated administrator, because a member account then handles policies and monitoring.
- If the question says copy to another account, think the cross-account backup setting, because monitoring does not allow copies.
- If the question says prove that backups meet the rules, think Audit Manager, because its controls evaluate plans, vaults and recovery points.
- If the question says prevent local deletion, think SCP, because an audit control only reports.

### Remember

- Up to 50 controls per account per Region.
- AWS Config resource tracking comes before the first framework.
- The backup role must exist in every member account.
- Report buckets are in the account of the report plan.

> **Trap:** Registering a delegated administrator is not enough to edit backup policies. The policy delegation and the permissions are separate steps.
