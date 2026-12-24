---
title: SAML and OIDC federation
level: associate
order: 70
facts:
  - id: adfs-saml
    text: "Microsoft Active Directory Federation Services can act as a SAML 2.0 identity provider for AWS federation."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_saml.html#CreatingSAML-configuring-IdP
  - id: federation-purpose
    text: Federation lets externally authenticated identities access AWS through roles without creating an IAM
      user for each identity.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_saml.html#id_roles_providers_saml
  - id: oidc-flow
    text: OIDC federation exchanges an identity-provider token for temporary role credentials using
      AssumeRoleWithWebIdentity.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_oidc.html#id_roles_providers_oidc
  - id: oidc-no-aws-keys
    text: AssumeRoleWithWebIdentity does not require the caller to possess AWS security credentials.
    source: https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRoleWithWebIdentity.html#API_AssumeRoleWithWebIdentity
  - id: oidc-trust
    text: A GitHub OIDC role trust policy names the IAM provider and restricts aud to sts.amazonaws.com and sub to
      approved repositories or branches.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-idp_oidc.html#idp_oidc_Create_GitHub
  - id: oidc-sub-required
    text: IAM rejects creation or update of a GitHub trust policy if token.actions.githubusercontent.com:sub is
      absent, null, or solely a wildcard.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-idp_oidc.html#idp_oidc_Create_GitHub
  - id: cognito-credentials
    text: Cognito identity pools issue temporary AWS credentials for authenticated or guest application users with
      access defined by IAM roles.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-identity.html#cognito-identity
  - id: saml-provider-config
    text: For direct IAM SAML federation, upload provider metadata into IAM and create a role that trusts that
      provider with suitable permissions.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_saml.html#CreatingSAML-configuring
  - id: oidc-claims
    text: In OIDC trust, aud identifies the intended audience and sub identifies the subject represented by the
      token.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-idp_oidc.html#idp_oidc_Prerequisites
  - id: workforce-access
    text: AWS recommends IAM Identity Center for centrally managing human access to multiple accounts.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html#id_credentials_mfa
  - id: identity-broker
    text: "If an identity store is not compatible with SAML 2.0, a custom identity broker application can authenticate users, request temporary credentials from AWS STS and hand them to the users."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_federated-users.html#id_roles_common-scenarios_federated-users-idbroker
  - id: saml-duration
    text: "AssumeRoleWithSAML defaults to a one-hour session; a requested duration starts at 15 minutes and is bounded by the role maximum and the assertion session limit."
    source: https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRoleWithSAML.html#API_AssumeRoleWithSAML_RequestParameters
  - id: federated-prefix
    text: "An S3 identity-based policy can use ${aws:userid}, which resolves to role-id:RoleSessionName for the federated role principal, to scope access to that principal's home prefix."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_examples_s3_federated-home-directory-console.html
  - id: saml-console-flow
    text: For console access, the browser posts the SAML assertion to the AWS sign-in endpoint, which calls AssumeRoleWithSAML for the user; when the assertion maps several roles, the user picks one.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_enable-console-saml.html
  - id: federated-passwords
    text: "When an external identity provider or Active Directory is the identity source, that system defines and enforces the password rules of the users, not IAM Identity Center."
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/password-requirements.html
cards:
  - id: iam-134
    q: "How can Microsoft Active Directory Federation Services provide federated AWS access?"
    a: "Use AD FS as a SAML 2.0 identity provider."
    facts: [adfs-saml]
  - id: iam-016
    q: A GitHub Actions job needs AWS access without stored access keys and only from an approved repository
      branch. What should the team configure?
    a: An IAM OIDC provider and role trust restricted by audience and subject, then AssumeRoleWithWebIdentity. For
      GitHub, use aud sts.amazonaws.com and sub for the approved repository and branch.
    trap: true
    facts:
      - oidc-flow
      - oidc-no-aws-keys
      - oidc-trust
  - id: iam-024
    q: "Does an AWS STS AssumeRoleWithWebIdentity caller need existing AWS security credentials?"
    a: "No. The caller does not need AWS security credentials."
    facts: [oidc-no-aws-keys]
  - id: iam-054
    q: An application needs limited AWS access for both signed-in users and guests. Which federation component
      supplies the credentials?
    a: A Cognito identity pool. It issues temporary AWS credentials governed by IAM roles for authenticated and
      guest identities.
    facts:
      - cognito-credentials
  - id: iam-108
    q: "An on-premises LDAP directory does not support SAML, and users must still get access to AWS without IAM users. What pattern fits?"
    a: "A custom identity broker that authenticates users against LDAP and requests short-lived credentials from AWS STS for them."
    facts: [identity-broker]
  - id: iam-238
    q: "Employees sign in to AWS through an external identity provider. Security changes the IAM account password policy to require longer passwords, and nothing changes for them. Why?"
    a: "The identity provider sets and enforces the password rules of its users.\nThe IAM account password policy is for the passwords of IAM users, so change the rule in the identity provider."
    trap: true
    facts: [federated-passwords]
