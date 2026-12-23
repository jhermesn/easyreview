---
title: Verified Permissions with Cognito and API Gateway
level: professional
order: 20
facts:
  - id: authn-first
    text: Verified Permissions authorizes actions in custom applications and expects the principal to be authenticated already, for example by Amazon Cognito or OpenID Connect.
    source: https://docs.aws.amazon.com/verifiedpermissions/latest/userguide/what-is-avp.html
  - id: schema
    text: A policy store schema declares the entity types and actions of the application; it is optional but recommended for production.
    source: https://docs.aws.amazon.com/verifiedpermissions/latest/userguide/schema.html
  - id: identity-source
    text: A policy store can use an Amazon Cognito user pool or an OIDC provider as an identity source and decide from the provider's tokens.
    source: https://docs.aws.amazon.com/verifiedpermissions/latest/userguide/identity-sources.html
  - id: claim-mapping
    text: Verified Permissions maps ID token claims to principal attributes and access token claims to the request context, and a groups claim can become principal groups.
    source: https://docs.aws.amazon.com/verifiedpermissions/latest/userguide/identity-sources.html
  - id: api-linked
    text: Setting up a policy store with API Gateway creates a schema, group-based policies, an identity source and a Lambda authorizer for a REST API, with actions defined from its paths and methods.
    source: https://docs.aws.amazon.com/verifiedpermissions/latest/userguide/policy-stores-api-userpool.html
  - id: point-in-time
    text: An API-linked policy store reads the API only when it is created, so later schema or name changes of the API need an update to the policy store and authorizer.
    source: https://docs.aws.amazon.com/verifiedpermissions/latest/userguide/policy-stores-api-userpool.html
  - id: authorizer-cache
    text: The authorizer of an API-linked policy store caches decisions for 120 seconds by default, which can be changed or turned off.
    source: https://docs.aws.amazon.com/verifiedpermissions/latest/userguide/policy-stores-api-userpool.html
  - id: templates
    text: Template-linked policies are created from a policy template for particular principals and resources, and a change to the template applies to all of them.
    source: https://docs.aws.amazon.com/verifiedpermissions/latest/userguide/policy-templates.html
  - id: per-tenant
    text: Per-tenant policy stores isolate tenant policies by default and simplify off-boarding, but global policies, schemas and templates must be maintained in each store.
    source: https://docs.aws.amazon.com/verifiedpermissions/latest/userguide/design-authz-strategy.html#design-multi-tenancy-considerations
  - id: shared-store
    text: One shared policy store simplifies the authorization flow and global policies, but policies and requests must carry tenant identifiers and tenants share its quotas.
    source: https://docs.aws.amazon.com/verifiedpermissions/latest/userguide/design-multi-tenancy-considerations.html
  - id: decision-logs
    text: CloudTrail does not log IsAuthorized and IsAuthorizedWithToken by default; they are data events that must be added to a trail or event data store.
    source: https://docs.aws.amazon.com/verifiedpermissions/latest/userguide/monitoring-cloudtrail.html
cards:
  - id: verified-permissions-005
    q: An application already signs users in with an Amazon Cognito user pool. How can Amazon Verified Permissions decide from the signed-in user's token?
    a: "Add the user pool as the policy store's identity source.\nThe store reads the user and claims from the token."
    facts: [identity-source]
  - id: verified-permissions-006
    q: A Cedar policy in Amazon Verified Permissions must check a claim that comes from a Cognito access token. Is it a principal attribute or context?
    a: "Context.\nID token claims become principal attributes; access token claims go to context."
    trap: true
    facts: [claim-mapping]
  - id: verified-permissions-007
    q: A team wants group-based authorization on an Amazon API Gateway REST API with Verified Permissions and Cognito, with little code. What can set this up?
    a: "The setup with API Gateway and an identity provider.\nIt creates the policy store, identity source and Lambda authorizer, with actions from the API's methods and paths."
    facts: [api-linked]
  - id: verified-permissions-008
    q: New methods were added to an Amazon API Gateway REST API that has an API-linked Verified Permissions policy store. Does the store learn them automatically?
    a: "No. The API is read only when the store is created.\nUpdate the store and authorizer, or create a new one."
    trap: true
    facts: [point-in-time]
  - id: verified-permissions-009
    q: A Verified Permissions policy was removed, but an API Gateway REST API with an API-linked authorizer still allows the same token briefly. Why?
    a: "The authorizer caches the earlier decision, 120 seconds by default.\nLower or turn off the cache for faster effect, at the cost of more calls."
    facts: [authorizer-cache]
  - id: verified-permissions-010
    q: Each time a document is shared, an application needs the same set of permissions for one person on one document. What in Amazon Verified Permissions avoids writing separate policy text?
    a: "A policy template with a template-linked policy for each share.\nEditing the template updates all of them."
    facts: [templates]
  - id: verified-permissions-011
    q: A software-as-a-service application has many tenant-specific Cedar policies and must remove a tenant cleanly. Which Verified Permissions layout fits?
    a: "One policy store per tenant.\nPolicies are isolated by default, and off-boarding deletes the store."
    facts: [per-tenant]
  - id: verified-permissions-012
    q: All tenants of an application follow the same Cedar rules and one identity source, and global changes should be made once. Which Verified Permissions layout fits?
    a: "One shared policy store with tenant identifiers in policies and requests.\nWatch the quotas that tenants now share."
    facts: [shared-store]
  - id: verified-permissions-013
    q: Auditors need a record of Amazon Verified Permissions authorization requests, but a default CloudTrail trail does not show them. What is missing?
    a: "Data event logging for `IsAuthorized` and `IsAuthorizedWithToken`.\nAdd it to the trail or event data store."
    trap: true
    facts: [decision-logs]
---
Coarse groups stop being enough when a permission depends on the user, the resource and the request together. Verified Permissions takes that decision out of the code, using tokens the identity provider already issues.

### How it works

1. A user signs in with Cognito or an OIDC provider and calls the API with a token.
2. A Lambda authorizer sends the token, action and resource to the policy store.
3. The store validates the token, maps its claims and evaluates the Cedar policies.
4. The authorizer returns allow or deny to API Gateway, which may cache the result.

| Control | What it decides | Fits |
|---|---|---|
| Cognito groups and scopes | Coarse roles and API scopes | Few fixed roles |
| Verified Permissions | Actions on application resources by attributes and relationships | Fine-grained application rules |
| IAM policies | Calls to AWS APIs | Access to AWS resources |

### Exam cues

- If the question says authorize each request from token attributes and resource data, think Verified Permissions with an identity source, because Cedar evaluates them.
- If the question says protect a REST API with little custom code, think an API-linked policy store, because it creates the Lambda authorizer.
- If the question says grant one user one resource many times over, think policy templates, because one definition serves many links.
- If the question says strict tenant separation, think per-tenant policy stores, because isolation is the default.

### Remember

- ID token claims go to the principal, access token claims to context.
- API-linked authorizer cache: 120 seconds by default.
- Authorization calls are CloudTrail data events, off by default.

> **Trap:** Verified Permissions does not sign users in. It decides what an authenticated principal may do.
