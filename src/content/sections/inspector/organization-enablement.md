---
title: Inspector for a whole organization
level: professional
order: 50
facts:
  - id: org-designate
    text: Only the AWS Organizations management account can designate or remove the Amazon Inspector delegated administrator.
    source: https://docs.aws.amazon.com/inspector/latest/user/admin-member-relationship.html
  - id: org-regional
    text: Inspector delegation is Regional, so it is set up in every Region used, and the same account must be the delegated administrator in all of them.
    source: https://docs.aws.amazon.com/inspector/latest/user/designating-admin.html
  - id: org-activate
    text: The delegated administrator activates scanning for existing member accounts and can activate Inspector automatically for new member accounts, per Region.
    source: https://docs.aws.amazon.com/inspector/latest/user/adding-member-accounts.html
  - id: org-policies
    text: AWS Organizations Inspector policies attached to the root, an OU or an account enable scan types automatically, including for new accounts.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_inspector.html
  - id: org-precedence
    text: Scan types managed by an organization policy cannot be enabled or disabled by the delegated administrator or members.
    source: https://docs.aws.amazon.com/inspector/latest/user/admin-member-relationship.html
  - id: org-admin-settings
    text: The delegated administrator manages suppression rules, deep inspection paths for the organization and ECR re-scan durations, which cannot differ per member account.
    source: https://docs.aws.amazon.com/inspector/latest/user/admin-member-relationship.html
  - id: org-scan-methods
    text: EC2 scanning can be agent-based with the SSM Agent or agentless from EBS snapshots, and hybrid mode uses both.
    source: https://docs.aws.amazon.com/inspector/latest/user/scanning-ec2.html
  - id: org-coverage
    text: Coverage shows EC2 instances that are not scanned or unmanaged, for example without the SSM Agent or an IAM role that supports Systems Manager.
    source: https://docs.aws.amazon.com/inspector/latest/user/assessing-coverage.html
  - id: org-eligibility
    text: Coverage marks images and functions that are no longer monitored as scan eligibility expired.
    source: https://docs.aws.amazon.com/inspector/latest/user/assessing-coverage.html
  - id: org-events
    text: Member finding events are published to EventBridge in both the delegated administrator and the member account.
    source: https://docs.aws.amazon.com/inspector/latest/user/findings-managing-automating-responses.html
  - id: org-region-aggregation
    text: Security Hub CSPM cross-Region aggregation brings findings from linked Regions into a home Region.
    source: https://docs.aws.amazon.com/securityhub/latest/userguide/finding-aggregation.html
cards:
  - id: inspector-018
    q: A security tooling account must manage Amazon Inspector for an organization. Which account makes that happen?
    a: |-
      The management account, by designating the tooling account as delegated administrator.
      Do it in every Region used, with the same account.
    facts: [org-designate, org-regional]
  - id: inspector-019
    q: The Amazon Inspector delegated administrator is set up in one Region. Are workloads in a second Region scanned and visible?
    a: |-
      Not from that setup. Inspector is Regional.
      Repeat delegation and activation in the second Region.
    trap: true
    facts: [org-regional, org-activate]
  - id: inspector-020
    q: Member accounts must not be able to turn Amazon Inspector scan types off, and new accounts in an OU must get them. What fits?
    a: |-
      An AWS Organizations Inspector policy on the OU.
      Policy-managed scan types cannot be changed from the member or the administrator.
    facts: [org-policies, org-precedence]
  - id: inspector-021
    q: A member account wants its own, longer Amazon Inspector ECR re-scan duration than the rest of the organization. Can it set one?
    a: |-
      No. The delegated administrator sets the re-scan duration.
      It cannot differ between member accounts.
    trap: true
    facts: [org-admin-settings]
  - id: inspector-022
    q: Some Amazon EC2 instances show as unmanaged in Amazon Inspector coverage. What is the usual thing to check for agent-based scanning?
    a: |-
      The SSM Agent and an IAM role that supports Systems Manager.
      Agent-based scanning depends on the instance being managed.
    facts: [org-coverage, org-scan-methods]
  - id: inspector-023
    q: An organization wants one place to see Amazon Inspector findings from several Regions. What adds that?
    a: |-
      Security Hub CSPM with cross-Region aggregation to a home Region.
      Inspector itself works per Region.
    facts: [org-region-aggregation, org-regional]
  - id: inspector-024
    q: A platform account needs to react automatically to Amazon Inspector findings from every member account. Where can one EventBridge rule see them?
    a: |-
      In the delegated administrator account, in each Region.
      Member finding events are published there too.
    facts: [org-events]
---
Running Inspector for many accounts has three decisions: who administers it, how accounts get enrolled, and where the findings are handled.

### How it works

1. The management account designates a delegated administrator, usually a security account, in each Region.
2. The administrator activates existing members and turns on activation for new members. Organizations policies can enforce scan types instead.
3. The administrator holds the organization settings, such as suppression rules, deep inspection paths and re-scan durations.
4. Review coverage to find instances, images and functions that are not being scanned.
5. Act on findings through EventBridge in the administrator account, and aggregate Regions in Security Hub CSPM.

| Enrollment | Fits when | Member control |
|---|---|---|
| Delegated administrator activation | One team manages accounts directly | Cannot deactivate after activation by the administrator |
| Organizations policy | Scan types must be enforced by OU | Cannot change policy-managed types |

### Exam cues

- If the question says every new account must be scanned, think auto-activation or an Organizations policy, because neither needs a manual step per account.
- If the question says members must not disable scanning by policy, think Inspector policy, because it takes precedence.
- If the question says instances are missing from results, think coverage and SSM setup, because unmanaged instances are not scanned by the agent method.

### Remember

- Only the management account names the delegated administrator.
- One delegated administrator account, repeated per Region.
- Agentless scanning uses EBS snapshots.

> **Trap:** Enabling Inspector in one Region does not cover the others.
