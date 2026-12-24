---
title: "Built-in sources and encryption"
level: associate
order: 20
facts:
  - id: analytics-sources
    text: "Managed Grafana has built-in data sources for Amazon Athena, Amazon Redshift and Amazon Timestream, besides CloudWatch, OpenSearch Service, X-Ray and Amazon Managed Service for Prometheus."
    source: https://docs.aws.amazon.com/grafana/latest/userguide/AMG-data-sources-builtin.html
  - id: outside-sources
    text: "Built-in sources outside AWS include Prometheus, MySQL, PostgreSQL, Microsoft SQL Server, Azure Monitor and Google Cloud Monitoring."
    source: https://docs.aws.amazon.com/grafana/latest/userguide/AMG-data-sources-builtin.html
  - id: plugins
    text: "For workspaces of version 9 and later, some sources need a Grafana plugin to be installed first."
    source: https://docs.aws.amazon.com/grafana/latest/userguide/AMG-data-sources-builtin.html
  - id: default-key
    text: "A workspace is encrypted at rest by default with keys that AWS owns, at no charge."
    source: https://docs.aws.amazon.com/grafana/latest/userguide/AMG-encryption-at-rest.html
  - id: own-key
    text: "You can choose a symmetric customer managed key only when you create the workspace; the choice between the two kinds of key cannot be changed later."
    source: https://docs.aws.amazon.com/grafana/latest/userguide/AMG-encryption-at-rest.html
  - id: key-lost
    text: "If the customer managed key is disabled, the workspace becomes inaccessible, and after 7 days without a fix it can only be deleted."
    source: https://docs.aws.amazon.com/grafana/latest/userguide/AMG-encryption-at-rest.html
cards:
  - id: managed-grafana-010
    q: "A team wants one Amazon Managed Grafana dashboard with CloudWatch metrics and results of Amazon Athena queries. Does it need to export the query results first?"
    a: "No. **Athena is a built-in data source**, as are Amazon Redshift and Amazon Timestream.\nOne dashboard can combine it with CloudWatch."
    facts: [analytics-sources]
  - id: managed-grafana-011
    q: "Can Amazon Managed Grafana show data that is not stored in AWS?"
    a: "Yes. Built-in sources include Prometheus, MySQL, PostgreSQL, Azure Monitor and Google Cloud Monitoring.\nSome sources need a plugin first."
    facts: [outside-sources, plugins]
  - id: managed-grafana-012
    q: "A running Amazon Managed Grafana workspace uses the default encryption, and a new rule asks for a customer managed key. Can you switch the key?"
    a: "No. The kind of key is chosen **when the workspace is created**.\nCreate a new workspace with the customer managed key and move the dashboards."
    trap: true
    facts: [own-key, default-key]
  - id: managed-grafana-013
    q: "Someone disables the customer managed key of an Amazon Managed Grafana workspace. What happens?"
    a: "The workspace becomes **inaccessible**.\nThere are 7 days to enable the key again. After that, the workspace can only be deleted."
    facts: [key-lost]
---
Managed Grafana is not only for operational metrics. It can also chart query results from a data lake or a warehouse, and it lets you choose the key that encrypts a workspace.

### How it works

1. When you create the workspace, choose the default key or your own KMS key.
2. Add a data source. Many are built in, and some need a plugin.
3. Build a dashboard whose panels query one source or several.

| Data | Built-in source |
|---|---|
| Files in S3, queried with SQL | Amazon Athena |
| Data warehouse | Amazon Redshift |
| Time series | Amazon Timestream, Prometheus |
| Metrics, logs and traces | CloudWatch, OpenSearch Service, X-Ray |
| Outside AWS | MySQL, PostgreSQL, Azure Monitor, Google Cloud Monitoring |

### Exam cues

- If the question says Grafana dashboards over data lake queries, think the Athena data source, because it is built in.
- If the question says metrics from AWS and another cloud in one dashboard, think Managed Grafana, because its built-in sources cover both.
- If the question says a workspace must use the company's own key, think a customer managed key at creation, because the kind of key cannot change later.

### Remember

- Default encryption: a key that AWS owns, at no charge.
- Customer managed key: symmetric, chosen at creation.
- Disabled key: 7 days to restore it.

> **Trap:** Encryption with your own key makes the workspace depend on that key. Without the key, nobody can open the dashboards.
