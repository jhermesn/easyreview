---
title: Service control policies
level: associate
order: 20
facts:
  - id: organizations-scp-path
    text: For an action to be allowed, an SCP Allow is required along the full path to the target account, including the root and each OU.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_evaluation.html#how_scps_allow
  - id: organizations-scp-deny
    text: An explicit SCP Deny at any point on the account path overrides allows at other levels.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_evaluation.html#how_scps_deny
  - id: organizations-scp-full
    text: Organizations attaches FullAWSAccess to the root, OUs, and accounts by default to allow
      actions through SCP evaluation.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_evaluation.html#strategy_using_scps
  - id: organizations-scp-remove
    text: Removing FullAWSAccess without another Allow at that level blocks actions for affected member
      principals.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html
  - id: organizations-scp-denylist
    text: A deny-list SCP strategy retains FullAWSAccess or another Allow policy and adds Deny
      restrictions.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_examples.html
  - id: organizations-scp-allowlist
    text: An allow-list SCP strategy replaces broad allows with selected actions; lower levels cannot
      broaden an ancestor ceiling.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_evaluation.html#strategy_using_scps
  - id: organizations-scp-iam
    text: AdministratorAccess cannot override a missing SCP Allow or an explicit SCP Deny.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html
  - id: organizations-scp-member-root
    text: SCPs restrict member-account root users subject to the documented root-task exceptions.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html#scp-effects-on-permissions
  - id: organizations-scp-management
    text: SCPs do not restrict the management account, but delegated administrator member accounts
      remain subject to them.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html#scp-effects-on-permissions
  - id: organizations-scp-linked
    text: SCPs do not restrict service-linked roles.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html#scp-effects-on-permissions
  - id: organizations-scp-exceptions
    text: SCP exceptions include root-user Enterprise Support enrollment and CloudFront trusted-signer
      functionality.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html#not-restricted-by-scp
  - id: organizations-scp-external
    text: SCPs on a resource-owning member account do not restrict principals in accounts outside that
      organization.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html#scp-effects-on-permissions
  - id: organizations-scp-config
    text: An SCP can deny config:DeleteConfigurationRecorder, config:DeleteDeliveryChannel,
      config:PutConfigurationRecorder, config:PutDeliveryChannel, and
      config:StopConfigurationRecorder.
    source: https://docs.aws.amazon.com/controltower/latest/controlreference/mandatory-controls.html
  - id: organizations-scp-selective
    text: SCP statements can use conditions to deny selected actions; existing permissions still govern the other actions.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_syntax.html
  - id: organizations-scp-testing
    text: AWS recommends testing SCP impact on a limited set of accounts before broad attachment at the
      root.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_examples.html
  - id: organizations-scp-principal
    text: A principal is an identity that can make AWS requests, such as a user, role, or service.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
  - id: organizations-scp-config-recorder
    text: A Config recorder captures resource configurations, and its delivery channel selects
      destinations for recorded data.
    source: https://docs.aws.amazon.com/config/latest/developerguide/update-dc-console.html
  - id: organizations-scp-region-scope
    text: A policy that denies actions when aws:RequestedRegion is outside an allowed list, with NotAction exceptions for global services, limits where requests go, not which services can be used inside the allowed Regions.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_examples_aws_deny-requested-region.html#reference_policies_examples_aws_deny-requested-region
  - id: organizations-scp-transport-leave
    text: An organization administrator can apply a policy that removes organizations:LeaveOrganization from member accounts, which stops them from leaving the organization.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts_leave-as-member.html#orgs_manage_accounts_leave-as-member-steps
  - id: organizations-scp-secure-transport
    text: The aws:SecureTransport condition key is true or false depending on whether the request used TLS, so a policy can deny requests where it is false.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-securetransport
  - id: organizations-scp-request-tag
    text: "An SCP can deny a create action such as ec2:RunInstances when a required tag is missing from the request, using a Null condition on aws:RequestTag/<key>."
    source: https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/implementing-and-enforcing-tagging.html
  - id: root-credentials-scp
    text: "An SCP can restrict a member account root user even when that account has root credentials enabled."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html
  - id: tag-iac-hook
    text: "To enforce required tag keys through CloudFormation, configure the tag policy and activate the tagging compliance hook in each relevant account and Region."
    source: https://docs.aws.amazon.com/organizations/latest/userguide/enforce-required-tag-keys-iac.html
