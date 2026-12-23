---
title: Silo, pool and bridge isolation
level: professional
order: 10
facts:
  - id: models
    text: In the silo model tenants get dedicated resources, in the pool model tenants share resources, and the bridge model mixes the two, with some parts of the system siloed and others pooled.
    source: https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/silo-pool-and-bridge-models.html
  - id: shared-experience
    text: A silo environment still relies on shared identity, onboarding and operations, with all tenants managed and deployed through a shared construct.
    source: https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/silo-pool-and-bridge-models.html
  - id: silo-pros
    text: The silo model helps with strict compliance requirements, removes noisy neighbor concerns, makes cost per tenant simpler to track and generally limits the scope of a failure.
    source: https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/silo-isolation.html#silo-isolation
  - id: silo-cons
    text: The silo model can hit account limits, gives up much of the cost efficiency of SaaS, adds management complexity and puts a premium on automated onboarding.
    source: https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/silo-isolation.html#silo-isolation
  - id: pool-tradeoffs
    text: The pool model improves agility, cost efficiency and central management, but brings noisy neighbors, harder cost attribution per tenant, a wider scope of impact and possible compliance pushback.
    source: https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/pool-isolation.html#pool-isolation
  - id: pool-boundaries
    text: With shared resources, the usual networking and IAM constructs cannot be relied on to create boundaries between tenants.
    source: https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/pool-isolation.html#pool-isolation
  - id: targeted
    text: Silo is not all or nothing. Each microservice and resource can use its own model, for example shared compute with a dedicated database per tenant.
    source: https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/targeted-isolation.html#targeted-isolation
  - id: tiers
    text: A SaaS provider can run standard tiers pooled and a premium tier siloed, ideally on the same product version, but too many siloed tenants bring back the problems of a fully siloed model.
    source: https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/tier-based-isolation.html#tier-based-isolation
  - id: vpc-or-account
    text: A full stack silo can use a VPC or an account per tenant, and the number of tenants can exceed the number of VPCs allowed in one account.
    source: https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/full-stack-isolation.html#full-stack-isolation
  - id: account-quota
    text: The default AWS Organizations quota is 10 accounts. It can be raised through Service Quotas, up to 50,000 for customers who qualify.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_reference_limits.html
  - id: auth-not-isolation
    text: Authentication and authorization are not the same as isolation. Passing a login screen or an API entry point does not by itself isolate tenants.
    source: https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/isolation-mindset.html#isolation-mindset
  - id: lambda-tenant-mode
    text: Lambda tenant isolation mode never reuses an execution environment across tenants, can only be enabled when the function is created, and still gives all tenants the function's one execution role.
    source: https://docs.aws.amazon.com/lambda/latest/dg/tenant-isolation.html#tenant-isolation-considerations
cards:
  - id: multi-tenancy-001
    q: A regulated SaaS customer requires dedicated infrastructure and a clear infrastructure cost for its own usage. Which isolation model fits this tenant?
    a: "The **silo** model, with resources dedicated to the tenant.\nIt helps with strict compliance and makes cost per tenant simpler to track."
    facts: [models, silo-pros]
  - id: multi-tenancy-002
    q: A SaaS provider has many small tenants with uneven load and wants the lowest idle cost and one operational view. Which isolation model fits?
    a: "The **pool** model, where tenants share resources.\nIt is cost efficient and simple to manage, at the price of noisy neighbor controls and runtime isolation."
    facts: [models, pool-tradeoffs, pool-boundaries]
  - id: multi-tenancy-003
    q: A SaaS service must keep each tenant's data in its own database for compliance, but dedicated compute would cost too much. What model meets both needs?
    a: "A **bridge** design: pooled compute with a database per tenant.\nThe silo choice can be made for each resource, not only for the whole stack."
    facts: [models, targeted]
  - id: multi-tenancy-004
    q: In a multi-tenant SaaS application every user signs in and the API rejects anonymous calls. Is tenant isolation done?
    a: "No. Each access to a resource must still be limited to the caller's tenant.\nAuthentication and authorization at the entry point are only one part of isolation."
    trap: true
    facts: [auth-not-isolation]
  - id: multi-tenancy-005
    q: A SaaS provider plans one AWS account per tenant and expects hundreds of tenants in AWS Organizations. What limit must it plan for first?
    a: "The **accounts per organization** quota.\nThe default is 10, and increases are requested through Service Quotas."
    facts: [account-quota, silo-cons]
  - id: multi-tenancy-006
    q: In a silo SaaS model on AWS, where each tenant has its own stack, which parts should still be common to all tenants?
    a: "**Identity, onboarding and operations**, managed and deployed through one shared construct."
    facts: [shared-experience]
  - id: multi-tenancy-007
    q: A SaaS application on AWS Lambda runs code supplied by each tenant, and environments must not be shared between tenants. What avoids one function per tenant?
    a: "**Lambda tenant isolation mode**, set when the function is created.\nEnvironments are never reused across tenants. All tenants still share the execution role."
    facts: [lambda-tenant-mode]
  - id: multi-tenancy-008
    q: A SaaS provider uses Lambda tenant isolation mode. Does this mode alone give each tenant different IAM permissions?
    a: "No. Invocations from all tenants use the function's execution role.\nThe mode separates execution environments, not permissions."
    trap: true
    facts: [lambda-tenant-mode]
  - id: multi-tenancy-009
    q: A pooled SaaS application must offer a few large customers a dedicated environment without creating a second product. What design does this?
    a: "**Tier-based isolation**: pool the standard tier and silo the premium tier on the same version.\nKeep the siloed tenants few, or the costs of a full silo return."
    facts: [tiers]
---
SaaS tenants can share infrastructure or each get their own. The choice trades isolation and simple billing against cost and speed. A simple model: silo separates resources, pool separates requests, and bridge chooses per layer.

### How it works

1. Keep one shared layer for identity, onboarding, metering and operations, whatever the tenants' resources look like.
2. For each service or resource, choose silo or pool based on compliance, noisy neighbor risk, tenant count and cost.
3. In a silo, the boundary is the dedicated stack: an account, a VPC, a database.
4. In a pool, enforce isolation at run time, because tenants share the same resources.
5. Offer a siloed premium tier only where a customer needs it.

| Model | Choose when | Weak point |
|---|---|---|
| Silo | Strict compliance, few large tenants, simple cost tracking | Cost, management effort, account and VPC quotas |
| Pool | Many tenants, cost and agility matter | Noisy neighbors, wider impact, cost attribution |
| Bridge | Only some layers or tiers need separation | Two models to operate |

### Exam cues

- If the question says strict compliance or a dedicated environment, think silo, because resources are not shared.
- If the question says lowest cost for many small tenants, think pool, because capacity follows the total load.
- If the question says shared compute but separate data, think bridge, because the model is chosen per resource.
- If the question says tenant code must not share Lambda environments, think tenant isolation mode, because environments are kept per tenant.

### Remember

- Organizations starts at 10 accounts by default.
- A VPC per tenant is bounded by the VPCs allowed in an account.
- Silo still has shared onboarding and operations.

> **Trap:** A signed-in user is not an isolated user. Tenant A must still be stopped from reading tenant B after authentication succeeds.
