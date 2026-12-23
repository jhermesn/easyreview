---
{
  "title": "Global database, streams and search",
  "level": "professional",
  "order": 30,
  "facts": [
    {
      "id": "global-writes",
      "text": "A Neptune global database has one primary Region accepting writes and up to five read-only secondary clusters in other Regions.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/neptune-global-database.html"
    },
    {
      "id": "storage-replication",
      "text": "Global replication is performed by cluster storage rather than the database engine, typically with less than one second of latency and little primary-cluster performance impact.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/neptune-global-database.html"
    },
    {
      "id": "failover",
      "text": "Managed planned failover moves the primary to a secondary Region without data loss; after a primary-Region outage, detach and promote a secondary and connect write clients to its endpoint.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/neptune-global-database.html"
    },
    {
      "id": "global-limits",
      "text": "Neptune global databases exclude db.t3.medium and db.t4g.medium instances, and secondary clusters do not support auto scaling.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/neptune-global-database.html"
    },
    {
      "id": "secondary-scale",
      "text": "Each read-only secondary Neptune cluster can contain up to 16 reader instances to serve local reads.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/neptune-global-database.html"
    },
    {
      "id": "stream-access",
      "text": "Neptune Streams records changes with their transaction and serves them through an HTTP REST API with no native Lambda trigger; disabling Streams makes existing log data inaccessible at once.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/streams.html"
    },
    {
      "id": "stream-settings",
      "text": "Streams keeps changes one week by default, configurable from 1 to 90 days from engine 1.2.0.0, and adds I/O and storage cost plus some write and read overhead.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/streams.html"
    },
    {
      "id": "stream-targets",
      "text": "Neptune Streams can maintain copies of graph data in other stores, including OpenSearch, ElastiCache and S3.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/streams.html"
    },
    {
      "id": "full-text",
      "text": "Neptune integrates OpenSearch full-text search into Gremlin and SPARQL queries; the replication process does not copy blank RDF nodes.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/full-text-search.html"
    },
    {
      "id": "local-replicas",
      "text": "A Neptune cluster fails over automatically to one of up to 15 read replicas.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/intro.html"
    },
    {
      "id": "cluster-copy",
      "text": "A streams consumer application can replicate one Neptune cluster to another.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/streams-consumer-setup.html"
    },
    {
      "id": "search-vpc",
      "text": "The CloudFormation full-text search setup runs a polling Lambda function in a VPC and takes the endpoint of the OpenSearch service in that VPC.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/full-text-search-cfn-create.html"
    },
    {
      "id": "search-existing",
      "text": "To add full-text search to an existing Neptune database, enable Streams, clone the database and load the OpenSearch domain once from the clone.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/full-text-search-cfn-enabling.html"
    },
    {
      "id": "search-checkpoint",
      "text": "When writes cannot pause, record the last stream event of the clone and start the continuous synchronization from the original database at that checkpoint.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/full-text-search-cfn-enabling.html"
    },
    {
      "id": "continuous-backup",
      "text": "Neptune backups are automatic, continuous and incremental, and allow a restore to any point in a retention period of 1 to 35 days.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/backup-restore.html"
    },
    {
      "id": "backup-default",
      "text": "The default Neptune backup retention period is one day, and automated backups cannot be turned off; a manual snapshot keeps data for longer.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/backup-restore.html"
    }
  ],
  "cards": [
    {
      "id": "neptune-014",
      "q": "Can an application write to the nearest secondary Region of a Neptune global database?",
      "a": "No. Writes go to the primary cluster endpoint; secondary Regions serve reads.",
      "facts": [
        "global-writes"
      ],
      "trap": true
    },
    {
      "id": "neptune-015",
      "q": "A Neptune global database must relocate its primary for planned maintenance without losing data. Which operation fits?",
      "a": "Managed planned failover to a secondary Region.",
      "facts": [
        "failover"
      ]
    },
    {
      "id": "neptune-016",
      "q": "A Neptune global primary Region is unavailable. What recovery action and client change are needed?",
      "a": "Detach and promote a secondary, then connect write clients to that cluster endpoint.",
      "facts": [
        "failover"
      ]
    },
    {
      "id": "neptune-017",
      "q": "Are Neptune global database secondary reads guaranteed to reflect a primary write immediately?",
      "a": "No. Storage replication typically takes less than a second, so replication lag still exists.",
      "facts": [
        "storage-replication"
      ],
      "trap": true
    },
    {
      "id": "neptune-018",
      "q": "A Neptune global database design relies on automatic scaling of secondary clusters. Is that supported?",
      "a": "No. Secondary clusters do not support auto scaling; plan their reader capacity.",
      "facts": [
        "global-limits",
        "secondary-scale"
      ],
      "trap": true
    },
    {
      "id": "neptune-019",
      "q": "How long does Neptune Streams keep changes by default, and what configurable range is available?",
      "a": "One week by default. From engine 1.2.0.0, configure 1 to 90 days with neptune_streams_expiry_days.",
      "facts": [
        "stream-settings"
      ]
    },
    {
      "id": "neptune-020",
      "q": "Can Neptune Streams directly trigger a Lambda function through a native stream integration?",
      "a": "No. A consumer must retrieve the change records through the HTTP REST API.",
      "facts": [
        "stream-access"
      ],
      "trap": true
    },
    {
      "id": "neptune-021",
      "q": "A Neptune RDF workload adds OpenSearch full-text search. Which replication limitation affects blank nodes?",
      "a": "Blank RDF nodes are not replicated to OpenSearch by the documented integration.",
      "facts": [
        "full-text"
      ]
    },
    {
      "id": "neptune-024",
      "q": "A Neptune cluster needs read scaling and automatic failover inside one Region. Is a global database required?",
      "a": "No. Add read replicas; Neptune fails over to one of them.\nA global database is for other Regions.",
      "trap": true,
      "facts": [
        "local-replicas",
        "global-writes"
      ]
    },
    {
      "id": "neptune-025",
      "q": "Where must the OpenSearch endpoint be when the CloudFormation setup links it to Neptune full-text search?",
      "a": "In the VPC used by the polling Lambda function that sends the changes.",
      "facts": [
        "search-vpc"
      ]
    },
    {
      "id": "neptune-026",
      "q": "An existing Neptune graph must gain OpenSearch full-text search while writes continue. How are existing data and new changes kept without a gap?",
      "a": "Enable Streams, clone the database and load OpenSearch from the clone. Then start the stream consumer at the checkpoint recorded on the clone.\nStreams alone does not copy the data that existed before it was enabled.",
      "facts": [
        "search-existing",
        "search-checkpoint",
        "stream-access"
      ]
    },
    {
      "id": "neptune-028",
      "q": "An Amazon Neptune cluster must allow a restore to any moment in the last 30 days. What must be configured?",
      "a": "Set the backup retention period to 30 days. It can be 1 to 35 days, and the default is one day.\nBackups are already automatic and continuous. Use a manual snapshot to keep data for longer.",
      "facts": [
        "continuous-backup",
        "backup-default"
      ]
    }
  ],
  "diagrams": [
    {
      "id": "neptune-global-recovery",
      "title": "Regional reads and recovery",
      "width": 800,
      "height": 190,
      "nodes": [
        {
          "id": "primary",
          "label": "Primary Region",
          "sub": "Writes and reads",
          "icon": "neptune",
          "x": 70,
          "y": 60,
          "w": 250,
          "h": 86,
          "tone": "database"
        },
        {
          "id": "secondary",
          "label": "Secondary Region",
          "sub": "Read-only cluster",
          "icon": "neptune",
          "x": 480,
          "y": 60,
          "w": 250,
          "h": 86,
          "tone": "database"
        }
      ],
      "edges": [
        {
          "from": "primary",
          "to": "secondary",
          "step": 1
        },
        {
          "from": "secondary",
          "to": "primary",
          "step": 2,
          "dashed": true
        }
      ],
      "steps": [
        "Storage replicates writes to the read-only secondary, typically with latency below one second.",
        "If the primary Region fails, detach and promote a secondary and point write clients to its endpoint. The arrow marks recovery, not reverse replication."
      ],
      "facts": [
        "global-writes",
        "storage-replication",
        "failover"
      ]
    }
  ]
}
---
Neptune global databases place read-only graph copies near distant readers and provide a regional recovery path. Neptune Streams exposes changes for downstream copies, including stores used for full-text search.

