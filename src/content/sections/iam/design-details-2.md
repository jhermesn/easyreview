---
title: "PLACEHOLDER iam/design-details-2"
level: associate
order: 170
facts:
  - id: iam-paths
    text: Optional IAM paths organize users, groups, roles, and customer managed policies in a folder-like hierarchy and become part of their ARNs.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html
  - id: region-deny
    text: A Deny using aws:RequestedRegion can restrict endpoint Regions; NotAction exempts listed global-service
      actions from that deny.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_examples_aws_deny-requested-region.html#reference_policies_examples_aws_deny-requested-region
  - id: notaction-no-grant
    text: A Deny statement with NotAction does not grant the excluded actions.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_examples_aws_deny-requested-region.html#reference_policies_examples_aws_deny-requested-region
  - id: home-role-limit
    text: The aws:username variable is unavailable for IAM role requests, so that user home-directory example does
      not work unchanged for roles.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_examples_s3_home-directory-console.html#reference_policies_examples_s3_home-directory-console
  - id: abac-session-tags
    text: SAML and OIDC providers can pass identity attributes as STS session tags.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_session-tags.html#id_session-tags_operations
  - id: saml-flow
    text: A SAML identity provider authenticates a user and issues an assertion; AssumeRoleWithSAML exchanges it
      for temporary role credentials.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_saml.html#CreatingSAML-configuring
  - id: saml-no-aws-keys
    text: AssumeRoleWithSAML does not require AWS credentials to authenticate the call.
    source: https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRoleWithSAML.html#API_AssumeRoleWithSAML
  - id: oidc-flow
    text: OIDC federation exchanges an identity-provider token for temporary role credentials using
      AssumeRoleWithWebIdentity.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_oidc.html#id_roles_providers_oidc
  - id: oidc-no-aws-keys
    text: AssumeRoleWithWebIdentity does not require the caller to possess AWS security credentials.
    source: https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRoleWithWebIdentity.html#API_AssumeRoleWithWebIdentity
  - id: federation-broker
    text: GetFederationToken supports a custom broker using an IAM user long-term credentials.
    source: https://docs.aws.amazon.com/STS/latest/APIReference/API_GetFederationToken.html#API_GetFederationToken
  - id: sessiontoken-user
    text: GetSessionToken returns credentials based on the calling user permissions and can include MFA
      authentication information.
    source: https://docs.aws.amazon.com/STS/latest/APIReference/API_GetSessionToken.html#API_GetSessionToken
  - id: saml-console-entry
    text: "For SAML console federation, the browser posts the identity provider assertion to the AWS sign-in endpoint, which obtains temporary role credentials and redirects the browser through a console sign-in URL."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_enable-console-saml.html#enable-console-saml-overview
cards:
  - id: iam-145
    q: How can an organization group IAM roles by department or workload inside their ARNs?
    a: Assign an optional IAM path when creating the roles. Paths form a hierarchy inside the ARN and can be referenced in policies.
    facts: [iam-paths]
  - id: iam-035
    q: A Region deny policy blocks IAM administration through its global endpoint. What should the author review?
    a: Use NotAction exceptions for the required global-service actions in the aws:RequestedRegion deny. Separate
      policies must still allow those actions.
    facts:
      - region-deny
      - notaction-no-grant
  - id: iam-058
    q: An S3 home-directory IAM policy uses ${aws:username}. Can a federated IAM role use that policy unchanged?
    a: No. aws:username is unavailable for role requests. Use suitable role or session attributes in a policy
      designed for that principal.
    trap: true
    facts:
      - home-role-limit
      - abac-session-tags
  - id: iam-015
    q: Which STS operation fits a SAML assertion, an OIDC token, a custom IAM-user broker, or an IAM user needing
      MFA credentials?
    a: "SAML: AssumeRoleWithSAML. OIDC: AssumeRoleWithWebIdentity. Custom IAM-user broker: GetFederationToken.
      User MFA credentials: GetSessionToken. The SAML and OIDC calls authenticate with provider evidence
      without AWS access keys."
    facts:
      - saml-flow
      - saml-no-aws-keys
      - oidc-flow
      - oidc-no-aws-keys
      - federation-broker
      - sessiontoken-user
  - id: iam-122
    q: "Employees authenticate through a SAML identity provider and need the AWS Management Console. Which endpoint receives the assertion and opens their role session?"
    a: "The AWS sign-in endpoint. It requests temporary role credentials for the user and redirects the browser to the console using a sign-in URL."
    facts: [saml-console-entry]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
