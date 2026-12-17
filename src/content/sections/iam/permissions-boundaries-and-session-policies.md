---
title: Permissions boundaries and session policies
level: associate
order: 30
facts:
  - id: boundary-ceiling
    text: A permissions boundary is a managed policy that limits what identity policies can grant to an IAM user
      or role.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html#access_policies_boundaries
  - id: boundary-no-grant
    text: A permissions boundary grants nothing by itself.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html#access_policies_boundaries
  - id: boundary-overlap
    text: An identity grant must overlap the boundary Allow; an explicit Deny in either blocks access.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html#access_policies_boundaries-eval-logic
  - id: session-scope
    text: Session policies passed to role or federated-user sessions limit identity-policy grants for that session.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#policies_session
  - id: role-session-overlap
    text: AssumeRole session policies cannot add to the role identity-policy permissions.
    source: https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html#API_AssumeRole
  - id: federated-overlap
    text: GetFederationToken session permissions are limited by both the calling user policies and supplied
      session policies.
    source: https://docs.aws.amazon.com/STS/latest/APIReference/API_GetFederationToken.html#API_GetFederationToken
  - id: resource-exception
    text: Direct same-account grants to user or session principals have different implicit-deny rules from grants
      to role ARNs.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html#access_policies_boundaries-eval-logic
  - id: require-boundary
    text: Delegated role creation can require iam:PermissionsBoundary to equal an approved policy ARN.
    source: https://aws.amazon.com/blogs/security/when-and-where-to-use-iam-permissions-boundaries/
  - id: protect-boundary
    text: Delegated IAM administrators must not edit boundary policies or remove boundaries from themselves or managed users; the delegation must also protect administrator identities.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html#access_policies_boundaries-delegate
  - id: no-service-linked-boundary
    text: A permissions boundary cannot be set on a service-linked role.
    source: https://docs.aws.amazon.com/cli/latest/reference/iam/put-role-permissions-boundary.html
  - id: delegated-user-boundary
    text: "A delegated IAM user administrator can be limited to creating users with one approved boundary and setting existing users' boundaries only to that policy; the delegate also needs its own restricted permissions."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html#access_policies_boundaries-delegate
cards:
  - id: iam-004
    q: A team wants to cap the permissions identity policies can grant to an IAM role. Which IAM feature should it
      use?
    a: A permissions boundary. The boundary limits identity grants to a user or role and grants nothing by itself.
      A service-linked role cannot have a boundary.
    facts:
      - boundary-ceiling
      - boundary-no-grant
      - no-service-linked-boundary
  - id: iam-007
    q: What does an AWS STS session policy passed to AssumeRole do?
    a: It limits identity-policy grants for that session to the overlap with the role permissions. It cannot add
      permissions to the role identity policy.
    facts:
      - session-scope
      - role-session-overlap
  - id: iam-023
    q: A team lead must create IAM roles without escaping an approved privilege ceiling. How should an
      administrator delegate that work?
    a: Require the approved iam:PermissionsBoundary policy ARN during role creation. Prevent boundary removal or policy edits, including for the delegate, and protect administrator identities from delegated changes.
    facts:
      - require-boundary
      - protect-boundary
  - id: iam-037
    q: An IAM user boundary allows S3 access, but no identity or resource policy grants it. Can the user read S3
      objects?
    a: No. A boundary limits grants and does not create one.
    trap: true
    facts:
      - boundary-no-grant
  - id: iam-170
    q: "An IAM delegate should create users only under an approved permissions boundary. What must the delegation enforce beyond attaching that boundary to new users?"
    a: "Require the approved boundary on creation and boundary updates, and restrict the delegate's own permissions. Protect the boundary policy from edits and removal."
    facts: [delegated-user-boundary, protect-boundary]
revised:
  - date: 2026-12-10
    note: Delegated administration must also protect the delegate's boundary and administrator identities.
    cards: [iam-023]
---

Permissions boundaries let an administrator delegate IAM management while limiting what identity policies may grant. A session policy applies a further limit to a temporary session. Think of each as a filter on a grant.

### How it works

1. Attach a managed policy as the boundary of an IAM user or role. An identity-policy Allow must also be allowed by that boundary.
2. When requesting a role or federated-user session, pass a session policy to narrow its identity-policy permissions. For `AssumeRole`, it intersects with the role's permissions; for `GetFederationToken`, it intersects with the calling user's policies.
3. When delegating role creation, require `iam:PermissionsBoundary` to equal the approved policy ARN. For delegated user creation, also require the approved boundary when creating users or changing their boundaries. Restrict the delegate's own permissions, prevent edits or removal of boundary protections, and exclude protected administrator identities from delegated changes.
4. Inspect resource grants separately. A policy naming a user or session directly has different implicit-deny rules from one naming a role ARN.

### Exam cues

- If the question says developers need to create roles within a central permission ceiling, think required boundary plus protection against removal and modification, because an editable ceiling can be escaped.
- If the question says one role session should have fewer permissions, think session policy, because it narrows that session's identity-policy grants.

### Remember

- A boundary can apply to a user or role, but not a service-linked role. It does not grant access.
- Session policies cannot add permissions to the role's identity policies.
- Explicit denies still apply to direct resource-policy grants.

> **Trap:** A boundary does not grant permissions. An identity policy must also allow the action.