diagrams:
  - id: organizations-scp-path
    title: Every level must permit the action
    width: 800
    height: 250
    nodes:
      - id: root
        label: Root SCP
        icon: organizations
        x: 30
        y: 85
        w: 180
        h: 86
        tone: mgmt
        sub: Allow required
      - id: ou
        label: OU SCP
        icon: organizations
        x: 310
        y: 85
        w: 180
        h: 86
        tone: mgmt
        sub: Allow required
      - id: account
        label: Account SCP
        icon: res-organizations-account
        x: 590
        y: 85
        w: 180
        h: 86
        tone: mgmt
        sub: Allow required
    edges:
      - from: root
        to: ou
        step: 1
      - from: ou
        to: account
        step: 2
    steps:
      - The root and every parent OU must allow the action. An applicable explicit Deny blocks it.
      - The account must also allow the action through its SCPs; IAM still needs to grant access.
cards:
  - id: organizations-002
    q: How are SCP permissions evaluated through nested AWS Organizations OUs?
    a: The action needs an Allow at every level from root through the OUs to the account. An explicit
      Deny anywhere on that path wins.
    facts:
      - organizations-scp-path
      - organizations-scp-deny
  - id: organizations-003
    q: An AWS Organizations administrator removes FullAWSAccess from the root and leaves only a
      deny-only SCP there. What happens?
    a: Affected member principals lose the Allow at the root, blocking their actions. Keep FullAWSAccess
      for a deny-list strategy or replace it with suitable explicit allows.
    trap: true
    facts:
      - organizations-scp-full
      - organizations-scp-remove
      - organizations-scp-denylist
  - id: organizations-004
    q: A member-account administrator has AdministratorAccess but an operation is blocked by an AWS
      Organizations SCP. Can IAM override it?
    a: No. The SCP ceiling still applies. Inspect every level on the account path for a missing Allow or
      explicit Deny.
    trap: true
    facts:
      - organizations-scp-iam
      - organizations-scp-path
      - organizations-scp-deny
  - id: organizations-005
    q: Can an SCP restrict the root user, users, or roles in the AWS Organizations management account?
    a: No. The management account is outside SCP restrictions. Delegated administrator member accounts
      remain restricted.
    trap: true
    facts:
      - organizations-scp-management
  - id: organizations-006
    q: Which AWS Organizations principals and tasks are exempt from SCP restrictions?
    a: The management account and service-linked roles are exempt. Some root-only tasks, including
      Enterprise Support enrollment and CloudFront trusted-signer functionality, are also
      exceptions. Member root users are otherwise restricted.
    facts:
      - organizations-scp-management
      - organizations-scp-linked
      - organizations-scp-exceptions
      - organizations-scp-member-root
  - id: organizations-022
    q: An AWS Organizations team must preserve baseline Config recording while leaving unrelated Config
      administration available. What SCP approach fits?
    a: Deny the recorder/channel modification, deletion, and stop actions that must be protected, with
      any required administrative exceptions. Avoid denying all Config actions.
    facts:
      - organizations-scp-config
      - organizations-scp-selective
  - id: organizations-023
    q: An AWS Organizations OU allow-list excludes an action, but the account-level SCP allows it. Is
      that sufficient?
    a: No. A lower-level allow cannot broaden an ancestor ceiling. The action needs an Allow at every
      level and no applicable explicit Deny.
    trap: true
    facts:
      - organizations-scp-allowlist
      - organizations-scp-path
      - organizations-scp-deny
  - id: organizations-043
    q: An AWS Organizations SCP denies actions outside approved Regions, but unapproved services still run inside those Regions. Why?
    a: A Region deny only blocks calls outside the approved Regions. Add a separate service restriction if only specified services should run inside those Regions.
    facts: [organizations-scp-region-scope]
  - id: organizations-044
    q: How can an AWS Organizations SCP block unencrypted transport and stop member accounts from leaving the organization?
    a: Deny actions when `aws:SecureTransport` is false, and deny `organizations:LeaveOrganization`.
    facts: [organizations-scp-transport-leave, organizations-scp-secure-transport]
  - id: organizations-045
    q: How can an AWS Organizations SCP block creation of supported resources that lack a required tag key?
    a: Deny the creation action when `aws:RequestTag` for that required key is absent using a `Null` condition.
    facts: [organizations-scp-request-tag]
  - id: organizations-050
    q: "How can AWS Organizations enforce required tag keys in CloudFormation deployments?"
    a: "Define required keys in the tag policy and activate the tagging compliance hook in each relevant account and Region. Configure fail mode to block noncompliant deployments."
    facts: [tag-iac-hook]
  - id: organizations-051
    q: "Can an AWS Organizations SCP restrict a member account root user whose credentials are still enabled?"
    a: "Yes. An SCP can restrict root user actions without removing those credentials."
    facts: [root-credentials-scp, organizations-scp-member-root]
