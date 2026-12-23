---
title: "Serverless collections, OCUs and extracting data"
level: associate
order: 60
facts:
  - id: types
    text: "OpenSearch Serverless has search, time series and vector search collections; the type cannot be changed after creation, and only vector search collections take k-NN indexes."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-overview.html
  - id: ocu
    text: "Serverless compute is measured in OpenSearch Compute Units (OCUs), provisioned separately for indexing and for search."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-overview.html
  - id: limits
    text: "You set minimum and maximum OCUs on a collection group, for indexing and search; the maximum is a budget control, and classic collections outside a group share account-level capacity when they use the same KMS key."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-scaling.html
  - id: scale-zero
    text: "NextGen collection groups with a minimum of 0 OCUs scale to zero after 10 minutes without requests, and the first request afterwards can take 10 to 30 extra seconds."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-scale-to-zero.html
  - id: min-capacity
    text: "Minimum OCUs are provisioned whatever the traffic, which avoids cold start delays from zero."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-scaling.html
  - id: security-parts
    text: "A working collection needs an assigned encryption key, network access settings and a data access policy that grants permission to its resources."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-security.html
  - id: both-permissions
    text: "A data access policy alone is not enough: the principal also needs the IAM permission aoss:APIAccessAll (and aoss:DashboardsAccessAll for Dashboards), otherwise requests get 403 errors."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-data-access.html
  - id: policy-scope
    text: "Data access policies control access to OpenSearch operations on collections and on the indexes inside them."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-data-access.html
  - id: kb-role
    text: "For a Bedrock knowledge base with a custom service role on OpenSearch Serverless, create a data access policy that names that role."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-create-security.html
  - id: limitations
    text: "Serverless removes cluster provisioning and tuning; shard count and refresh interval are handled by the service, custom plugins are not supported and only some API operations and plugins are."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-overview.html
  - id: pit
    text: "Point in time (PIT) with search_after pages through a fixed view of the data and is the preferred method for deep pagination; on domains it needs version 2.5."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/pit.html
  - id: osi-source
    text: "An OpenSearch Ingestion pipeline can use an OpenSearch Service domain or a Serverless VPC collection as its source, for example to migrate data."
    source: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/creating-opensearch-service-pipeline.html
cards:
  - id: opensearch-040
    q: "Can an Amazon OpenSearch Serverless time series collection be changed into a vector search collection later?"
    a: "No. The type is chosen at creation.\nk-NN indexes need a **vector search** collection, so create a new one and load it."
    trap: true
    facts: [types]
  - id: opensearch-041
    q: "What limits the compute spend of Amazon OpenSearch Serverless collections?"
    a: "The **maximum OCUs**, set separately for indexing and search on the collection group."
    facts: [ocu, limits]
  - id: opensearch-042
    q: "An internal tool on an Amazon OpenSearch Serverless NextGen collection is slow only on the first request of the morning. What removes the delay?"
    a: "Set a **minimum OCU above 0** on the collection group.\nWith 0, the group scales to zero when idle. The minimum is provisioned even without traffic."
    facts: [scale-zero, min-capacity]
  - id: opensearch-043
    q: "A role has `aoss:APIAccessAll` in IAM but cannot read documents in an Amazon OpenSearch Serverless collection. What is missing?"
    a: "A **data access policy** that grants the role permission on the collection and its indexes.\nIAM permission alone does not grant data access."
    trap: true
    facts: [security-parts, both-permissions]
  - id: opensearch-044
    q: "An Amazon Bedrock knowledge base with your own service role gets 403 from its OpenSearch Serverless vector store. What two grants do you check?"
    a: "The **data access policy** naming the role, and `aoss:APIAccessAll` in the role's IAM policy."
    facts: [kb-role, both-permissions]
  - id: opensearch-045
    q: "Search traffic is unpredictable and the team does not want to size shards or nodes. Amazon OpenSearch Serverless or a provisioned domain?"
    a: "**OpenSearch Serverless**.\nIt scales capacity and handles shards. Choose a domain when you need custom plugins or your own shard settings."
    facts: [limitations, ocu]
  - id: opensearch-046
    q: "A workload on Amazon OpenSearch Service needs a custom plugin. Is Serverless an option?"
    a: "No. Use a **provisioned domain**.\nServerless does not support custom OpenSearch plugins."
    facts: [limitations]
  - id: opensearch-047
    q: "You export millions of documents from an Amazon OpenSearch Service index that keeps changing. Which pagination method gives a consistent view?"
    a: "**Point in time with `search_after`**.\nIt pages through data frozen at one moment, which suits deep pagination."
    facts: [pit]
  - id: opensearch-048
    q: "Which managed feature can read from an Amazon OpenSearch Service domain as a pipeline source, without you running a collector?"
    a: "**Amazon OpenSearch Ingestion**.\nA pipeline can use a domain, or a Serverless VPC collection, as its source."
    facts: [osi-source]
---
An OpenSearch Serverless collection is a set of indexes with no cluster to size. You control cost with capacity limits and access with policies.

### How it works

1. Choose the collection type, then create encryption, network and data access policies.
2. OpenSearch Compute Units (OCUs) scale with load between the limits you set.
3. Give each caller both an IAM permission and a data access policy entry.
4. To read a large data set out, page with point in time and `search_after`, or use an ingestion pipeline with the collection or domain as the source.

| Option | When it fits |
|---|---|
| Serverless collection | Variable or unpredictable load, no shard management |
| Provisioned domain | Custom plugins, own shard and instance settings |

### Exam cues

- If the question says 403 although IAM looks right, think the data access policy, or the missing `aoss` permission if the policy is right.
- If the question says slow first request after idle time, think minimum OCUs above 0.
- If the question says cap the spend, think maximum OCUs.
- If the question says separate teams or data sets need separate permissions and capacity, think separate indexes or collections, with their own data access policies and collection groups.
- If the question says deep pagination over changing data, think point in time with `search_after`, not ever larger `from` values.

### Remember

- Three types: search, time series, vector search. Fixed at creation.
- Scale to zero: NextGen only, after 10 idle minutes, 10 to 30 seconds to wake.
- Data access needs a policy entry and the IAM permission.
- PIT on domains needs version 2.5.

> **Trap:** An IAM policy with `aoss:APIAccessAll` alone does not open the data. The collection's data access policy must also name the principal.
