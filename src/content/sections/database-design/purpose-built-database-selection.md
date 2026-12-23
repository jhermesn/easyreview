---
{
  "title": "Choosing a purpose-built database",
  "level": "professional",
  "order": 30,
  "facts": [
    {
      "id": "data-model-fit",
      "text": "The AWS database guide matches needs to services: Amazon DynamoDB for key lookups without joins, Amazon Aurora for relational joins and less predictable queries, Amazon DocumentDB for JSON-like documents, Amazon Keyspaces for Apache Cassandra workloads, Amazon Neptune for complex networks, and Amazon Timestream for InfluxDB for time series.",
      "source": "https://docs.aws.amazon.com/decision-guides/latest/databases-on-aws-how-to-choose/databases-on-aws-how-to-choose.html"
    },
    {
      "id": "durable-memory",
      "text": "For single-Region workloads, node-based Amazon ElastiCache for Valkey with durability enabled gives durable writes and microsecond reads; the guide points to Amazon MemoryDB for active-active writes in more than one Region.",
      "source": "https://docs.aws.amazon.com/decision-guides/latest/databases-on-aws-how-to-choose/databases-on-aws-how-to-choose.html"
    },
    {
      "id": "mrsc",
      "text": "DynamoDB global tables with multi-Region strong consistency (MRSC) provide strongly consistent reads across Regions, at the cost of added cross-Region request latency.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_HowItWorks.html"
    },
    {
      "id": "dsql-multi-region",
      "text": "Amazon Aurora DSQL is a serverless, PostgreSQL-compatible relational database whose multi-Region clusters accept concurrent reads and writes in peer Regions with strong consistency.",
      "source": "https://docs.aws.amazon.com/aurora-dsql/latest/userguide/what-is-aurora-dsql.html"
    },
    {
      "id": "global-database",
      "text": "An Aurora global database writes in one primary Region and replicates to read-only secondary Regions, with latency typically under a second.",
      "source": "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database.html"
    },
    {
      "id": "dsql-limits",
      "text": "Aurora DSQL does not have every PostgreSQL feature: it has no temporary tables, fixes isolation at Repeatable Read and lets one transaction modify at most 3,000 rows.",
      "source": "https://docs.aws.amazon.com/aurora-dsql/latest/userguide/working-with-postgresql-compatibility-unsupported-features.html"
    },
    {
      "id": "limitless",
      "text": "Aurora PostgreSQL Limitless Database spreads data over shards for higher write throughput behind one cluster endpoint; collocated tables join on one shard through a shared shard key, and reference tables are copied to every shard.",
      "source": "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/limitless-architecture.html"
    },
    {
      "id": "rds-custom",
      "text": "Amazon RDS does not give access to the underlying host; Amazon RDS Custom grants administrative access to the database and operating system for legacy, custom and packaged applications.",
      "source": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-custom.html"
    },
    {
      "id": "custom-oracle-end",
      "text": "AWS ends support for Amazon RDS Custom for Oracle on March 31, 2027.",
      "source": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/RDS-Custom-for-Oracle-end-of-support.html"
    },
    {
      "id": "babelfish",
      "text": "Babelfish for Aurora PostgreSQL accepts SQL Server client connections and T-SQL, so applications need fewer code changes than in a traditional migration, although T-SQL behaves with some differences.",
      "source": "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/babelfish.html"
    },
    {
      "id": "warehouse",
      "text": "Amazon Redshift is designed for analytic processing and business intelligence over large datasets, and omits some features suited to transaction processing, such as secondary indexes.",
      "source": "https://docs.aws.amazon.com/redshift/latest/dg/c_redshift-and-postgres-sql.html"
    },
    {
      "id": "database-per-service",
      "text": "In the database-per-service pattern each microservice owns a data store chosen for its needs and others reach the data through APIs; transactions and queries across services become harder.",
      "source": "https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-data-persistence/database-per-service.html"
    },
    {
      "id": "app-sharding",
      "text": "Sharding splits the rows of a relational database by a partition key over several independent database servers, such as Amazon RDS instances, so write load scales out; the application routes each query to its shard, and queries over several shards need special design.",
      "source": "https://aws.amazon.com/blogs/database/sharding-with-amazon-relational-database-service/"
    },
    {
      "id": "documentdb-global",
      "text": "An Amazon DocumentDB global cluster accepts writes only in its primary Region and replicates to at most 10 read-only secondary Regions, with latency typically under a second.",
      "source": "https://docs.aws.amazon.com/documentdb/latest/devguide/global-clusters.html"
    }
  ],
  "cards": [
    {
      "id": "database-design-015",
      "q": "A new relational application on AWS depends on a PostgreSQL extension such as PostGIS. Should it default to Amazon Aurora DSQL because DSQL is PostgreSQL-compatible?",
      "a": "No. Choose Aurora PostgreSQL.\nThe AWS guide keeps Aurora for workloads that depend on PostgreSQL extensions; compatibility does not mean every feature.",
      "trap": true,
      "facts": [
        "data-model-fit",
        "dsql-limits"
      ]
    },
    {
      "id": "database-design-016",
      "q": "A team new to Amazon Timestream needs a database for device metrics over time. Which offering should it evaluate?",
      "a": "Amazon Timestream for InfluxDB, the time series choice in the AWS database guide.",
      "facts": [
        "data-model-fit"
      ]
    },
    {
      "id": "database-design-017",
      "q": "A single-Region application needs a Valkey store with microsecond reads whose writes are durable. Is Amazon MemoryDB the only AWS fit?",
      "a": "No. Node-based Amazon ElastiCache for Valkey with durability enabled also fits.\nMemoryDB stands out when active-active writes are needed in several Regions.",
      "trap": true,
      "facts": [
        "durable-memory"
      ]
    },
    {
      "id": "database-design-020",
      "q": "Can an Amazon Aurora DSQL application update 10,000 rows in one transaction?",
      "a": "No. Split the work into smaller transactions.\nOne transaction can modify at most 3,000 rows.",
      "trap": true,
      "facts": [
        "dsql-limits"
      ]
    },
    {
      "id": "database-design-021",
      "q": "In Aurora PostgreSQL Limitless Database, two large tables are often joined by customer ID. How should they be designed to join within one shard?",
      "a": "Collocate them with customer ID as the shared shard key and join on it.\nRows with the same key value then sit on the same shard.",
      "facts": [
        "limitless"
      ]
    },
    {
      "id": "database-design-024",
      "q": "Large analytical reports are slowing a transactional database. Is Amazon Redshift a suitable replacement for the application's transaction processing as well?",
      "a": "No. Send the analytics to Redshift and keep transactions in an OLTP database.\nRedshift is built for analysis and omits features such as secondary indexes.",
      "trap": true,
      "facts": [
        "warehouse"
      ]
    },
    {
      "id": "database-design-038",
      "q": "Writes to one large Amazon RDS for MySQL database exceed the biggest instance class, and most queries filter by customer. What design scales the writes on Amazon RDS?",
      "a": "**Shard the data by customer over several RDS instances.**\nEach shard takes part of the writes, and the application sends a query to the right shard.\nRead replicas add read capacity only.",
      "facts": [
        "app-sharding"
      ]
    },
    {
      "id": "database-design-039",
      "q": "Two Regions must both write JSON documents to one Amazon DocumentDB global cluster with local latency. Does it fit?",
      "a": "**No.** Only the primary Region accepts writes; secondary Regions are read-only.\nDynamoDB global tables or an Aurora DSQL multi-Region cluster accept writes in more than one Region, with a different data model.",
      "trap": true,
      "facts": [
        "documentdb-global",
        "dsql-multi-region",
        "mrsc"
      ]
    }
  ]
}
---
Each AWS database is built for a certain data model, access pattern and scale. Start from what the application must do, then pick the engine: popularity is not a requirement.

