---
title: Tenant identity and context in tokens
level: professional
order: 20
facts:
  - id: saas-identity
    text: A SaaS identity binds a user to a tenant at sign-in, so that tenant context is part of authentication and authorization.
    source: https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/identity-and-access-management.html#identity-and-access-management
  - id: jwt-flow
    text: A token (JWT) with custom tenant claims can pass from service to service, so each one gets the tenant context without calling another service.
    source: https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/identity-and-access-management.html#identity-and-access-management
  - id: write-default
    text: A Cognito app client with no write attributes specified can write all standard and custom attributes, so users can change them. Remove write permission for any attribute used for authorization.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-attributes.html#user-pool-settings-attribute-permissions-and-scopes
  - id: custom-attribute
    text: A tenant ID custom attribute in a shared user pool should be immutable or read-only to the app client. Custom attributes are a weak choice when significant isolation is needed.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/custom-attribute-based-multi-tenancy.html#custom-attribute-based-multi-tenancy
  - id: pre-token
    text: "The pre token generation Lambda trigger can add, change or remove token claims. Access token changes need event version V2_0 or V3_0: Essentials and Plus offer both, and Lite pools with the older advanced security features get V2_0 only."
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-lambda-pre-token-generation.html#user-pool-lambda-pre-token-generation
  - id: pool-per-tenant
    text: A user pool per tenant gives the most isolation and lets tenants differ in settings such as password policy and MFA, but takes high effort, including routing users to the right pool.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/bp_user-pool-based-multi-tenancy.html#bp_user-pool-based-multi-tenancy
  - id: client-per-tenant
    text: An app client per tenant shares one user pool and its settings, such as password policy, and can offer each tenant its own identity provider. Managed login cookies can let users move between app clients.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/application-client-based-multi-tenancy.html#application-client-based-multi-tenancy
  - id: groups
    text: A group per tenant in a shared user pool is low effort and suits choosing an IAM role for AWS credentials from an identity pool.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/group-based-multi-tenancy.html#group-based-multi-tenancy
  - id: quotas
    text: Cognito quotas apply per account and Region and are shared by all tenants. User pools per Region default to 1,000, adjustable to 10,000.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/quotas.html
  - id: idp-identifiers
    text: When SAML provider identifiers match email domains, Cognito managed login asks for the email address and redirects the user to the matching identity provider.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-managing-saml-idp-naming.html
  - id: authorizer-output
    text: A REST API Lambda authorizer can return a context map that reaches the backend, and must return a usage plan API key when the API key source is AUTHORIZER.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-lambda-authorizer-output.html
  - id: tenant-ops
    text: SaaS operations teams need to see health and activity for individual tenants and tiers, not only a global view.
    source: https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/operate.html#operate
cards:
  - id: multi-tenancy-010
    q: A SaaS API must learn which tenant each caller belongs to. A developer proposes a tenant ID header that the client sets. What should carry the tenant instead?
    a: "A **signed token** from sign-in that holds the tenant claim, verified by each service that receives it.\nThe tenant is bound to the identity at login, not chosen by the caller."
    trap: true
    facts: [saas-identity, jwt-flow]
  - id: multi-tenancy-011
    q: A shared Amazon Cognito user pool stores the tenant in a custom attribute, and app clients were created without listing write attributes. What is the risk?
    a: "Users can **change their own tenant attribute**.\nSuch a client can write all attributes. Remove the write permission or make the attribute immutable."
    trap: true
    facts: [write-default, custom-attribute]
  - id: multi-tenancy-012
    q: An API authorizes with Amazon Cognito access tokens, which must carry a tenant tier claim looked up at sign-in. How is the claim added?
    a: "A **pre token generation** Lambda trigger with event version V2_0 or V3_0.\nBoth come with the Essentials and Plus feature plans."
    facts: [pre-token]
  - id: multi-tenancy-013
    q: Each tenant of a SaaS application on Amazon Cognito needs its own MFA and password policy. Which tenancy design fits?
    a: "A **user pool per tenant**.\nSettings differ per pool. App clients in one pool share pool settings."
    facts: [pool-per-tenant, client-per-tenant]
  - id: multi-tenancy-014
    q: Tenants of a SaaS application accept the same Amazon Cognito password policy and triggers but each signs in through its own identity provider. What is the simpler design than a pool each?
    a: "An **app client per tenant** in one user pool.\nEach client can use a tenant specific IdP. Watch managed login cookies if tenants must stay apart."
    facts: [client-per-tenant]
  - id: multi-tenancy-015
    q: A SaaS provider plans one Amazon Cognito user pool per tenant for thousands of tenants in one Region. What limit must it check?
    a: "**User pools per Region**: 1,000 by default, adjustable to 10,000.\nBeyond that, share pools or split tenants across accounts or Regions."
    facts: [quotas, pool-per-tenant]
  - id: multi-tenancy-016
    q: A B2B application has one Amazon Cognito user pool with a SAML provider per customer. How can users reach their own provider from their email address?
    a: "Set **IdP identifiers** equal to the email domains.\nManaged login reads the domain and redirects to the matching provider."
    facts: [idp-identifiers]
  - id: multi-tenancy-017
    q: An API Gateway REST API throttles SaaS tenants by usage plan, but callers must not pick the API key. How is the key chosen from the verified token?
    a: "A **Lambda authorizer** returns it as `usageIdentifierKey`, with the API key source set to `AUTHORIZER`.\nIts context map can pass the tenant to the backend."
    facts: [authorizer-output]
  - id: multi-tenancy-018
    q: A pooled SaaS service looks healthy in its global Amazon CloudWatch metrics, yet one tenant reports errors. What was missing from the telemetry design?
    a: "**Tenant context** in the telemetry, so health can be viewed per tenant and tier.\nA global view can hide one tenant's problem."
    facts: [tenant-ops]
---
Every request in a SaaS application must be tied to one tenant before any data is read. The tenant is set once, at sign-in, and travels with the identity. A simple model: the token says who you are and whose you are.

### How it works

1. Onboarding creates the tenant and its users and records the tenant on each identity.
2. At sign-in the identity provider issues a token with tenant claims such as tenant, tier and role.
3. The entry point validates the token and hands the tenant context to the services.
4. Services use that context to scope data access, limits and telemetry.

| Cognito design | Fits when | Watch for |
|---|---|---|
| User pool per tenant | Tenants need their own settings and strong separation | Effort, routing, pools per Region |
| App client per tenant | Same settings, different identity providers | Session cookie across clients |
| Group per tenant | Main goal is an IAM role for AWS credentials | Extra logic for anything else |
| Custom attribute | Tenancy drives branding and features | Attribute must not be writable |

### Exam cues

- If the question says a tenant value must be in the access token, think pre token generation trigger, because it can change claims.
- If the question says each tenant needs a different MFA or password policy, think a user pool per tenant, because those are pool settings.
- If the question says route a user to the corporate identity provider by email, think IdP identifiers, because managed login matches the domain.
- If the question says choose the usage plan from the caller's identity, think a Lambda authorizer, because it can return the API key.

### Remember

- Cognito quotas are per account and Region, shared by all tenants.
- User pools per Region: 1,000 by default.
- Lock write access on any attribute used for authorization.

> **Trap:** A tenant ID in a header, a body field or a user-writable attribute is a claim by the caller. Identity pool roles chosen from such a value can be picked by the user.
