---
title: Identity sources, permission sets, and sessions
level: associate
order: 10
facts:
  - id: identity-source
    text: An organization's identity source defines where users and groups are managed; one source can be an Identity Center directory, Active Directory, or an external identity provider.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/manage-your-identity-source.html
  - id: default-directory
    text: The Identity Center directory is the default identity source unless another is selected.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/manage-your-identity-source.html
  - id: saml-sign-in
    text: An external identity provider uses SAML for authentication to the AWS access portal, and Identity Center grants access using its policies.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/manage-your-identity-source-idp.html
  - id: scim-sync
    text: SCIM 2.0 automatically synchronizes user and group information from an external identity provider to Identity Center.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/provision-automatically.html
  - id: saml-not-provisioning
    text: SAML cannot query an identity provider for users and groups; they must be provisioned before assignments.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/manage-your-identity-source-idp.html#provisioning-when-external-idp
  - id: permission-set
    text: A permission set is a template of IAM policies used to assign users or groups access to AWS accounts.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/permissionsetsconcept.html
  - id: role-provisioning
    text: Assigning a permission set creates Identity Center controlled IAM roles in the accounts and attaches the specified policies; modifying the set updates the corresponding policies and roles.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/permissionsetsconcept.html
  - id: policy-types
    text: Permission sets can contain AWS managed, customer managed, and inline policies, plus an AWS managed or customer managed permissions boundary.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/permissionsetsconcept.html
  - id: boundary
    text: A permissions boundary sets the maximum permissions an identity-based policy can grant to a role.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html
  - id: role-selection
    text: A user can have multiple permission sets and choose the least privileged role needed in the access portal.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/permissionsetsconcept.html#get-started-create-permission-set-to-grant-least-privilege-permissions
  - id: account-session
    text: The permission set session duration defaults to one hour and can be set to a maximum of 12 hours.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/permissionsetsconcept.html#get-started-create-permission-set-to-grant-least-privilege-permissions
  - id: portal-session
    text: The access portal session defaults to eight hours and can be configured up to 90 days.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/permissionsetsconcept.html#get-started-create-permission-set-to-grant-least-privilege-permissions
  - id: independent-session
    text: Existing IAM role sessions continue for their configured duration after the original sign-in session ends.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/authconcept.html#iam-role-sessions
  - id: apps
    text: Identity Center assigns users or groups single sign-on access to configured applications; by default no users are assigned.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/manage-your-applications.html
  - id: saml-apps
    text: Identity Center provides single sign-on access to SAML 2.0 applications.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/customermanagedapps-saml2-oauth2.html
  - id: abac
    text: Identity Center can pass selected user attributes as session tags that IAM policies reference with aws:PrincipalTag to compare against resource tags.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/attributesforaccesscontrol.html
  - id: enable-abac
    text: Attributes for access control must be enabled to use attribute-based access control.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/configure-abac.html
  - id: attribute-mapping
    text: Identity Center maps an attribute key to a value from the identity source and passes it as a session tag; the key must match the key used in the policy.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/configure-abac-attributes.html
  - id: department-path
    text: The external identity provider attribute path ${path:enterprise.department} is supported for attributes for access control.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/attributemappingsconcept.html#supportedidpattributes
  - id: mfa-modes
    text: Identity Center supports always-on and context-aware MFA prompts; always-on is the default for users with a registered device.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/mfa-getting-started.html
  - id: context-aware
    text: Context-aware MFA prompts when the sign-in context changes after a user trusts a device.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/mfa-getting-started.html
  - id: external-mfa
    text: An external identity provider manages MFA settings instead of Identity Center.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/mfa-getting-started.html
  - id: instance-types
    text: "The recommended IAM Identity Center organization instance is enabled in the Organizations management account and supports all features, including multi-account access; an account instance serves applications in one account and Region and can be enabled in a standalone account without Organizations."
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/identity-center-instances.html#identity-center-instances-account-types
  - id: customer-policy-match
    text: A customer managed policy referenced by an IAM Identity Center permission set must be created in each target account with the specified name and path.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/permissionsetcustom.html#permissionsetscmpconcept
  - id: customer-policy-content
    text: IAM Identity Center permits customer managed policies to grant different permissions across accounts, though AWS recommends matching them.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/howtocmp.html
  - id: revoke-role-sessions
    text: The IAM Identity Center revocation procedure uses an SCP deny for the user and removes permission set assignments to stop active role access and prevent new role sessions.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/revoke-user-permissions.html
  - id: revoke-portal-sessions
    text: IAM Identity Center can delete a user's active portal sessions, and AWS directs administrators to delete them before disabling user access in the console.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/revoke-user-permissions.html
  - id: mfa-device-types
    text: "IAM Identity Center supports virtual authenticator apps and FIDO2 authenticators, including hardware security keys and built-in device authenticators."
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/mfa-types.html
  - id: predefined-permission-set
    text: "A predefined IAM Identity Center permission set uses one AWS managed policy selected from the job-function or common-permission policies."
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/howtocreatepermissionset.html
  - id: mfa-device-enforcement
    text: "IAM Identity Center can require users without an MFA device to enroll during sign-in, require an email verification code, block sign-in, or allow sign-in without a registered device."
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/how-to-configure-mfa-device-enforcement.html
  - id: sp-metadata
    text: "IAM Identity Center supplies service provider SAML metadata to the external identity provider."
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/how-to-connect-idp.html
  - id: idp-metadata-certificate
    text: "External identity provider metadata uploaded to IAM Identity Center contains a public X.509 certificate used to trust provider messages."
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/how-to-connect-idp.html
  - id: scim-setup
    text: To set up SCIM, you enable automatic provisioning in IAM Identity Center and enter its SCIM endpoint and access token in the identity provider.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/provision-automatically.html
