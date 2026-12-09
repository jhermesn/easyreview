---
title: Cedar policies and policy stores
level: associate
order: 10
facts:
  - id: cedar
    text: Verified Permissions defines permissions in the Cedar policy language, as permit or forbid statements that decide whether a user can act on a resource.
    source: https://aws.amazon.com/verified-permissions/faqs/
  - id: forbid-wins
    text: In Cedar, a forbid policy overrides any permit policy, which lets you set guardrails that block access whatever permits exist.
    source: https://aws.amazon.com/verified-permissions/faqs/
  - id: implicit-deny
    text: When no policy in the store allows the request, the IsAuthorized decision is DENY and the list of determining policies is empty (an implicit deny).
    source: https://docs.aws.amazon.com/verifiedpermissions/latest/apireference/API_IsAuthorized.html
  - id: template-scope
    text: A Verified Permissions policy template may use placeholders for the principal and resource, but neither the principal nor the resource may be left unconstrained.
    source: https://docs.aws.amazon.com/verifiedpermissions/latest/userguide/terminology-differences-avp-cedar.html
cards:
  - id: verified-permissions-001
    q: Which AWS service lets an application externalize fine-grained, policy-based authorization using the Cedar language?
    a: Amazon Verified Permissions.
    facts: [cedar]
  - id: verified-permissions-002
    q: In Amazon Verified Permissions, one policy permits a user to edit a document and another policy forbids it. What is the decision?
    a: DENY. A forbid policy overrides permit policies.
    trap: true
    facts: [forbid-wins]
  - id: verified-permissions-003
    q: An IsAuthorized call to Amazon Verified Permissions returns DENY with an empty list of determining policies. What does that mean?
    a: No policy allowed the request, so it was denied implicitly. No forbid policy matched either.
    facts: [implicit-deny]
  - id: verified-permissions-004
    q: A team writes a Verified Permissions policy template whose principal is unconstrained and whose resource is a placeholder. Will the service accept it?
    a: No. Both the principal and the resource must be constrained, even when one of them is a placeholder.
    facts: [template-scope]
---
Amazon Verified Permissions is a managed authorization service for your own applications. You keep policies in a policy store and ask the service for a decision on each request.

### How it works

1. Create a policy store and a schema for your principals, actions and resources.
2. Write Cedar permit and forbid policies, or templates for repeated patterns.
3. The application calls IsAuthorized with principal, action and resource.
4. The service returns ALLOW or DENY and the determining policies.

### Exam cues

- If the question says fine-grained authorization inside an application, think Verified Permissions, because IAM policies control AWS API access, not your app's users.
- If the question says a guardrail that always blocks, think a Cedar forbid policy, because forbid beats permit.

### Remember

- Default is implicit deny.
- Forbid overrides permit.
- Templates need constrained principal and resource.

> **Trap:** IAM policies authorize calls to AWS APIs. Verified Permissions authorizes actions inside your own application.
