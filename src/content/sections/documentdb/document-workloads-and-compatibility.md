---
title: Document workloads and compatibility
level: associate
order: 10
facts:
  - { id: documents, text: "Document databases store semistructured data in documents using nested key-value pairs.", source: "https://docs.aws.amazon.com/documentdb/latest/devguide/document-database-documents-understanding.html#document-database-documents-understanding" }
  - { id: cluster-types, text: "Amazon DocumentDB supports instance-based clusters and elastic clusters.", source: "https://docs.aws.amazon.com/documentdb/latest/devguide/what-is.html#overview" }
  - { id: availability-zone, text: "Availability Zones are distinct locations within an AWS Region, designed to be isolated from failures in other zones.", source: "https://docs.aws.amazon.com/documentdb/latest/devguide/what-is.html#what-is-availability-zones" }
  - { id: primary, text: "In an instance-based cluster, the primary handles writes and reads.", source: "https://docs.aws.amazon.com/documentdb/latest/devguide/how-it-works.html#how-it-works" }
  - { id: replicas, text: "An instance-based cluster can have up to 15 read replicas, which can also be failover targets.", source: "https://docs.aws.amazon.com/documentdb/latest/devguide/how-it-works.html#how-it-works.replication" }
  - { id: storage, text: "The cluster volume has six copies of data across three Availability Zones.", source: "https://docs.aws.amazon.com/documentdb/latest/devguide/how-it-works.html#how-it-works" }
  - { id: eventual, text: "Replica reads are eventually consistent with the primary.", source: "https://docs.aws.amazon.com/documentdb/latest/devguide/how-it-works.html#how-it-works" }
  - { id: endpoint, text: "The cluster endpoint connects to the current primary and supports failover.", source: "https://docs.aws.amazon.com/documentdb/latest/devguide/how-it-works.html#how-it-works.endpoints.cluster" }
  - { id: reader, text: "The reader endpoint balances connections, not requests, across replicas.", source: "https://docs.aws.amazon.com/documentdb/latest/devguide/how-it-works.html#how-it-works.endpoints.reader" }
  - { id: recommendation, text: "AWS recommends the cluster endpoint in replica set mode with a suitable read preference.", source: "https://docs.aws.amazon.com/documentdb/latest/devguide/how-it-works.html#how-it-works.endpoints" }
  - { id: backup, text: "Continuous backups retain data for 1 to 35 days for point-in-time recovery.", source: "https://docs.aws.amazon.com/documentdb/latest/devguide/backup_restore.html#backup_restore" }
  - { id: encryption, text: "Encryption at rest uses AWS KMS keys and covers backups, snapshots and replicas in the cluster.", source: "https://docs.aws.amazon.com/documentdb/latest/devguide/what-is.html#overview" }
  - id: mongodb-api
    text: "Amazon DocumentDB runs MongoDB-compatible databases: applications can keep the code, drivers and tools they use with MongoDB."
    source: https://docs.aws.amazon.com/documentdb/latest/devguide/what-is.html
  - id: mysql-aurora
    text: "A MySQL application fits a MySQL-compatible engine such as Amazon Aurora MySQL, which works with the code, tools and applications used with MySQL databases."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html
  - id: use-cases
    text: "AWS lists user profiles and content management among document database use cases, because documents can hold different attributes without a fixed schema."
    source: https://docs.aws.amazon.com/documentdb/latest/devguide/document-database-use-cases.html
  - id: field-queries
    text: "A document database can be queried by field values, including values inside nested objects, and indexes can speed up those reads; a key-value database returns the whole value for a key."
    source: https://aws.amazon.com/nosql/document/
cards:
  - id: documentdb-002
    q: "An instance-based Amazon DocumentDB cluster needs more read capacity and a failover target. What should the team add?"
    a: "Add a read replica. It can serve reads and act as a failover target."
    facts: [replicas]
  - id: documentdb-003
    q: A team needs an Amazon DocumentDB connection that follows the current primary after failover. Which endpoint should it use?
    a: The cluster endpoint. It connects to the current primary and supports failover.
    facts: [endpoint]
  - id: documentdb-004
    q: An application needs to distribute Amazon DocumentDB reads while leaving the primary free for writes. What connection approach should it consider?
    a: Use the cluster endpoint in replica set mode with an appropriate read preference and replicas.
    facts: [recommendation, replicas]
  - id: documentdb-005
    q: Does an Amazon DocumentDB reader endpoint balance individual read requests evenly?
    a: No. It balances connections, not individual requests.
    facts: [reader]
    trap: true
  - id: documentdb-007
    q: What consistency should a client expect when reading from an Amazon DocumentDB replica?
    a: Eventual consistency with the primary.
    facts: [eventual]
  - id: documentdb-012
    q: "An application uses MySQL tables and SQL joins, and the team wants a managed AWS database without code changes. Does Amazon DocumentDB fit?"
    a: "No. DocumentDB is compatible with **MongoDB**, not MySQL.\nUse a MySQL-compatible engine such as Aurora MySQL."
    trap: true
    facts: [mongodb-api, mysql-aurora]

  - id: documentdb-013
    q: "User profiles are stored as JSON with different attributes per user, and staff search them by many nested fields. Amazon DocumentDB or a key-value store?"
    a: "DocumentDB. It can query and index fields inside the documents; a key-value store suits lookups by key."
    facts: [use-cases, field-queries]
diagrams:
  - id: documentdb-instance-topology
    title: Instance-based cluster
    width: 800
    height: 300
    nodes:
      - { id: client, label: Application, icon: res-client, x: 30, y: 105, w: 140, h: 72, tone: user }
      - { id: primary, label: Primary, icon: documentdb, x: 250, y: 40, w: 140, h: 72, tone: database }
      - { id: replica, label: Replica, icon: documentdb, x: 250, y: 190, w: 140, h: 72, tone: database }
      - { id: volume, label: Cluster volume, icon: documentdb, x: 560, y: 105, w: 160, h: 72, tone: database }
    edges:
      - { from: client, to: primary, step: 1 }
      - { from: primary, to: volume, step: 2 }
      - { from: replica, to: volume, step: 3 }
    steps:
      - "The application writes through the primary."
      - "The primary writes to the shared cluster volume."
      - "Replicas read from the shared volume."
---

Amazon DocumentDB is a managed database for applications that use MongoDB. A document stores data in key-value pairs that can be nested. Instance-based clusters use replicas and endpoints to support reads and failover.

### How it works

1. Choose an instance-based or elastic cluster. In an instance-based cluster, the primary instance handles writes and reads. A replica is an additional instance that serves reads.
2. Instances use a shared cluster volume, with six copies across three Availability Zones. An Availability Zone is an isolated location within an AWS Region.
3. Connect through the cluster endpoint, a network address for the current primary. In replica set mode, a read preference can direct eligible reads to replicas.

### Exam cues

- If the question says MongoDB application, think DocumentDB, because it keeps MongoDB drivers and tools. For MySQL, think Aurora MySQL or RDS.
- If the question says more read capacity and a failover target, think replicas, because replicas serve reads and can be promoted.
- If the question says a connection must follow the primary after failover, think cluster endpoint, because it connects to the current primary.
- If the question says ad hoc queries on nested JSON fields, think DocumentDB, because it queries by field values and not only by key.

### Remember

- An instance-based cluster supports up to 15 replicas. Replica reads are eventually consistent, so they can lag behind writes.
- The reader endpoint balances connections, not individual requests.

> **Trap:** The reader endpoint balances connections, not individual read requests.