diagrams:
  - id: identity-center-account-access
    title: Sign in and access an account
    width: 800
    height: 190
    nodes:
      - { id: user, label: Workforce user, icon: res-users, x: 30, y: 55, w: 170, h: 86, tone: user }
      - { id: center, label: Identity Center, sub: Access portal, icon: iam-identity-center, x: 315, y: 55, w: 170, h: 86, tone: security }
      - { id: account, label: AWS account, sub: Assigned IAM role, icon: res-organizations-account, x: 600, y: 55, w: 170, h: 86, tone: mgmt }
    edges:
      - { from: user, to: center, step: 1 }
      - { from: center, to: account, step: 2 }
    steps:
      - The user signs in to the access portal.
      - Identity Center obtains a session for the assigned account role.
cards:
  - id: iam-identity-center-001
    q: How do IAM Identity Center permission sets grant access across AWS accounts?
    a: A permission set is a policy template. Assigning it to a user or group creates an IAM role in each assigned account; changes to the set update the roles and policies.
    facts: [permission-set, role-provisioning]
  - id: iam-identity-center-002
    q: "A company wants employees to use an existing external identity provider to sign in to the AWS access portal. How does IAM Identity Center support this?"
    a: "The external identity provider authenticates users through SAML. IAM Identity Center grants access using its policies."
    facts: [saml-sign-in]
  - id: iam-identity-center-003
    q: A workforce needs console and CLI access across many AWS accounts using existing identities. What IAM Identity Center setup should be used?
    a: Connect the identity source and assign permission sets to users or groups in the accounts. Identity Center creates the account roles.
    facts: [identity-source, permission-set, role-provisioning]
  - id: iam-identity-center-004
    q: An external identity provider signs users in to IAM Identity Center, but groups must synchronize automatically. Which protocols serve each purpose?
    a: Use SAML for sign-in and SCIM to synchronize users and groups. SAML alone cannot query the provider for them.
    facts: [saml-sign-in, scim-sync, saml-not-provisioning]
    trap: true
  - id: iam-identity-center-005
    q: A company wants IAM Identity Center access policies to match employees' departments to resource tags. What should it configure?
    a: Enable attributes for access control, map Department to the populated department attribute, and use aws:PrincipalTag in a permission set policy to compare the session tag with the resource tag.
    facts: [enable-abac, attribute-mapping, abac]
  - id: iam-identity-center-006
    q: "A company needs to assign consistent AWS account permissions to groups across multiple accounts. What does IAM Identity Center use?"
    a: "Use permission sets. They define IAM policy templates, and assignments create IAM roles with those policies in the target accounts."
    facts: [permission-set, role-provisioning]
  - id: iam-identity-center-007
    q: Who configures MFA when IAM Identity Center uses an external identity provider?
    a: The external identity provider manages MFA.
    facts: [external-mfa]
  - id: iam-identity-center-008
    q: A company wants IAM Identity Center users to access a SAML business application with single sign-on. What should an administrator do?
    a: Configure the application and assign its users or groups. No users are assigned by default.
    facts: [apps, saml-apps]
  - id: iam-identity-center-009
    q: "A company wants one place to give workforce users access to many AWS accounts. Which IAM Identity Center instance type fits?"
    a: "An organization instance, enabled in the Organizations management account. Account instances cannot manage access to multiple AWS accounts."
    facts: [instance-types]
  - id: iam-identity-center-011
    q: What must be true of a customer managed policy referenced by an IAM Identity Center permission set?
    a: Create the customer managed policy in that account with the name and path specified in the permission set. Identity Center does not create it.
    facts: [customer-policy-match]
  - id: iam-identity-center-012
    q: An administrator wants to cap the maximum permissions that any policy inside an IAM Identity Center permission set can grant to a role. What feature should they attach to the permission set?
    a: "A permissions boundary (AWS managed or customer managed).\nA permission set can contain managed or inline policies plus a permissions boundary that sets the maximum permissions."
    facts: [policy-types, boundary]
  - id: iam-identity-center-013
    q: A user signs out of the IAM Identity Center access portal. Do their active IAM role sessions in AWS accounts end immediately?
    a: No. Existing IAM role sessions continue for their configured duration after the original sign-in session ends.
    trap: true
    facts: [independent-session]
  - id: iam-identity-center-014
    q: "A standalone AWS account needs IAM Identity Center application assignments without joining AWS Organizations. Which instance type fits?"
    a: "An account instance. Organization instances provide organization-wide AWS account access."
    facts: [instance-types]
  - id: iam-identity-center-015
    q: "An IAM Identity Center deployment needs MFA through phone-generated codes or hardware security keys. Which device types are supported?"
    a: "Virtual authenticator apps and FIDO2 authenticators, including security keys and built-in authenticators."
    facts: [mfa-device-types]
  - id: iam-identity-center-016
    q: "An administrator creates a predefined permission set in IAM Identity Center for a standard job function. What supplies its permissions?"
    a: "One selected AWS managed policy from the job-function or common-permission policies."
    facts: [predefined-permission-set]
  - id: iam-identity-center-017
    q: "IAM Identity Center users without an MFA device must enroll before entering the AWS access portal. Which MFA device enforcement choice meets this requirement?"
    a: "Require users to register an MFA device at sign-in. Allowing sign-in without registration is a separate, less restrictive policy choice."
    facts: [mfa-device-enforcement]
  - id: iam-identity-center-018
    q: "What SAML metadata does IAM Identity Center exchange with an external identity provider?"
    a: "Provide the Identity Center service provider metadata to the provider and upload the provider metadata, including its public certificate, to Identity Center."
    facts: [sp-metadata, idp-metadata-certificate]
  - id: iam-identity-center-058
    q: "An administrator turns on automatic provisioning (SCIM) in IAM Identity Center. Which two values must be entered in the external identity provider?"
    a: "The SCIM endpoint and the access token of IAM Identity Center.\nThe provider then sends its users and groups to IAM Identity Center."
    facts: [scim-setup, scim-sync]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [iam-identity-center-012, iam-identity-center-013]
