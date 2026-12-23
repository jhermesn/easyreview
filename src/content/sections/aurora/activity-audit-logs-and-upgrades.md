---
title: Activity audit, logs and engine upgrades
level: professional
order: 920
facts:
  - id: das
    text: "Database activity streams give a near real-time record of the activity in an Aurora cluster, such as connections and SQL statements."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/DBActivityStreams.html
  - id: das-kinesis
    text: "Aurora creates a Kinesis data stream and pushes the activity to it; Amazon Data Firehose, AWS Lambda or a compliance application can read the stream and store the data."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/DBActivityStreams.html#DBActivityStreams.Overview.how-they-work
  - id: das-dba
    text: "Database administrators have no access to the collection, transmission, storage and processing of activity streams, which protects the audit record against internal threats."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/DBActivityStreams.html#DBActivityStreams.Overview
  - id: das-kms
    text: "Activity stream records are always encrypted: a consumer uses the KMS key of the stream to decrypt the data key, and the data key to decrypt the records."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/DBActivityStreams.AuditLog.html#DBActivityStreams.AuditLog.topLevel
  - id: das-modes
    text: "Asynchronous mode puts database performance first and can lose records on an error. Synchronous mode, for Aurora PostgreSQL only, makes a session wait until its event is durable."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/DBActivityStreams.html#DBActivityStreams.Overview.sync-mode
  - id: das-global
    text: "In an Aurora global database, each cluster needs its own activity stream, which goes to a Kinesis stream in the Region of that cluster."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/DBActivityStreams.html#DBActivityStreams.Overview.requirements
  - id: log-export
    text: "Aurora MySQL can publish general, slow query, audit and error logs to CloudWatch Logs. Error logs are on by default; the others must be enabled first."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Integrating.CloudWatch.html
  - id: data-api-trail
    text: "CloudTrail records calls to the RDS Data API as data events, which are off by default; the events show who called, but not the SQL statement, database name or schema name."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/logging-using-cloudtrail-data-api.html
  - id: upgrade-cluster
    text: "An engine upgrade applies to all the instances of an Aurora cluster and can cause a brief outage, so AWS recommends the maintenance window or a quiet period."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_UpgradeDBInstance.PostgreSQL.html
  - id: zdp
    text: "Zero-downtime patching keeps application sessions during many minor upgrades and patches; the engine restart lowers throughput for a few seconds to about one minute."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_UpgradeDBInstance.PostgreSQL.MinorUpgrade.html#USER_UpgradeDBInstance.PostgreSQL.Minor.zdp
  - id: blue-green
    text: "An Aurora blue/green deployment runs the old and the upgraded cluster side by side and replicates data until you switch over."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Updates.Patching.html#AuroraMySQL.UpgradingMinor.BlueGreen
  - id: lab-mode
    text: "Aurora lab mode turned on features that were off by default, for development and test only; it was removed in Aurora MySQL version 3 and version 8.4."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Updates.LabMode.html
cards:
  - id: aurora-075
    q: "Auditors want a near real-time record of all SQL activity in an Amazon Aurora cluster, and database administrators must not be able to change it. Which feature fits?"
    a: "**Database activity streams.**\nAurora pushes the activity to a Kinesis data stream, outside the control of the administrators."
    facts: [das, das-kinesis, das-dba]
  - id: aurora-076
    q: "An AWS Lambda function reads an Aurora database activity stream, but the records are unreadable text. What does it need?"
    a: "**Permission to use the KMS key of the stream, and code that decrypts the records.**\nActivity streams are always encrypted."
    facts: [das-kms]
  - id: aurora-077
    q: "For an Amazon Aurora cluster, a complete audit record matters more than database speed. Which activity stream mode fits, and for which engine?"
    a: "**Synchronous mode, on Aurora PostgreSQL only.**\nEach session waits until its event is durable. Aurora MySQL has only the asynchronous mode."
    trap: true
    facts: [das-modes]
  - id: aurora-078
    q: "CloudTrail logs the RDS Data API calls to an Amazon Aurora cluster. Can the team read there the SQL statement that a user ran?"
    a: "**No.** The events show the caller, the operation and the time, not the SQL.\nUse database activity streams or the database audit log for the statements."
    trap: true
    facts: [data-api-trail, das, log-export]
  - id: aurora-079
    q: "An application on Amazon Aurora MySQL is slow, and the team wants to search slow queries and set alarms on them. What do they configure?"
    a: "**Enable the slow query log and publish it to CloudWatch Logs.**\nOnly the error log is on by default."
    facts: [log-export]
  - id: aurora-080
    q: "A reader of an Amazon Aurora cluster should run a newer engine version first, as a test. Is that possible inside the cluster?"
    a: "**No.** An engine upgrade applies to all the instances of the cluster.\nUse a blue/green deployment to test the new version beside the old one."
    trap: true
    facts: [upgrade-cluster, blue-green]
  - id: aurora-081
    q: "A company needs a major upgrade of an Amazon Aurora cluster with a fast switch to the new version. Which approach fits?"
    a: "**A blue/green deployment.**\nThe upgraded cluster stays in sync beside the old one until the switchover.\nAn upgrade in place can take the cluster offline."
    facts: [blue-green, upgrade-cluster]
  - id: aurora-082
    q: "A global Amazon Aurora database has an activity stream on its primary cluster only. Is activity in the secondary Region recorded?"
    a: "**No.** Start a stream on each cluster.\nEach one writes to a Kinesis stream in its own Region."
    trap: true
    facts: [das-global]
---
Aurora has several records of what happens in a database, and they answer different questions. Engine upgrades are the other planned event to design for, because they touch the whole cluster.

### How it works

1. Start a database activity stream on the cluster with a KMS key.
2. Aurora creates a Kinesis data stream and sends encrypted records to it in near real time.
3. Firehose, Lambda or a compliance tool reads the stream, decrypts the records, stores them or raises an alert.
4. For performance work, enable the slow query log and publish it to CloudWatch Logs.

| Question | Source |
|---|---|
| Which SQL ran, from which session, in near real time | Database activity streams |
| Which queries are slow | Slow query log in CloudWatch Logs |
| Who called the Data API, and when | CloudTrail data events |

| Upgrade need | Choice |
|---|---|
| Minor version or patch with little impact | Upgrade in place, with zero-downtime patching where supported |
| Major version with a fast switch and a test first | Blue/green deployment |

### Exam cues

- If the question says audit database activity separately from the administrators, think database activity streams, because they have no access to the stream.
- If the question says find slow SQL in Aurora MySQL, think slow query log in CloudWatch Logs, because the log records those statements.
- If the question says the SQL text is missing in CloudTrail, think activity streams or audit logs, because Data API events leave it out.
- If the question says upgrade with a short interruption, think blue/green deployment, because an upgrade in place touches every instance of the cluster.

### Remember

- Activity streams: Kinesis Data Streams plus a KMS key, one stream per cluster.
- Synchronous mode is for Aurora PostgreSQL only.
- Lab mode no longer exists in Aurora MySQL version 3 and version 8.4.

> **Trap:** CloudTrail does not record the SQL that runs in Aurora. It records API calls.
