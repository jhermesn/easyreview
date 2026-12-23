---
title: Tenant keys, throttling and cost per tenant
level: professional
order: 40
facts:
  - id: key-quota
    text: An account can have up to 100,000 customer managed KMS keys per Region, and each of those keys can have up to 50,000 grants.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/resource-limits.html#kms-keys-limit
  - id: key-price
    text: Each KMS key you create costs 1 USD per month, prorated hourly, before request charges and rotation charges.
    source: https://aws.amazon.com/kms/pricing/
  - id: crypto-rps
    text: KMS cryptographic operations share a per-second request quota per account and Region, which varies with the Region and key type.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/requests-per-second.html#rps-shared-limit
  - id: context
    text: Key and IAM policies can allow KMS operations only when the request carries a given encryption context pair, and CloudTrail logs the encryption context.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/encrypt_context.html#encryption-context-authorization
  - id: grants
    text: KMS grants are often used for temporary permissions, because a grant can be created, used and deleted without changing key or IAM policies.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/grants.html
  - id: deletion
    text: Deleting a KMS key is irreversible and data encrypted under it becomes unrecoverable. Deletion waits 7 to 30 days (30 by default), while disabling a key can be undone. Some key types are exceptions.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/deleting-keys.html
  - id: external-store
    text: An external key store uses keys held in a key manager you run outside AWS, and is meant for regulated workloads that require this.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/keystore-external.html
  - id: usage-plans
    text: API Gateway usage plans set throttle and quota limits per API key on REST APIs, applied on a best-effort basis. API keys should not be used for authentication or authorization.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html
  - id: rest-authorizers
    text: REST APIs in API Gateway can control callers with IAM permissions, a Lambda authorizer, a Cognito user pool authorizer or a JWT authorizer.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-control-access-to-api.html
  - id: rest-jwt-date
    text: API Gateway added JWT authorizers to REST APIs in November 2026.
    source: https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-api-gateway-rest-jwt-authorizers/
  - id: fair-queues
    text: On an SQS standard queue, setting MessageGroupId to the tenant turns on fair queues, which favor other tenants when one builds a backlog. SQS does not limit any tenant's consumption rate.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-fair-queues.html
  - id: reserved
    text: Lambda reserved concurrency sets aside capacity for one function and also caps how far that function can scale.
    source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html
  - id: metering
    text: In shared resources, tagging often cannot attribute cost to tenants. SaaS teams instead capture tenant consumption, for example with events published from a Lambda authorizer, and allocate a share to each tenant.
    source: https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/expenditure-awareness.html#expenditure-awareness
  - id: cur
    text: AWS Cost and Usage Reports deliver cost and usage data to S3, broken down by time, product or resource, or tags you define.
    source: https://docs.aws.amazon.com/cur/latest/userguide/what-is-cur.html
cards:
  - id: multi-tenancy-030
    q: A SaaS provider encrypts each tenant's data with AWS KMS. A contract requires that one tenant's data can be made unreadable without touching other tenants. What design does this?
    a: "A **KMS key per tenant**, disabled first and then scheduled for deletion.\nDeletion is irreversible. Disabling can be undone."
    facts: [deletion]
  - id: multi-tenancy-031
    q: A SaaS provider with many tenants wants logical key separation using one AWS KMS key rather than one per tenant. How can it restrict and audit this?
    a: "Put the tenant ID in the **encryption context** and require it in a policy condition.\nCloudTrail records the context. All tenants still share one key."
    facts: [context]
  - id: multi-tenancy-032
    q: A SaaS design plans an AWS KMS customer managed key for every tenant. What should be checked for cost and scale?
    a: "Price per key and the **quotas**: 1 USD per key per month, 100,000 keys per Region.\nRequest quotas for cryptography are shared by all keys in the account and Region."
    facts: [key-price, key-quota, crypto-rps]
  - id: multi-tenancy-033
    q: A background worker needs access to one tenant's AWS KMS key only while it runs a job. How can this be given without editing the key policy each time?
    a: "A **grant**, deleted when the job ends.\nGrants suit temporary permissions and leave key and IAM policies unchanged."
    facts: [grants]
  - id: multi-tenancy-034
    q: A SaaS API uses Amazon API Gateway usage plans with one API key per tenant. A team wants to treat the key as proof of the caller's identity. Is that sound?
    a: "No. Authenticate with IAM, a Lambda authorizer, a Cognito user pool or, since November 2026, a JWT authorizer.\nAPI keys select limits and should not be used for authorization."
    trap: true
    facts: [usage-plans, rest-authorizers, rest-jwt-date]
  - id: multi-tenancy-035
    q: A SaaS provider relies on Amazon API Gateway usage plan quotas to cap its monthly cost per tenant. What is the problem?
    a: "Usage plan limits are **best effort**, so clients can exceed them.\nThey shape traffic. They are not a hard cost control."
    trap: true
    facts: [usage-plans]
  - id: multi-tenancy-036
    q: One tenant floods a shared Amazon SQS standard queue and other tenants' messages wait. What change helps without a queue per tenant?
    a: "Send messages with the tenant ID as **MessageGroupId** to use fair queues.\nOther tenants are delivered first. The noisy tenant is not rate limited."
    facts: [fair-queues]
  - id: multi-tenancy-037
    q: A tenant-specific AWS Lambda function must not take all the account's concurrency from the functions of other tenants. What setting does this?
    a: "**Reserved concurrency** on the function.\nIt reserves that capacity and also caps the function at it."
    facts: [reserved]
  - id: multi-tenancy-038
    q: A pooled SaaS service needs the AWS cost of each tenant, and all tenants share the same AWS Lambda functions and tables. Are cost allocation tags enough?
    a: "No. Capture **tenant consumption events** and allocate the shared cost, for example joined with Cost and Usage Reports.\nA shared resource's tag cannot split it by tenant."
    trap: true
    facts: [metering, cur]
---
A pooled SaaS service still needs per-tenant controls for encryption, load and cost. Each control has its own price: more isolation usually means more resources to create, pay for and watch. A simple model: keys protect, limits share fairly, meters bill.

### How it works

1. Choose key separation: a key per tenant, or one key with the tenant in the encryption context.
2. Limit each tenant at the entry point, in queues and in compute.
3. Record tenant consumption as events at run time.
4. Join consumption with AWS cost data to get cost per tenant.

| Need | Control |
|---|---|
| Revoke or destroy one tenant's data | KMS key per tenant |
| Cheaper logical separation | Encryption context condition |
| Short access to a key | KMS grant |
| Request limits by tier | API Gateway usage plan |
| Fairness in a shared queue | SQS fair queues |
| Cap one tenant's function | Lambda reserved concurrency |

### Exam cues

- If the question says offboard a tenant so data can never be read, think deleting its own KMS key, because deletion is irreversible.
- If the question says noisy tenant in a shared queue, think `MessageGroupId` on a standard queue, because fair queues favor the others.
- If the question says keys held outside AWS, think an external key store, only when a requirement asks for it.
- If the question says cost per tenant on shared resources, think metering events, because tags cannot split them.

### Remember

- 100,000 customer managed keys per Region, 1 USD per key per month.
- Key deletion waits 7 to 30 days, 30 by default.
- Usage plan limits are best effort.

> **Trap:** An API key identifies a usage plan. It does not authenticate the tenant.
