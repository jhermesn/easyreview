---
title: Row-level isolation in shared data stores
level: professional
order: 30
facts:
  - id: leading-keys
    text: With partition keys that hold the tenant ID, the dynamodb:LeadingKeys condition key limits a principal to items with its own partition key value, on tables and on indexes.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/specifying-conditions.html#FGAC_DDB.ConditionKeys
  - id: scan-gap
    text: Scan has no leading key, and a ForAllValues condition is true when the key is absent. Leave Scan out of tenant policies and add a Null condition on the key.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/specifying-conditions.html#FGAC_DDB.ConditionKeys
  - id: principal-tag
    text: A policy can put ${aws:PrincipalTag/key} in a resource ARN or condition, so one policy reaches only the S3 prefix that matches the caller's tag.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_variables.html
  - id: session-tags
    text: Tags passed when assuming a role appear as aws:PrincipalTag in requests from that session. Passing them needs the sts:TagSession permission, and tags marked transitive persist through role chaining.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_session-tags.html
  - id: token-vending
    text: A token vending machine is a single path that builds tenant-scoped policies at run time and passes them to AssumeRole, keeping isolation out of service code. The inline session policy is limited to 2,048 characters.
    source: https://aws.amazon.com/blogs/apn/isolating-saas-tenants-with-dynamically-generated-iam-policies/
  - id: sts-quota
    text: AssumeRole shares a default STS quota of 600 requests per second per account and Region with several other STS operations.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html
  - id: rls
    text: PostgreSQL row level security on RDS and Aurora can filter a shared table by a runtime parameter that holds the current tenant, read with current_setting.
    source: https://aws.amazon.com/blogs/database/multi-tenant-data-isolation-with-postgresql-row-level-security/
  - id: rls-bypass
    text: Superusers and roles with BYPASSRLS skip row security policies, and so does the table owner unless the table uses FORCE ROW LEVEL SECURITY.
    source: https://aws.amazon.com/blogs/database/multi-tenant-data-isolation-with-postgresql-row-level-security/
  - id: proxy-set
    text: For PostgreSQL, RDS Proxy pins a connection on SET commands and set_config, but not on SET LOCAL inside an explicit transaction block.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy-pinning.html#rds-proxy-pinning.postgres
  - id: s3-scale
    text: S3 access points give each dataset its own policy, thousands per account and Region, and S3 Access Grants defines access by prefix, bucket or object without growing bucket or IAM policies.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-grants.html#access-grants
  - id: opensearch-dls
    text: Fine-grained access control in Amazon OpenSearch Service can restrict which documents of an index a role sees, using a query (document-level security).
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/fgac.html#fgac-document-level
  - id: vector-filter
    text: On a shared Amazon Bedrock knowledge base, a metadata filter keeps tenants apart. The backend must build it from the authenticated tenant, because Bedrock applies whatever filter the request sends.
    source: https://aws.amazon.com/blogs/machine-learning/customize-answers-per-tenant-in-amazon-bedrock-managed-knowledge-base/