---

A service control policy (SCP) is an organization-wide permissions limit for member-account identities. A principal is the identity making a request, such as a user or role. Passing SCP evaluation only leaves an action eligible; access still needs the appropriate IAM or resource policy.

### How it works

1. Enable all features and the SCP policy type. Attach policies to the root, OUs, or accounts.
2. Follow the account's path from the root. An action needs an `Allow` at every level, including the account. Any applicable explicit `Deny` wins.
3. Choose a policy strategy. A deny list retains `FullAWSAccess` or another suitable allow policy and adds restrictions. An allow list replaces broad allows with selected actions. A child cannot restore what an ancestor excludes.
4. Evaluate permissions inside that ceiling. Even `AdministratorAccess` cannot override an SCP restriction. Member-account root users and delegated administrators remain subject to SCPs, apart from documented exceptions.
5. Test restrictions on a limited set of accounts before widening their attachment.

For Config protection, deny selected baseline changes: `config:DeleteConfigurationRecorder`, `config:DeleteDeliveryChannel`, `config:PutConfigurationRecorder`, `config:PutDeliveryChannel`, and `config:StopConfigurationRecorder`. A recorder captures resource configurations; a delivery channel sends them to configured destinations. Conditions can preserve required administrative exceptions. Unrelated Config actions remain subject to their existing permissions.

Common SCP guardrails also deny `organizations:LeaveOrganization` so member accounts cannot leave, deny requests when `aws:SecureTransport` is false, and deny resource creation when `aws:RequestTag` for a required key is null. A Region-deny SCP still leaves all permitted services available inside the allowed Regions unless a separate service restriction limits them.

### Exam cues

- If the question says CloudFormation must enforce required tag keys, think the configured tagging compliance hook, because a tag policy alone does not activate it.
- If the question says restrict member account root actions without removing credentials, think an SCP, because its restrictions apply while those credentials remain enabled.
- If the question says an IAM administrator is denied by an SCP, think the entire policy path, because IAM cannot override the ceiling.
- If the question says a deny-only SCP replaces `FullAWSAccess`, think missing Allow, because a Deny statement does not supply the required Allow.
- If the question says protect baseline Config without blocking all administration, think selected action denies, because SCPs can restrict specific operations.
- If the question says a Region-deny SCP must also limit which services run in allowed Regions, think a separate service restriction, because the Region condition alone leaves services unrestricted there.
- If the question says block resource creation when a required tag key is missing, think an SCP with `aws:RequestTag` and a `Null` condition, because the SCP evaluates the creation request.

### Remember

- SCPs grant no permissions.
- The management account and service-linked roles are exempt.
- Member-account root users are restricted, with documented exceptions such as Enterprise Support enrollment and CloudFront trusted-signer functions.
- An SCP does not restrict external principals simply because they access a resource in your member account.

> **Trap:** A delegated administrator is still a member account. Delegation does not exempt it from SCPs.