---

IAM Identity Center gives workforce users single sign-on access to assigned AWS accounts and applications. A single sign-on lets users sign in once and reach their assigned resources.

### How it works

1. Choose an identity source where users and groups are managed. The default is the Identity Center directory.
2. With an external provider, Security Assertion Markup Language (SAML) handles sign-in. Provision users and groups before assigning access, either manually or automatically with System for Cross-domain Identity Management (SCIM).
3. Assign a permission set, a template of IAM policies, to a user or group in each required account. Identity Center creates the account roles and updates them when the set changes. A permissions boundary sets the maximum permissions an identity-based policy can grant a role.
4. Users sign in to the access portal and choose an assigned account role or application. For attribute-based access control (ABAC), enable attributes for access control, select user attributes, and write a policy comparing session tags, attributes attached to a session, with resource tags.

| Identity source | Where identities are managed |
| --- | --- |
| Identity Center directory | In Identity Center |
| Active Directory | In an on-premises or AWS managed directory |
| External identity provider | In the external provider |

### Exam cues

- If the question says connect an external SAML identity provider, think exchange metadata, because each side needs the other side’s configuration and Identity Center trusts the provider certificate.

- If the question says an IAM Identity Center customer managed policy is missing in a target account, think create it with the specified name and path, because Identity Center does not create it.
- If the question says revoke an active IAM Identity Center user, think deny active role sessions, remove assignments and delete portal sessions, because disabling the user alone does not end all active access.
- If the question says corporate users need access to many accounts, think permission sets and group assignments, because Identity Center creates roles in the assigned accounts.
- If the question says synchronize users from an external provider, think SCIM, because SAML sign-in does not query the provider for users and groups.
- If the question says department must match a resource tag, think attributes for access control and `aws:PrincipalTag`, because Identity Center passes selected attributes as session tags. Enable the feature and map the Department key to the populated `${path:enterprise.department}` attribute from an external provider.
- If the question says staff need a SAML business application, think application assignment, because no users are assigned by default.
- If the question says multi-factor authentication (MFA) should prompt on changed sign-in context, think context-aware MFA, because a trusted device is checked against the sign-in context. With an external provider, configure MFA at that provider.

### Remember

- For users without an MFA device, the enforcement policy can require enrollment, require an email code, block access, or allow sign-in.

- A standalone account can enable an account instance for application access without Organizations.
- Predefined permission sets use a single AWS managed policy.
- Supported MFA devices include virtual authenticator apps and FIDO2 security keys or built-in authenticators.

- One identity source per organization. The Identity Center directory is the default.
- Permission sets can use AWS managed, customer managed, or inline policies and a managed policy as a permissions boundary.
- Account sessions default to one hour and can last up to 12 hours. Portal sessions default to eight hours and can last up to 90 days.
- Always-on MFA is the default for users with a registered MFA device.

> **Trap:** Signing out of the portal does not immediately end an existing account role session. It continues until its configured duration expires.
