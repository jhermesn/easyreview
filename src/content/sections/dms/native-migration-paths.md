---
title: Native database migration paths
level: professional
order: 80
facts:
  - id: native-schema
    text: "For same-engine migrations, AWS recommends considering native tools for schema migration; traditional DMS tasks do not automatically create secondary indexes, foreign keys or users."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_BestPractices.html
  - id: aurora-mysql-replica
    text: "An Aurora read replica of RDS for MySQL follows source binlogs and is promoted after source writes stop and lag reaches zero; it cannot be created if the source already has a cross-Region read replica or Secrets Manager manages its master password."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Migrating.RDSMySQL.Replica.html
  - id: snapshot-write-boundary
    text: "For an RDS for MySQL snapshot migration to Aurora, stop source writes before taking the snapshot; snapshot migration does not automatically set up replication."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Migrating.html
  - id: xtrabackup-binlogs
    text: "External MySQL can migrate to Aurora MySQL using a Percona XtraBackup backup in S3, followed by source binlog replication for changes made during migration."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Migrating.ExtMySQL.S3.html
  - id: physical-major-version
    text: "A physical MySQL-to-Aurora migration keeps the source major version; a logical migration can change the major version and requires version compatibility checks."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Migrating.html
  - id: sqlserver-native-backup
    text: "RDS for SQL Server supports native database backup and restore using full .bak backup files with S3 as the repository."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/migration-sql-server/comparison.html
  - id: homogeneous-native
    text: "DMS homogeneous data migrations automate native database tools in a serverless environment and can migrate secondary objects such as functions and stored procedures."
    source: https://docs.aws.amazon.com/dms/latest/userguide/data-migrations.html
  - id: homogeneous-selection
    text: "DMS homogeneous data migrations have no built-in data validation and no version downgrade; selection rules work for all migration types with PostgreSQL sources but only for full load with MySQL sources."
    source: https://docs.aws.amazon.com/dms/latest/userguide/data-migrations.html
  - id: snapshot-key-access
    text: "Sharing an encrypted RDS manual snapshot requires recipient access to its KMS key; snapshots encrypted with the default AWS KMS key cannot be shared."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ShareSnapshot.html
  - id: heterogeneous-path
    text: "For migration to Aurora MySQL from another engine, AWS describes schema conversion followed by DMS data migration; DMS can manage both the initial copy and ongoing replication."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Migrating.html
  - id: oracle-datapump
    text: "RDS for Oracle can import Data Pump files through Amazon S3, with no network link to the source, or through a database link, which needs connectivity to the source."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Oracle.Procedural.Importing.html
  - id: postgres-pgdump
    text: "A pg_dump script of a PostgreSQL database recreates its tables, indexes and foreign keys when loaded with psql into RDS for PostgreSQL."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/PostgreSQL.Procedural.Importing.EC2.html
  - id: export-replication
    text: "RDS for MySQL can replicate to an external MySQL database that was loaded with mysqldump, but AWS supports this only for the time an export takes. The replication should end when the export is complete."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/MySQL.Procedural.Exporting.NonRDSRepl.html
