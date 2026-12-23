---
title: Multi-tenant SaaS with pooled and siloed tiers
level: professional
order: 190
facts:
  - id: usage-plan
    text: API Gateway usage plans set throttle and quota limits per API key on REST APIs on a best-effort basis, and API keys should not be used for authentication or authorization.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html
  - id: authorizer
    text: A REST API Lambda authorizer can return a context map that reaches the backend, and must return a usage plan API key when the API key source is AUTHORIZER.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-lambda-authorizer-output.html
  - id: user-pools
    text: A user pool per tenant gives the most isolation and lets tenants differ in settings such as password policy and MFA, but takes high effort.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/bp_user-pool-based-multi-tenancy.html#bp_user-pool-based-multi-tenancy
  - id: tenant-session
    text: A service can assume a role with a tenant ID session tag, and a policy can compare dynamodb:LeadingKeys with that principal tag so the session reads only that tenant's items.
    source: https://aws.amazon.com/blogs/security/how-to-implement-saas-tenant-isolation-with-abac-and-aws-iam/
  - id: rls
    text: PostgreSQL row level security on RDS and Aurora can filter a shared table by a runtime parameter that holds the current tenant.
    source: https://aws.amazon.com/blogs/database/multi-tenant-data-isolation-with-postgresql-row-level-security/
  - id: tier-silo
    text: A SaaS provider can run standard tiers pooled and a premium tier siloed, ideally on the same product version.
    source: https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/tier-based-isolation.html#tier-based-isolation
  - id: account-pipeline
    text: AWS Control Tower Account Factory for Terraform uses a GitOps model to automate account provisioning and updates.
    source: https://docs.aws.amazon.com/controltower/latest/userguide/taf-account-provisioning.html
  - id: metering
    text: In shared resources, tags often cannot attribute cost to tenants, so SaaS teams capture tenant consumption, for example as published events, and allocate a share to each tenant.
    source: https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/expenditure-awareness.html#expenditure-awareness
  - id: cur
    text: AWS Cost and Usage Reports deliver cost and usage data to S3, broken down by time, product or resource, or tags you define.
    source: https://docs.aws.amazon.com/cur/latest/userguide/what-is-cur.html
  - id: cells
    text: A cell-based architecture runs independent instances of a workload that share no state, behind a thin cell router, so a failure such as a bad software update stays within one cell.
    source: https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/what-is-a-cell-based-architecture.html
  - id: dlq
    text: An SQS source queue can target a dead-letter queue for messages that are not processed successfully, and the messages there can be analyzed and moved back out.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html
  - id: key-deletion
    text: Deleting a KMS key is irreversible and leaves data encrypted under it unrecoverable, after a waiting period of 7 to 30 days.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/deleting-keys.html