diagrams:
  - id: iam-federation-exchange
    title: Provider evidence becomes AWS role credentials
    width: 820
    height: 230
    nodes:
      - id: provider
        label: Identity provider
        icon: res-users
        x: 20
        y: 90
        w: 180
        h: 72
        tone: user
        info: The provider authenticates the identity and issues a SAML assertion or OIDC token.
      - id: sts
        label: AWS STS
        icon: res-identity-access-management-aws-sts
        x: 320
        y: 90
        w: 180
        h: 72
        tone: security
        info: AssumeRoleWithSAML or AssumeRoleWithWebIdentity checks the role trust.
      - id: resource
        label: S3 bucket
        icon: res-simple-storage-service-bucket
        x: 630
        y: 90
        w: 170
        h: 72
        tone: storage
        info: Requests use temporary role credentials and are subject to role permissions.
    edges:
      - from: provider
        to: sts
        step: 1
        label: evidence
      - from: sts
        to: resource
        step: 2
        label: role credentials
    steps:
      - Exchange provider evidence through the matching STS operation.
      - The application uses the returned role credentials to access permitted AWS resources.
  - id: iam-saml-console-entry
    title: SAML sign-in to the console
    width: 820
    height: 180
    nodes:
      - { id: browser, label: Browser, sub: IdP assertion, icon: res-client, x: 20, y: 45, w: 180, h: 86, tone: user }
      - { id: signin, label: AWS sign-in, sub: Requests STS credentials, icon: res-identity-access-management-aws-sts, x: 310, y: 45, w: 200, h: 86, tone: security }
      - { id: console, label: AWS console, x: 620, y: 52, w: 180, h: 72, tone: neutral }
    edges:
      - { from: browser, to: signin, step: 1 }
      - { from: signin, to: console, step: 2 }
    steps:
      - The browser posts the identity provider's SAML assertion to AWS sign-in.
      - AWS sign-in obtains temporary role credentials and redirects the browser to the console.
revised:
  - date: 2026-11-23
    note: The OIDC federation card now tests whether existing AWS credentials are required.
    cards: [iam-024]
---

Federation lets externally authenticated identities access AWS through roles without creating an IAM user for each identity. OpenID Connect (OIDC) trust can check token claims such as the audience and subject.

### How it works

1. Configure the provider and a role trust policy. For direct IAM SAML federation, upload the provider metadata into IAM and create the trusted role with its permissions.
2. For console access, the browser posts the SAML assertion to the AWS sign-in endpoint, which calls `AssumeRoleWithSAML` for the user.
3. Exchange an OIDC provider token for temporary role credentials through `AssumeRoleWithWebIdentity`. The caller does not need AWS security credentials.
4. Restrict OIDC trust to the provider and appropriate claims, the fields in the token. `aud` is its intended audience; `sub` is its subject. For GitHub Actions, restrict `aud` to `sts.amazonaws.com` and `sub` to approved repositories or branches.
5. For application users, including guests, a Cognito identity pool can provide credentials controlled by IAM roles. If an identity store does not support SAML, a custom identity broker can authenticate users and request temporary credentials from AWS STS.

### Exam cues

- If the question says a federated session needs its own S3 home prefix, think the aws:userid policy variable, because it scopes the resource path to that session identity.
- If the question says federate an Active Directory Federation Services sign-in to AWS, think SAML federation, because AD FS can act as the identity provider.
- If the question says external CI needs access without stored AWS keys, think OIDC role federation, because its token can be exchanged for temporary credentials.
- If the question says externally authenticated identities need AWS access without individual IAM users, think federation, because roles let those identities access AWS.
- If the question says mobile or web users include guests who need limited AWS access, think Cognito identity pool, because it supplies role-controlled temporary AWS credentials.

### Remember

- For centrally managed workforce access to multiple accounts, consider IAM Identity Center.
- IAM rejects GitHub trust policies whose `token.actions.githubusercontent.com:sub` is absent, null or solely a wildcard.
- Federated users have no IAM password: set password rules in the identity provider.

> **Trap:** A shared OIDC provider alone does not restrict access to your repository. Scope the audience and subject.