cards:
  - id: dms-057
    q: "An RDS for MySQL database must move to Aurora MySQL while following source writes. Which native migration path fits?"
    a: "Create an Aurora read replica. Stop source writes and wait for zero replica lag before promoting it."
    facts: [aurora-mysql-replica]
  - id: dms-058
    q: "Does an RDS for MySQL snapshot migration to Aurora automatically replicate writes that happen after the snapshot?"
    a: "No. Stop writes before the snapshot, or choose a replication-based path when later changes must be captured."
    facts: [snapshot-write-boundary]
    trap: true
  - id: dms-059
    q: "A self-managed MySQL database has a large physical backup and must keep accepting writes during migration to Aurora MySQL. Which path fits?"
    a: "Restore a Percona XtraBackup backup from S3, then apply later source changes through binlog replication."
    facts: [xtrabackup-binlogs]
  - id: dms-060
    q: "Can a physical MySQL-to-Aurora migration also change the MySQL major version?"
    a: "No. Physical migration keeps the source major version. Consider a compatible logical migration for a major-version change."
    facts: [physical-major-version]
    trap: true
  - id: dms-061
    q: "A SQL Server database has a full .bak backup that must be restored into RDS for SQL Server. Which AWS-native path fits?"
    a: "Use RDS native backup and restore with the backup file in S3."
    facts: [sqlserver-native-backup]
  - id: dms-062
    q: "An AWS DMS same-engine migration must automate native tools and include stored procedures. Which migration feature should be considered?"
    a: "Homogeneous data migrations. They run native tools in a serverless environment and support secondary objects."
    facts: [homogeneous-native]
  - id: dms-063
    q: "Does an AWS DMS homogeneous data migration include the traditional task data-validation feature?"
    a: "No. Homogeneous data migrations have no built-in data validation tool."
    facts: [homogeneous-selection]
    trap: true
  - id: dms-064
    q: "An encrypted RDS manual snapshot uses the default AWS KMS key. Can it be shared directly across accounts?"
    a: "No. Snapshots encrypted with that key cannot be shared. A shareable encrypted snapshot also needs recipient access to its KMS key."
    facts: [snapshot-key-access]
    trap: true
  - id: dms-070
    q: "An Oracle export must be imported into Amazon RDS for Oracle and there is no network link to the source. Which path fits?"
    a: "Data Pump through Amazon S3. The database link route needs connectivity to the source."
    facts: [oracle-datapump]
  - id: dms-071
    q: "A small PostgreSQL database must move to Amazon RDS for PostgreSQL with its indexes and foreign keys, and writes can stop. Which native tools fit?"
    a: "`pg_dump` to create the script and `psql` to load it. The script recreates tables, indexes and foreign keys."
    facts: [postgres-pgdump]
  - id: dms-085
    q: "A company wants an on-premises MySQL server to stay a permanent replica of Amazon RDS for MySQL through native replication. Is that supported?"
    a: "No. Replication to an external MySQL database is supported only **during an export**: load a mysqldump copy, let replication catch up, then stop it."
    trap: true
    facts: [export-replication]
---
Native database migration paths can preserve engine-specific structures and avoid unnecessary conversion. Choose by source and target compatibility, the initial copy method and how writes made during the move will reach the target.

### How it works

1. For the same engine, consider native schema tools and DMS homogeneous data migrations. Homogeneous migrations automate native tools and secondary objects but have different selection and validation limits from traditional DMS tasks.
2. For RDS for MySQL to Aurora MySQL, choose an Aurora read replica when replication must continue. Stop source writes and wait for zero lag before promotion. A snapshot path requires stopping writes before taking the snapshot and does not automatically establish replication.
3. For external MySQL, restore a Percona XtraBackup backup from S3 and follow with binlog replication. Use a compatible logical path if the migration must also change the major version.
4. For SQL Server full backups, use RDS native restore from S3. For another engine moving to Aurora MySQL, convert the schema and use DMS for the initial load and ongoing changes.
5. For Oracle, move Data Pump files through S3 or a database link. For PostgreSQL, a `pg_dump` script loaded with `psql` recreates indexes and foreign keys.
6. When sharing an encrypted RDS snapshot, check the key as well as snapshot permissions. The default AWS KMS key cannot be used for shared snapshots.

| Situation | Path to consider |
| --- | --- |
| RDS for MySQL with writes continuing | Aurora read replica, then promotion after writes stop and lag drains. |
| RDS for MySQL with writes stopped | Snapshot migration to Aurora. |
| External MySQL physical copy | XtraBackup in S3, then binlog replication. |
| SQL Server full .bak file | RDS native restore through S3. |
| Oracle to RDS for Oracle | Data Pump through S3 or a database link. |
| PostgreSQL to RDS for PostgreSQL | `pg_dump` and `psql` for a dump-and-load move. |
| Same-engine native-tool automation | DMS homogeneous data migrations. |
| Different engine to Aurora MySQL | Schema conversion followed by DMS migration. |

### Exam cues

- If the question says RDS for MySQL to Aurora with changes continuing, think Aurora read replica, because it follows source binlogs.
- If the question says a major-version change during MySQL migration, think compatible logical migration, because physical restore keeps the major version.
- If the question says stored procedures through automated native tools, think DMS homogeneous migrations, because they include secondary objects.

### Remember

- Aurora read replica promotion requires stopped source writes and zero replica lag.
- A source with a cross-Region read replica or a Secrets Manager managed master password cannot use that Aurora replica path.
- Homogeneous migrations lack built-in data validation and do not support version downgrades.
- Homogeneous MySQL selection rules apply to full load only; PostgreSQL supports all migration types.
- RDS for MySQL replicates to an external MySQL server only for the time of an export.

> **Trap:** Traditional DMS tasks and homogeneous data migrations have different capabilities. Do not assume their secondary-object handling, selection rules or validation support are interchangeable.
