---
title: Write forwarding and write scaling
level: professional
order: 910
facts:
  - id: forwarding
    text: "With global write forwarding enabled on a secondary cluster, it accepts write statements and forwards them to the primary cluster, which runs them; Aurora handles the cross-Region networking and replicates the changes back."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-write-forwarding.html
  - id: consistency
    text: "Forwarding sessions choose read consistency: EVENTUAL does not wait, SESSION waits to see the session's own writes, and GLOBAL also waits for committed changes from all Regions."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-write-forwarding-apg.html
  - id: unsupported
    text: "Write forwarding does not support some operations, such as DDL changes and SELECT FOR UPDATE."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-connecting.html
  - id: after-failover
    text: "After a cross-Region switchover or failover, the newly promoted cluster's reader endpoint no longer forwards writes; applications use the global writer endpoint or a forwarding secondary."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-connecting.html
  - id: reconnect
    text: "The global writer endpoint is a DNS name that does not keep connections across switchover or failover; applications must retry and reconnect, and DNS caching can delay the change."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-connecting.html
  - id: drivers
    text: "The AWS drivers for Aurora monitor cluster status and topology to find the new writer, which shortens switchover and failover times."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Connecting.html
  - id: local
    text: "Local write forwarding lets an Aurora Replica send writes to the writer of its own cluster, for applications with occasional writes that need read-after-write consistency."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-postgresql-write-forwarding.html
  - id: writer-size
    text: "A provisioned Aurora writer gets more capacity by changing its instance class, while a Serverless v2 writer scales on its own within the capacity range you set."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.how-it-works.html
  - id: limitless
    text: "Aurora PostgreSQL Limitless Database spreads data across shards behind routers and one cluster endpoint, to raise write throughput beyond a single writer."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/limitless-architecture.html
  - id: limitless-limits
    text: "Limitless Database does not support Aurora Global Database, read replicas or RDS Proxy, among other features."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/limitless-reqs-limits.html
  - id: dsql
    text: "Aurora DSQL is a serverless, PostgreSQL-compatible distributed database whose multi-Region clusters accept reads and writes in each peer Region with strong consistency."
    source: https://docs.aws.amazon.com/aurora-dsql/latest/userguide/what-is-aurora-dsql.html
  - id: dynamo-mrec
    text: "DynamoDB global tables with multi-Region eventual consistency replicate writes asynchronously and resolve concurrent updates to an item with last writer wins."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_HowItWorks.html
cards:
  - id: aurora-065
    q: "An application in an Aurora Global Database secondary Region makes occasional updates. The team does not want to manage a second connection to the primary Region. What fits?"
    a: "**Global write forwarding** on the secondary cluster.\nThe application keeps its local connection and Aurora sends the writes to the primary."
    facts: [forwarding]
  - id: aurora-066
    q: "Does Aurora global write forwarding add write capacity by letting each secondary Region write its own copy?"
    a: "No. Every forwarded statement runs on the primary cluster.\nThe secondaries only receive the replicated result."
    trap: true
    facts: [forwarding]
  - id: aurora-067
    q: "A session on an Aurora global secondary with write forwarding must see its own writes, but need not wait for other sessions. Which read consistency fits?"
    a: "`SESSION`.\n`EVENTUAL` may not show the write yet, and `GLOBAL` waits for everyone's commits too."
    facts: [consistency]
  - id: aurora-068
    q: "A team wants to run schema changes from an Aurora global secondary because write forwarding is on. Will that work?"
    a: "No. DDL is not forwarded, and neither is `SELECT FOR UPDATE`.\nRun schema changes through the global writer endpoint."
    trap: true
    facts: [unsupported, after-failover]
  - id: aurora-069
    q: "An Aurora global secondary is promoted. Code still sends writes to that cluster's reader endpoint, relying on write forwarding. What happens?"
    a: "The writes are no longer forwarded from there.\nConnect to the global writer endpoint, or to the reader endpoint of a secondary with forwarding on."
    trap: true
    facts: [after-failover]
  - id: aurora-070
    q: "An application uses the Aurora global writer endpoint but keeps failing for a while after a Region switchover. What should the client side handle?"
    a: "Reconnection with retries and short DNS caching.\nThe name stays, but old connections close and a cached address delays the move."
    facts: [reconnect, drivers]
  - id: aurora-071
    q: "Readers in one Aurora cluster must accept a few writes and read them back at once, without splitting connections in the code. What fits?"
    a: "**Local write forwarding**.\nThe replica forwards the write to the cluster's writer. No global database is needed."
    facts: [local]
  - id: aurora-072
    q: "An Aurora PostgreSQL application has outgrown the writes one writer can take, and replicas do not help. Which Aurora option shards it behind one endpoint?"
    a: "**Aurora PostgreSQL Limitless Database**.\nShards store subsets of the data and routers present one database."
    facts: [limitless]
  - id: aurora-073
    q: "A design needs both Aurora PostgreSQL Limitless Database and Aurora Global Database for one database. Is that supported?"
    a: "No. Limitless Database does not support Aurora Global Database.\nFor writes in several Regions, look at a different database."
    trap: true
    facts: [limitless-limits]
  - id: aurora-074
    q: "A new relational application must accept writes in two Regions at once with strong consistency. Is an Aurora Global Database with write forwarding the answer?"
    a: "No. Use **Aurora DSQL** multi-Region clusters.\nForwarding still writes only in the primary Region."
    trap: true
    facts: [dsql, forwarding]
---
Aurora has one writer in a cluster, and one primary Region in a global database. Write forwarding makes that writer easier to reach. It does not add more writers. Adding write capacity is a different problem with different tools.

### How it works

1. Turn on global write forwarding for a secondary cluster.
2. The application sends a write to that local cluster.
3. The primary cluster runs it, then replication brings the change back.
4. The session's read consistency decides how long reads wait for it.

| Need | Option |
|---|---|
| Occasional writes from a secondary Region | Global write forwarding |
| Occasional writes on a replica, same cluster | Local write forwarding |
| More reads | Aurora Replicas, reader endpoint, a cache |
| More writes on one Aurora cluster | Larger writer or Serverless v2 range, batching, a queue in front |
| Writes beyond one writer, PostgreSQL | Limitless Database, or your own sharding |
| Relational writes in several Regions | Aurora DSQL |
| Key-value writes in several Regions | DynamoDB global tables |

A queue absorbs a short burst. It does not help when the writer is behind all day.

DynamoDB global tables in eventual mode fit only if the data model can accept that the last writer wins.

### Exam cues

- If the question says a secondary Region writes now and then with little code change, think global write forwarding, because Aurora handles the path to the primary.
- If the question says read your own write on a replica, think local write forwarding, because the replica sends the write to the writer.
- If the question says write throughput is the limit, think a bigger writer or sharding, because forwarding and replicas add no writer.
- If the question says active-active relational writes across Regions, think Aurora DSQL, because each peer Region accepts writes.

### Remember

- Forwarding: enabled on the secondary, writes run on the primary.
- Consistency: `EVENTUAL`, `SESSION`, `GLOBAL`.
- DDL and `SELECT FOR UPDATE` are not supported.
- After a Region change: reconnect, retry, check DNS caching.

> **Trap:** Write forwarding sounds like multi-Region writes. There is still one primary Region, and each forwarded write pays the distance to it.
