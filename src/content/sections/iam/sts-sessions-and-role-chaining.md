---
title: STS sessions and role chaining
level: associate
order: 60
revised:
  - date: 2026-11-23
    note: The temporary credential card now tests Regional endpoint selection.
    cards: [iam-045]
facts:
  - id: sts-credential-parts
    text: STS temporary credentials contain an access key ID, secret access key and session token.
    source: https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html#API_AssumeRole
  - id: session-expiration
    text: STS temporary credentials have an expiration time and must be replaced for continued access.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp.html
  - id: assumerole-default
    text: AssumeRole defaults DurationSeconds to 3600 seconds, or one hour.
    source: https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html#API_AssumeRole_RequestParameters
  - id: assumerole-range
    text: AssumeRole accepts at least 900 seconds and at most the role configured maximum; the maximum setting
      ranges from one to twelve hours.
    source: https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html#API_AssumeRole_RequestParameters
  - id: chaining-definition
    text: Role chaining means using credentials from one role to assume another.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html#iam-term-role-chaining
  - id: chaining-limit
    text: A chained CLI or API role session is limited to one hour; requesting DurationSeconds greater than 3600
      fails.
    source: https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html#API_AssumeRole_RequestParameters
  - id: role-not-combined
    text: An assumed session uses the role permissions rather than a combination with the caller original
      permissions.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies-cross-account-resource-access.html#access_policies-cross-account-resource-access
  - id: regional-endpoints
    text: STS has Regional endpoints; a client can choose another Regional endpoint if it cannot reach the
      original.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_request.html#using_sts_regions
  - id: sts-regional-design
    text: "AWS recommends STS Regional endpoints to shorten request latency and align endpoint dependencies with the workload's Region for better failure isolation."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_enable-regions.html
  - id: issued-session-permissions
    text: "Changing an IAM role permissions policy affects temporary credentials that the role issued earlier; an explicit deny can block their access before expiration."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_control-access_disable-perms.html#deny-access-to-all-sessions
  - id: mfa-session-token
    text: GetSessionToken with MFA returns user temporary credentials with MFA authentication information.
    source: https://docs.aws.amazon.com/STS/latest/APIReference/API_GetSessionToken.html#API_GetSessionToken
  - id: mfa-age
    text: aws:MultiFactorAuthAge measures seconds since MFA authentication and is available only for temporary
      credentials created with MFA.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-multifactorauthage
  - id: decode-authorization
    text: "STS DecodeAuthorizationMessage decodes supported encoded authorization failure details when the caller has sts:DecodeAuthorizationMessage permission."
    source: https://docs.aws.amazon.com/STS/latest/APIReference/API_DecodeAuthorizationMessage.html
  - id: federation-mfa
    text: "STS GetFederationToken issues federated credentials but does not support MFA-protected API access."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa_configure-api-require.html
  - id: session-token-identity
    text: "STS GetSessionToken issues temporary credentials for an IAM user or root user without assuming a role."
    source: https://docs.aws.amazon.com/STS/latest/APIReference/API_GetSessionToken.html
  - id: session-token-duration
    text: "GetSessionToken credentials last 12 hours by default and up to 36 hours for an IAM user. For the root user they last at most one hour."
    source: https://docs.aws.amazon.com/STS/latest/APIReference/API_GetSessionToken.html
