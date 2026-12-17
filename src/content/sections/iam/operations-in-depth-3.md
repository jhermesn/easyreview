---
title: Role-session context and credential controls
level: professional
order: 200
facts:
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
cards:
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
---
Role sessions can carry selected context through role chaining, while administrators can block sessions issued before a cutoff and choose STS endpoints whose tokens work in the needed Regions.

### How it works

1. Mark session tags as transitive when they must pass through role chaining. Ordinary session tags do not pass automatically.
2. Set a source identity on a role session to preserve its origin through chaining and include it in CloudTrail activity. It cannot be changed after it is set.
3. To revoke active temporary role sessions when credentials are compromised, attach an explicit Deny policy matching `aws:TokenIssueTime` earlier than a selected timestamp.
4. Regional STS endpoints issue tokens usable in every AWS Region. If using the global endpoint, version 1 tokens exclude opt-in Regions, while version 2 tokens cover all Regions.

### Exam cues

- If the question says session tags must survive a role chain, think transitive tags, because ordinary session tags do not pass automatically.
- If the question says an originating identity must remain visible across role sessions, think source identity, because it persists through chaining and appears in CloudTrail activity.
- If the question says compromised temporary role sessions must be revoked, think an explicit Deny matching `aws:TokenIssueTime`, because it blocks sessions issued before the selected timestamp.
- If the question says credentials must work in an opt-in Region, think a Regional STS endpoint or global version 2 tokens, because global version 1 tokens exclude opt-in Regions.

### Remember

- Transitive session tags persist through role chaining; ordinary session tags do not pass automatically.
- Source identity persists through chaining, appears in CloudTrail activity, and cannot be changed once set.
- A Deny matching `aws:TokenIssueTime` before a chosen timestamp revokes earlier sessions.
- Regional STS tokens work in every Region; global version 2 tokens cover opt-in Regions.

> **Trap:** Setting a session tag does not make it transitive. Mark it as transitive if it must pass through role chaining.