### How it works

1. Write down the queries: lookups by key, joins, graph traversals, documents or time series.
2. State the consistency and Region needs: one writer with lagging copies, or strong consistency across Regions.
3. Check whether one instance can carry the writes, or the data must be spread across shards.
4. Check what the team keeps: SQL dialect, extensions, drivers and operating system access.
5. In microservices, choose per service. Each service owns its data and exposes it through APIs.

| Need | Think | Watch out |
|---|---|---|
| Key lookups, no joins | Amazon DynamoDB | Not for ad hoc joins |
| Joins and unpredictable SQL | Amazon Aurora | One primary Region for writes in a global database |
| JSON-like documents | Amazon DocumentDB | One primary Region for writes in a global cluster |
| Apache Cassandra workload | Amazon Keyspaces | |
| Complex networks of relations | Amazon Neptune | |
| Time series | Amazon Timestream for InfluxDB | |
| Analytics on large datasets | Amazon Redshift | Not a transaction database |

| Strong or global requirement | Option | Trade-off |
|---|---|---|
| Key-value, strong reads across Regions | DynamoDB MRSC | Added request latency |
| SQL, writes in several Regions | Aurora DSQL | Subset of PostgreSQL behavior |
| SQL, global reads that may lag | Aurora Global Database | Secondaries are read-only |

### Exam cues

- If the question says strongly consistent relational writes in several Regions, think Aurora DSQL, because its peer Regions accept writes.
- If the question says global readers can accept about a second of lag, think Aurora Global Database, because secondaries replicate from one primary.
- If the question says write throughput beyond one Aurora PostgreSQL instance with one endpoint, think Limitless Database, because it shards the data.
- If the question says operating system access for a packaged application, think RDS Custom, because Amazon RDS hides the host.
- If the question says move a SQL Server application with fewer code changes, think Babelfish, because it accepts T-SQL.
- If the question says durable in-memory data with active-active writes across Regions, think MemoryDB, because AWS points to it when more than one Region must write.
- If the question says relational writes outgrow one RDS instance and queries carry a customer or tenant key, think sharding over several instances, because read replicas do not take writes.

### Remember

- Aurora DSQL: at most 3,000 modified rows per transaction, Repeatable Read, no temporary tables.
- Aurora Global Database replication is typically under a second.
- RDS Custom for Oracle support ends March 31, 2027.
- Database per service makes cross-service transactions and queries harder.
- DocumentDB global cluster: one primary Region for writes, at most 10 read-only secondary Regions.

> **Trap:** PostgreSQL-compatible does not mean every PostgreSQL feature. Check extensions and transaction limits before choosing Aurora DSQL.

> **Trap:** A global database with read-only secondaries is not a multi-writer database.