### How it works

1. Send writes to the primary cluster endpoint. Storage replicates those changes to secondary Regions, which serve local reads.
2. For planned relocation, use managed planned failover. For a Region outage, detach and promote a secondary and update write clients to its endpoint.
3. Enable Streams for downstream change capture. Consumers retrieve sequential records through the HTTP REST API.
4. Use the changes to maintain another store or another Neptune cluster. OpenSearch integration adds full-text search to Gremlin and SPARQL queries.
   For a graph that already has data, load the search domain from a clone first, then start the consumer at the checkpoint of the clone so that writes never stop.
5. Budget stream I/O and storage, and balance stream consumption against graph operations because they share database resources.

| Need | Mechanism | Boundary |
|---|---|---|
| Nearby reads in another Region | Global secondary cluster | Read-only until promoted |
| In-Region reads and failover | Up to 15 read replicas | Same Region |
| Planned primary relocation | Managed planned failover | No data loss |
| Cache or search copy | Streams consumer | Consumer retrieves changes through HTTP |

### Exam cues

- If the question says worldwide graph reads and regional recovery, think Neptune global database, because it combines secondary clusters with a promotion path.
- If the question says a cache must follow graph updates, think Neptune Streams, because it exposes the ordered change log.
- If the question says full-text search inside Gremlin or SPARQL, think OpenSearch integration, because Neptune can use its text index in graph queries.

### Remember

- One primary Region; up to five secondary clusters in other Regions.
- A read-only secondary cluster supports up to 16 reader instances.
- The full-text setup keeps the poller and the OpenSearch endpoint in the VPC.
- Streams defaults to one week; supported engines allow 1 to 90 days.
- Secondary auto scaling is unsupported; `db.t3.medium` and `db.t4g.medium` are excluded.
- Continuous backups restore any point in the retention period: 1 to 35 days, one day by default.

> **Trap:** Typical replication latency below one second is not a guarantee of immediate cross-Region visibility.

> **Trap:** Neptune Streams has no native Lambda stream trigger. Disabling Streams immediately makes its log inaccessible.