diagrams:
  - id: saas-tiers
    title: One front door, a pooled plane for standard tenants and a separate account for premium ones
    facts: [usage-plan, authorizer, tenant-session, rls, tier-silo, account-pipeline, metering, cur, dlq, key-deletion]
    width: 1300
    height: 870
    groups:
      - { label: Pooled application plane, x: 190, y: 20, w: 890, h: 690, tone: neutral, icon: group-aws-account }
      - { label: Silo account, x: 1100, y: 20, w: 190, h: 140, tone: neutral, icon: group-aws-account }
      - { label: Control plane, x: 190, y: 720, w: 1100, h: 140, tone: mgmt, icon: group-aws-account }
    nodes:
      - { id: user, label: Tenant user, x: 20, y: 300, w: 140, h: 86, tone: user, icon: res-users }
      - { id: cognito, label: Cognito, sub: tenant claim, x: 220, y: 80, w: 180, h: 86, tone: security, icon: cognito }
      - { id: edge, label: CloudFront, sub: one front door, x: 220, y: 300, w: 180, h: 86, tone: network, icon: cloudfront }
      - { id: api, label: API Gateway, sub: usage plan per tier, x: 440, y: 300, w: 180, h: 86, tone: integration, icon: api-gateway }
      - { id: auth, label: Lambda authorizer, sub: verifies the token, x: 440, y: 140, w: 180, h: 86, tone: security, icon: lambda }
      - { id: svc, label: Services, sub: Lambda, x: 660, y: 300, w: 180, h: 86, tone: compute, icon: lambda }
      - { id: sts, label: AWS STS, sub: tenant session, x: 660, y: 140, w: 180, h: 86, tone: security, icon: res-identity-access-management-aws-sts }
      - { id: ddb, label: DynamoDB, sub: tenant partition key, x: 880, y: 220, w: 180, h: 86, tone: database, icon: dynamodb }
      - { id: aurora, label: Aurora, sub: row level security, x: 880, y: 350, w: 180, h: 86, tone: database, icon: aurora }
      - { id: queue, label: SQS queue, sub: slow work, x: 880, y: 480, w: 180, h: 86, tone: integration, icon: res-simple-queue-service-queue }
      - { id: dead, label: Dead-letter queue, x: 880, y: 610, w: 180, h: 86, tone: integration, icon: res-simple-queue-service-queue }
      - { id: kms, label: Tenant keys, sub: AWS KMS, x: 400, y: 480, w: 180, h: 86, tone: security, icon: key-management-service }
      - { id: silo, label: Premium stack, sub: one tenant, x: 1120, y: 55, w: 150, h: 86, tone: compute, icon: res-generic-application }
      - { id: cur, label: Cost report, sub: CUR, x: 20, y: 750, w: 140, h: 86, tone: mgmt, icon: cost-explorer }
      - { id: meter, label: Usage data, sub: Amazon S3, x: 210, y: 750, w: 150, h: 86, tone: storage, icon: simple-storage-service }
      - { id: hose, label: Firehose, sub: usage events, x: 400, y: 750, w: 160, h: 86, tone: integration, icon: data-firehose }
      - { id: onboard, label: Onboarding, sub: Step Functions, x: 860, y: 750, w: 180, h: 86, tone: integration, icon: step-functions }
      - { id: aft, label: Account factory, sub: pipeline, x: 1100, y: 750, w: 170, h: 86, tone: mgmt, icon: control-tower }
    edges:
      - { from: onboard, to: api, step: 1 }
      - { from: onboard, to: aft, step: 2 }
      - { from: aft, to: silo, step: 2 }
      - { from: user, to: cognito, step: 3 }
      - { from: user, to: edge, step: 4 }
      - { from: edge, to: api, step: 4 }
      - { from: api, to: auth, step: 5 }
      - { from: api, to: svc, step: 6 }
      - { from: api, to: silo, step: 6 }
      - { from: svc, to: sts, step: 7 }
      - { from: svc, to: ddb, step: 8 }
      - { from: svc, to: aurora, step: 8 }
      - { from: svc, to: hose, step: 9 }
      - { from: hose, to: meter, step: 9 }
      - { from: cur, to: meter, step: 10 }
      - { from: svc, to: queue, step: 11 }
      - { from: queue, to: dead, step: 11, dashed: true }
      - { from: onboard, to: kms, step: 12, dashed: true }
    steps:
      - "A sign-up starts the onboarding workflow, which adds the tenant's API key to the usage plan of its tier."
      - "For a premium tenant the workflow also has the account pipeline create a dedicated account with the same product version."
      - "The user signs in to Cognito and receives a token that carries the tenant."
      - "Requests enter through CloudFront to the API."
      - "The authorizer checks the token, returns the tenant context and names the usage plan key. A tenant over its limits is throttled here."
      - "The API sends the call, with tenant context, to the pooled services or to the premium stack."
      - "The pooled service assumes a role with the tenant ID as a session tag."
      - "DynamoDB access is limited to the tenant's partition keys, and Aurora filters rows by the tenant of the transaction."
      - "Services publish usage events with the tenant ID, which Firehose stores in Amazon S3."
      - "The cost report is joined with the usage events to split shared cost by tenant."
      - "Slow work goes through a queue, and messages that keep failing move to a dead-letter queue."
      - "Offboarding schedules deletion of the tenant's own key, which leaves its encrypted data unreadable."