cards:
  - id: iam-014
    q: A pipeline uses role A credentials to assume role B and requests a four-hour STS session. What happens?
    a: AssumeRole fails. Role chaining limits that API session to one hour, regardless of the target role maximum.
    trap: true
    facts:
      - chaining-definition
      - chaining-limit
  - id: iam-044
    q: An IAM user calls AssumeRole for a role with a twelve-hour maximum but omits DurationSeconds. How long is
      the requested session?
    a: One hour. The configured maximum is a ceiling; the default DurationSeconds is 3600.
    trap: true
    facts:
      - assumerole-default
      - assumerole-range
  - id: iam-045
    q: "What can an AWS STS client do if it cannot reach its original Regional endpoint?"
    a: "Choose another Regional endpoint."
    facts: [regional-endpoints]
  - id: iam-172
    q: "An application requests AWS STS credentials for a workload in one Region. Which endpoint design reduces latency and limits dependencies across Regions?"
    a: "Use the workload's Regional STS endpoint. AWS recommends Regional endpoints for lower latency and Regional failure isolation."
    facts: [sts-regional-design]
  - id: iam-173
    q: "An AWS STS role session has not expired when an administrator adds a deny-all permissions policy to the IAM role. Can the previously issued credentials keep using the old permissions?"
    a: "No. Policy updates affect existing role sessions too. The deny blocks their access once the policy update takes effect."
    facts: [issued-session-permissions]
  - id: iam-050
    q: An IAM user needs temporary credentials carrying MFA information while retaining user permissions. Which
      STS operation fits?
    a: GetSessionToken with MFA information.
    facts:
      - mfa-session-token
  - id: iam-051
    q: What does the IAM condition key aws:MultiFactorAuthAge measure?
    a: Seconds since MFA authentication for temporary credentials created with MFA.
    facts:
      - mfa-age
  - id: iam-184
    q: "How can a caller inspect a supported encoded AWS authorization failure?"
    a: "Call STS DecodeAuthorizationMessage with sts:DecodeAuthorizationMessage permission."
    facts: [decode-authorization]
  - id: iam-185
    q: "Can STS GetFederationToken credentials satisfy MFA-protected API access?"
    a: "No. GetFederationToken does not support MFA-protected API access."
    facts: [federation-mfa]
  - id: iam-186
    q: "Which identity receives STS GetSessionToken credentials?"
    a: "The calling IAM user or root user; the operation does not assume a role."
    facts: [session-token-identity]
  - id: iam-237
    q: "A script of an IAM user must run for 24 hours on one set of AWS STS credentials. Can `AssumeRole` provide them?"
    a: "No. An `AssumeRole` session lasts 12 hours at most.\n`GetSessionToken` gives an IAM user up to 36 hours, without assuming a role."
    trap: true
    facts: [assumerole-range, session-token-duration, session-token-identity]
---

AWS Security Token Service (STS) issues temporary credentials for a session. Role chaining is the use of an existing role session to assume another role. Each session acts with its selected role permissions.

### How it works

1. Call `AssumeRole` with the target role and optional `DurationSeconds`. STS returns an access key ID, secret access key, session token and expiration time.
2. Use that credential set for requests during the session. Retrieve replacement credentials before they expire to keep working.
3. If those role credentials call `AssumeRole` again, the new session is chained and has a one-hour maximum.
4. Request credentials through a Regional STS endpoint to reduce latency and align endpoint dependencies with the workload's Region.
5. An IAM user who needs temporary credentials that carry MFA information, while keeping the user's own permissions, calls `GetSessionToken` with the MFA code. Policies can test `aws:MultiFactorAuthAge`, the seconds since MFA authentication, which exists only for temporary credentials created with MFA.

### Exam cues

- If the question says inspect an encoded authorization failure, think STS `DecodeAuthorizationMessage`, because callers with the required permission can decode supported messages.
- If the question says federated credentials need MFA-protected API access, think a different credential flow, because `GetFederationToken` does not support MFA for that access.
- If the question says an IAM or root user needs temporary credentials without a role, think `GetSessionToken`, because it issues credentials for the calling user.
- If the question says a chained role requests four hours, think failed assumption, because a chained API session cannot exceed one hour.
- If the question says a role has a twelve-hour maximum but no duration was requested, think one-hour session, because the default is separate from the ceiling.
- If the question says an IAM user needs temporary credentials that prove MFA, think `GetSessionToken` with the MFA code, because it returns user credentials carrying MFA information.

### Remember

- Existing role sessions are subject to updated permissions policies; their permissions are not frozen when credentials are issued.
- `AssumeRole` defaults to 3,600 seconds; its minimum request is 900 seconds.
- The role maximum setting can range from one to twelve hours.
- A chained request above 3,600 seconds fails.
- STS offers Regional endpoints; clients can choose an alternative if the original cannot be reached.
- `aws:MultiFactorAuthAge` counts seconds since MFA and is present only in MFA-created temporary credentials.
- `GetSessionToken`: 12 hours by default, 36 hours at most for an IAM user, one hour for the root user.

> **Trap:** Raising the target role maximum does not raise the role-chaining limit.
