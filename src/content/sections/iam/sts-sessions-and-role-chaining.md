---
title: STS sessions and role chaining
level: associate
order: 60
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
  - id: transitive-tags
    text: Session tags marked transitive persist through role chaining; ordinary session tags do not pass
      automatically.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_session-tags.html#id_session-tags_role-chaining
  - id: source-identity
    text: A source identity set on a role session persists through chaining and appears in CloudTrail activity; it
      cannot be changed after it is set.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-sourceidentity
  - id: revoke-sessions
    text: To revoke active temporary role sessions when credentials are compromised, attach an explicit Deny policy matching aws:TokenIssueTime earlier than a selected timestamp.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_revoke-sessions.html
  - id: sts-region-token-compatibility
    text: "AWS STS Regional endpoints issue tokens usable in every AWS Region; for the global endpoint, version 1 tokens exclude opt-in Regions while version 2 tokens cover all Regions."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_enable-regions.html#sts-regions-manage-tokens
  - id: sts-regional-design
    text: "AWS recommends STS Regional endpoints to shorten request latency and align endpoint dependencies with the workload's Region for better failure isolation."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_enable-regions.html
  - id: issued-session-permissions
    text: "Changing an IAM role permissions policy affects temporary credentials that the role issued earlier; an explicit deny can block their access before expiration."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_control-access_disable-perms.html#deny-access-to-all-sessions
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
  - id: iam-046
    q: A pipeline needs project session tags to survive when role A assumes role B. What should it configure?
    a: Mark the session tags as transitive. Ordinary session tags do not automatically pass to the next role
      session.
    facts:
      - transitive-tags
  - id: iam-047
    q: An audit team needs the originating identity recorded across a chain of IAM role sessions. Which STS
      feature helps?
    a: Source identity. Once set, it persists through role chaining, cannot be changed, and appears in CloudTrail
      activity.
    facts:
      - source-identity
  - id: iam-155
    q: Temporary credentials for an IAM role session are compromised. How can an administrator invalidate every session of that role issued so far?
    a: Use Revoke active sessions on the role. IAM attaches an inline policy that denies all actions to credentials whose `aws:TokenIssueTime` is before the cutoff; sessions issued after that cutoff can still use their allowed permissions.
    facts: [revoke-sessions]
  - id: iam-171
    q: "An application must use AWS STS credentials in an opt-in Region. Which endpoint or global-token setting avoids a Region-compatibility failure?"
    a: "Use a Regional STS endpoint, or configure the global endpoint to issue version 2 tokens. Global version 1 tokens work only in Regions enabled by default."
    facts: [sts-region-token-compatibility]
  - id: iam-172
    q: "An application requests AWS STS credentials for a workload in one Region. Which endpoint design reduces latency and limits dependencies across Regions?"
    a: "Use the workload's Regional STS endpoint. AWS recommends Regional endpoints for lower latency and Regional failure isolation."
    facts: [sts-regional-design]
  - id: iam-173
    q: "An AWS STS role session has not expired when an administrator adds a deny-all permissions policy to the IAM role. Can the previously issued credentials keep using the old permissions?"
    a: "No. Policy updates affect existing role sessions too. The deny blocks their access once the policy update takes effect."
    facts: [issued-session-permissions]
revised:
  - date: 2026-11-23
    note: The temporary credential card now tests Regional endpoint selection.
    cards: [iam-045]
---

AWS Security Token Service (STS) issues temporary credentials for a session. Role chaining is the use of an existing role session to assume another role. Each session acts with its selected role permissions.

### How it works

1. Call `AssumeRole` with the target role and optional `DurationSeconds`. STS returns an access key ID, secret access key, session token and expiration time.
2. Use that credential set for requests during the session. Retrieve replacement credentials before they expire to keep working.
3. If those role credentials call `AssumeRole` again, the new session is chained and has a one-hour maximum.
4. Mark session tags, temporary key-value labels, as transitive if they must survive the chain. A source identity, an origin identifier recorded in CloudTrail, also persists and cannot be changed after it is set.
5. Request credentials through a Regional STS endpoint to reduce latency and align endpoint dependencies with the workload's Region. Regional tokens work in all Regions; global endpoint tokens require version 2 for opt-in Regions, which must be enabled explicitly for the account.

### Exam cues

- If the question says temporary credentials must work in an opt-in Region, think Regional STS or global version 2 tokens, because global version 1 tokens cover only Regions enabled by default.
- If the question says a chained role requests four hours, think failed assumption, because a chained API session cannot exceed one hour.
- If the question says a role has a twelve-hour maximum but no duration was requested, think one-hour session, because the default is separate from the ceiling.
- If the question says project attributes disappear on the next role, think transitive session tags, because ordinary tags do not pass automatically.
- If the question says revoke compromised temporary role sessions, think an explicit Deny on `aws:TokenIssueTime`, because it blocks sessions issued before the selected time.

### Remember

- Existing role sessions are subject to updated permissions policies; their permissions are not frozen when credentials are issued.

- `AssumeRole` defaults to 3,600 seconds; its minimum request is 900 seconds.
- The role maximum setting can range from one to twelve hours.
- A chained request above 3,600 seconds fails.
- STS offers Regional endpoints; clients can choose an alternative if the original cannot be reached.
- Global token version 1 excludes opt-in Regions. Version 2 covers all Regions.

> **Trap:** Raising the target role maximum does not raise the role-chaining limit.
