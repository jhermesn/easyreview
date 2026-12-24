---
title: Aurora operations and troubleshooting
level: associate
order: 900
facts:
  - id: backtrack-postgres
    text: "Aurora PostgreSQL does not offer Backtrack."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Managing.Backtrack.html
  - id: replica-lag-max
    text: "AuroraReplicaLagMaximum reports the largest lag between the primary instance and any instance in the Aurora cluster."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.AuroraMonitoring.Metrics.html
  - id: replica-lag-instance
    text: "AuroraReplicaLag measures replication time for an individual reader from the writer in a single-Region Aurora cluster."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.AuroraMonitoring.Metrics.html
  - id: binlog-lag
    text: "AuroraBinlogReplicaLag measures how far an Aurora MySQL binary log replica cluster trails its replication source."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.AuroraMonitoring.Metrics.html
  - id: activity-streams
    text: "Aurora database activity streams push a near real-time record of database activity to a Kinesis data stream, for auditing and security monitoring."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/DBActivityStreams.html
  - id: activity-streams-dba
    text: "Database administrators have no access to the collection, transmission, storage and processing of activity streams."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/DBActivityStreams.html
  - id: zero-etl-data
    text: "An Aurora zero-ETL integration replicates data from an Aurora cluster to Amazon Redshift or a SageMaker lakehouse in near real time for analytics."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/zero-etl.html
cards:
  - id: aurora-061
    q: "Can an Aurora PostgreSQL cluster use Backtrack to rewind data?"
    a: "No. Aurora PostgreSQL does not support Backtrack."
    facts: [backtrack-postgres]
  - id: aurora-062
    q: "Which Aurora metrics distinguish the slowest cluster reader, one reader, and a MySQL binary log replica cluster?"
    a: "Use AuroraReplicaLagMaximum for the maximum, AuroraReplicaLag for an individual reader, and AuroraBinlogReplicaLag for the binary log replica cluster."
    facts: [replica-lag-max, replica-lag-instance, binlog-lag]
  - id: aurora-086
    q: "Row changes in Amazon Aurora must reach an analytics store in near real time. Do database activity streams deliver them?"
    a: "No. Activity streams are an audit record of database activity for security monitoring. Use a zero-ETL integration, or change data capture with AWS DMS, to move table data."
    trap: true
    facts: [activity-streams, zero-etl-data]
---
Aurora operations require checking recovery feature compatibility, monitoring replication delay and keeping an audit record of database activity.

### How it works

1. Check the engine before planning to use Backtrack. Aurora PostgreSQL does not support it.
2. Monitor `AuroraReplicaLagMaximum` for the largest lag in a cluster and `AuroraReplicaLag` for an individual reader.
3. Use `AuroraBinlogReplicaLag` for an Aurora MySQL binary log replica cluster.
4. For an audit trail, start a database activity stream. Aurora sends the activity to a Kinesis data stream, outside the control of database administrators.

| Need | Feature |
|---|---|
| Audit who did what in the database | Database activity streams |
| Table data in Amazon Redshift for analytics | Zero-ETL integration |

### Exam cues

- If the question says audit database activity in near real time and keep it from administrators, think database activity streams, because administrators cannot reach the stream.
- If the question says copy table data for analytics, rule out activity streams, because they record activity and do not replicate tables.
- If the question says use Backtrack on Aurora PostgreSQL, think unsupported, because that engine does not offer Backtrack.
- If the question says find the slowest Aurora cluster reader, think `AuroraReplicaLagMaximum`, because it reports the largest lag.
- If the question says monitor an Aurora MySQL binary log replica cluster, think `AuroraBinlogReplicaLag`, because it measures delay behind its replication source.

### Remember

- `AuroraReplicaLag` measures replication time for an individual reader.
- Aurora PostgreSQL does not offer Backtrack.

> **Trap:** Individual reader lag and MySQL binary log replica cluster lag use different metrics.