cards:
  - id: reference-architectures-360
    q: "A SaaS REST API on Amazon API Gateway has a basic and a premium tier with different request rates. Where is the tier limit applied without code in each service?"
    a: "A **usage plan per tier**.\n- The Lambda authorizer returns the tenant's API key from the verified token.\n- The key selects the plan; it does not authenticate anyone."
    facts: [usage-plan, authorizer]
  - id: reference-architectures-361
    q: "A pooled SaaS service on AWS Lambda has a role that can read the whole DynamoDB table. How can one request be limited to the caller's tenant?"
    a: "Assume a role with the **tenant ID as a session tag**, and limit `dynamodb:LeadingKeys` to that tag.\n- Take the tenant from the verified token, not from the request body."
    facts: [tenant-session, authorizer]
  - id: reference-architectures-362
    q: "A SaaS product wants most tenants to share infrastructure and a few premium tenants to have their own AWS accounts. Is a separate product version needed for them?"
    a: "No. Run the standard tier **pooled** and the premium tier **siloed**, on the same version.\n- One onboarding and operations path serves both."
    trap: true
    facts: [tier-silo]
  - id: reference-architectures-363
    q: "Each premium SaaS tenant needs a new AWS account, created the same way every time and reviewed as code. What fits in the onboarding pipeline?"
    a: "**Account Factory for Terraform** in AWS Control Tower.\n- It follows a GitOps model that automates account provisioning and updates."
    facts: [account-pipeline]
  - id: reference-architectures-364
    q: "A SaaS product has pooled standard tenants and premium tenants with their own resources. Finance asks for cost per tenant. How is the cost of each tier found?"
    a: "- **Premium:** read it from the Cost and Usage Report by resource or tag.\n- **Pooled:** capture usage events per tenant and allocate a share. Tags on a shared resource often cannot tell tenants apart."
    facts: [metering, cur, tier-silo]
  - id: reference-architectures-365
    q: "A bad release of a pooled SaaS application must not reach every tenant at once. Which structure limits the damage?"
    a: "**Cells**: independent copies of the workload, each serving a subset of tenants, behind a thin router.\n- They share no state, so the failure stays in one cell."
    facts: [cells]
  - id: reference-architectures-366
    q: "A background job queue in a SaaS application on Amazon SQS keeps retrying a broken message of one tenant. What keeps it from circling forever?"
    a: "A **dead-letter queue** on the source queue.\n- The failed message moves aside, can be studied and can be sent back later."
    facts: [dlq]
  - id: reference-architectures-367
    q: "A tenant of a SaaS application that uses AWS KMS leaves, and its data in shared tables and backups must become unreadable. Which key design allows that?"
    a: "A **KMS key per tenant**, scheduled for deletion at offboarding.\n- A key shared by tenants cannot be deleted for one of them.\n- Deletion is irreversible after 7 to 30 days."
    facts: [key-deletion]
  - id: reference-architectures-368
    q: "A SaaS application on Amazon Cognito has one tenant that requires its own password policy and MFA setting. Is a custom claim in a shared user pool enough?"
    a: "No. Give that tenant **its own user pool**.\n- Those settings can differ per pool.\n- The price is more effort to operate and route users."
    trap: true
    facts: [user-pools]
  - id: reference-architectures-369
    q: "Tenants of a SaaS application share tables in Amazon Aurora PostgreSQL. Which database feature filters rows by tenant even if a query forgets the condition?"
    a: "**Row level security**, with a policy on a runtime parameter that holds the current tenant.\n- IAM conditions do not filter rows inside a SQL table."
    facts: [rls]
---
A software provider serves many customers from one product. Most tenants share the infrastructure to keep cost low, and a few pay for their own. The tenant identity travels with every request, and each layer uses it: to throttle, to authorize data access and to meter.

### How it works

1. Onboarding registers the tenant, sets its tier and, for premium tenants, creates an account.
2. The user signs in, and the token carries the tenant.
3. The API throttles by tier and passes the tenant context to the service.
4. The service gets credentials scoped to that tenant before it touches shared data.
5. Usage events and the cost report give the cost per tenant.
6. Offboarding removes the tenant and deletes its key.

| Model | When it fits |
|---|---|
| Pool | Many small tenants, lowest cost, one set of resources |
| Silo | Strict requirements of a premium tenant, at higher cost |
| Both by tier | Standard tenants pooled, premium siloed on the same version |

| Choice | Option | When it fits |
|---|---|---|
| Sign-in | Tenant in a shared pool | Tenants accept the same settings |
| Sign-in | User pool per tenant | Own password policy or MFA |
| Offboarding | Key per tenant | Data must become unreadable for one tenant |

### Exam cues

- If the question says different request limits per tier, think usage plans with a key chosen by the authorizer.
- If the question says pooled data and least privilege, think tenant session tag with a leading-key condition.
- If the question says shared resources and cost per tenant, think usage events joined with the cost report.
- If the question says limit the blast radius of a pooled service, think cells.

### Remember

- An API key selects a plan. It is not identity.
- Usage plan limits are best-effort.
- KMS key deletion waits 7 to 30 days and cannot be undone afterwards.

> **Trap:** Signing in and passing the API check does not isolate tenants. The data access itself must be scoped, by IAM session or by row level security.