cards:
  - id: multi-tenancy-019
    q: A pooled SaaS application keeps all tenants in one Amazon DynamoDB table with the tenant ID as partition key. How can IAM stop cross-tenant item access?
    a: "A policy condition on `dynamodb:LeadingKeys` matching the tenant principal tag.\nOnly items with that partition key value are allowed."
    facts: [leading-keys, session-tags]
  - id: multi-tenancy-020
    q: A tenant-scoped IAM policy on a shared Amazon DynamoDB table limits `dynamodb:LeadingKeys` and also allows `Scan`. Is the data isolated?
    a: "No. **Scan** has no leading key, so it can return every tenant's items.\nRemove Scan and require the key with a `Null` condition."
    trap: true
    facts: [scan-gap]
  - id: multi-tenancy-021
    q: Each tenant's files are under its own prefix in one Amazon S3 bucket. How can one IAM role policy serve every tenant without listing them?
    a: "Use `${aws:PrincipalTag/...}` in the object ARN and set the tag when assuming the role.\nThe session then reaches only its own prefix."
    facts: [principal-tag, session-tags]
  - id: multi-tenancy-023
    q: A SaaS provider wants every microservice to get tenant-scoped AWS credentials without writing IAM policy logic in each one. What pattern fits?
    a: "A **token vending machine**.\nIt builds the tenant policy at run time and calls `AssumeRole`, outside service code."
    facts: [token-vending]
  - id: multi-tenancy-024
    q: A pooled SaaS service calls AWS STS `AssumeRole` on every request for tenant credentials and is throttled under load. What should change?
    a: "Cache and **reuse each tenant's credentials** while they are valid.\nAssumeRole shares a default quota of 600 requests per second per account and Region."
    facts: [sts-quota]
  - id: multi-tenancy-025
    q: Tenants share tables in Amazon Aurora PostgreSQL with row level security, but the application logs in as the table owner and sees all rows. Why?
    a: "The **table owner bypasses** the policies by default.\nConnect as another role or use `FORCE ROW LEVEL SECURITY`."
    trap: true
    facts: [rls, rls-bypass]
  - id: multi-tenancy-026
    q: An application sets the tenant for PostgreSQL row level security through Amazon RDS Proxy. How should it set it without pinning connections?
    a: "**SET LOCAL** inside an explicit transaction.\nPlain `SET` and `set_config`, even with the local flag, pin the connection."
    trap: true
    facts: [proxy-set, rls]
  - id: multi-tenancy-027
    q: Many tenants share one Amazon S3 data set, and the bucket policy is near its size limit. Which S3 features give more room for per-tenant permissions?
    a: "**S3 access points** or **S3 Access Grants**.\nEach access point has its own policy. Grants define access by prefix without bucket policy growth."
    facts: [s3-scale]
  - id: multi-tenancy-028
    q: A multi-tenant assistant searches one Amazon Bedrock knowledge base. The client sends the tenant metadata filter with each request. What must change?
    a: "The **backend builds the filter** from the authenticated tenant.\nBedrock applies whatever filter it receives, so a client could ask for another tenant."
    trap: true
    facts: [vector-filter]
  - id: multi-tenancy-022
    q: Tenants share one index in Amazon OpenSearch Service. Which feature limits a role to its tenant's documents?
    a: "**Document-level security** in fine-grained access control.\nThe role has a query, and its users see only matching documents."
    facts: [opensearch-dls]
---
In a pooled data store, rows of many tenants sit together, so isolation has to be enforced on every access. The strongest designs put that rule below the application code. A simple model: give each request credentials or a database context that can only see one tenant.

### How it works

1. Store the tenant ID where the control can read it: partition key, object prefix, column or metadata.
2. Take the tenant from the verified token.
3. Get credentials limited to that tenant with session tags or a session policy, or set the database tenant parameter.
4. Let IAM or the database reject anything outside the tenant.
5. Keep operations that read across tenants away from tenant-scoped roles.

| Store | Isolation control |
|---|---|
| DynamoDB | `dynamodb:LeadingKeys` with a tenant principal tag |
| S3 | Prefix with a principal tag, access points, Access Grants |
| RDS or Aurora PostgreSQL | Row level security on a tenant parameter |
| OpenSearch Service | Document-level security |
| Bedrock knowledge base | Metadata filter built on the server |

### Exam cues

- If the question says one DynamoDB table and isolation by IAM, think `dynamodb:LeadingKeys`, because it matches the partition key.
- If the question says one role for all tenants, think session tags and `aws:PrincipalTag`, because the policy adapts per session.
- If the question says central enforcement in a relational pool, think row level security, because developers cannot forget a filter.
- If the question says RDS Proxy connections are pinned after setting the tenant, think `SET LOCAL` in a transaction.

### Remember

- Inline session policy: 2,048 characters.
- AssumeRole shares 600 requests per second per account and Region by default.
- Table owners and BYPASSRLS roles skip row security.

> **Trap:** A `LeadingKeys` condition does not protect `Scan`. A role that can scan the shared table can read every tenant.
