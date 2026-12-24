---
title: Serverless vector collections, tenants and accounts
level: professional
order: 65
facts:
  - id: dimensions
    text: The vector engine of OpenSearch Serverless accepts vectors of up to 16,000 dimensions.
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-vector-search.html
  - id: refresh
    text: A new document becomes searchable within the refresh interval, which is 5 seconds in a NextGen vector search collection and 60 seconds in a Classic one.
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-vector-search.html
  - id: one-collection
    text: A vector search collection supports full-text search, filters, aggregations and nested queries besides k-NN search.
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-vector-search.html
  - id: mapping
    text: NextGen vector search collections do not need the engine and mode parameters in the index mapping.
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-vector-search.html
  - id: remote-models
    text: OpenSearch Serverless supports only remote models, reached through connectors, for neural and hybrid search.
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-configure-neural-search.html
  - id: cross-account
    text: A data access policy of OpenSearch Serverless cannot name a principal of another account; the caller must assume a role in the account that owns the collection, which needs the IAM permission aoss:APIAccessAll and a place in the policy.
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-data-access.html
  - id: policy-scope
    text: A data access policy grants principals operations on named collections and indexes, so each rule can limit one role to one index or collection.
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-data-access.html
  - id: silo
    text: Keeping the data of each tenant in its own index is a silo model that isolates tenants without a separate cluster for each one.
    source: https://aws.amazon.com/blogs/apn/storing-multi-tenant-saas-data-with-amazon-opensearch-service/
  - id: vpc
    text: A VPC can reach OpenSearch Serverless through an interface VPC endpoint, and a network access policy decides which endpoints or public networks may reach a collection.
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-vpc.html
  - id: latency-metric
    text: OpenSearch Serverless publishes SearchRequestLatency to CloudWatch, the average time in milliseconds of a search on a collection, so an alarm can report slow searches.
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/monitoring-cloudwatch.html
  - id: not-tunable
    text: In OpenSearch Serverless the number of shards and the refresh interval cannot be changed, and custom plugins are not supported.
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-overview.html
cards:
  - id: opensearch-094
    q: "A role in account B must search an Amazon OpenSearch Serverless collection in account A. Can the data access policy in A name the role from B?"
    a: "No. Create a **role in account A**, include it in the data access policy, and let B assume it.\n- The role also needs `aoss:APIAccessAll`."
    trap: true
    facts: [cross-account]
  - id: opensearch-095
    q: "A document is written to a Classic Amazon OpenSearch Serverless vector collection and does not appear in a search 10 seconds later. Is something broken?"
    a: "No. The **refresh interval is 60 seconds** in Classic vector collections.\n- NextGen vector collections refresh every 5 seconds."
    facts: [refresh]
  - id: opensearch-096
    q: "Each customer of a retrieval application may only search its own vectors in Amazon OpenSearch Serverless. Which design enforces this?"
    a: "**One index or collection per tenant**, with a data access policy rule that allows only the role of that tenant.\n- A filter added by the client is not isolation."
    facts: [policy-scope, silo]
  - id: opensearch-097
    q: "A team wants to load its own embedding model inside an Amazon OpenSearch Serverless collection. Is that possible?"
    a: "No. Serverless supports **remote models only**.\n- Host the model in Amazon Bedrock or SageMaker AI and use a connector."
    trap: true
    facts: [remote-models]
  - id: opensearch-098
    q: "How do you get an alert when searches on one Amazon OpenSearch Serverless collection become slow?"
    a: "A CloudWatch alarm on **`SearchRequestLatency`** for that collection."
    facts: [latency-metric]
  - id: opensearch-100
    q: "Must vector search and full-text search on the same documents use two Amazon OpenSearch Serverless collections?"
    a: "No. **One vector search collection** supports k-NN and full-text queries, filters and aggregations."
    trap: true
    facts: [one-collection]
---
OpenSearch Serverless removes shards and nodes from the design, so what is left to decide is the collection generation, the isolation of tenants and who can reach the data from other accounts.

### How it works

1. Pick a NextGen vector search collection for new work. Its mapping needs no engine or mode.
2. Connect a remote embedding model, because models cannot be loaded into the collection.
3. Give each tenant its own index or collection, and one data access policy rule per tenant role.
4. For a caller in another account, create a role in the account that owns the collection and let the caller assume it.
5. Watch search latency and OCU use per collection.

| Need | Serverless collection | Managed domain |
|---|---|---|
| Traffic that rises, falls or stops | Capacity follows the load, down to zero in NextGen | Instances run all the time |
| Steady low latency from the first request | Set minimum OCUs above zero | Fixed instances, no wake-up |
| Own choice of shards, plugins and warmup | Not available | Available |
| Vectors kept off the search nodes at low cost | No | S3 Vectors engine or disk mode |
| Billing | OCUs and storage | Instance hours and storage |

### Exam cues

- If the question says role in another account needs the collection, think an assumed role in the collection's account, because the policy cannot name outside principals.
- If the question says strict separation of tenants, think one index or collection per tenant with its own data access rule, because a filter written by the client protects nothing.
- If the question says a new document is not found at once, think refresh interval.
- If the question says custom shard count, plugins or local models, think a managed domain.

### Remember

- Refresh: 5 seconds in NextGen vector collections, 60 seconds in Classic ones.
- Up to 16,000 dimensions per vector.
- Models are remote only, through connectors.
- `SearchRequestLatency` is reported per collection.

> **Trap:** Taking the tenant ID from the request body lets a caller ask for another tenant's index. Take it from the verified identity.
