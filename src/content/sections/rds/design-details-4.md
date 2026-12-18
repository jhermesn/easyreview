---
title: Engine security and snapshot sharing
level: associate
order: 910
revised:
  - date: 2026-12-17
    note: A shared encrypted RDS snapshot can be restored directly when the source KMS key remains accessible.
    cards: []
facts:
  - id: force-ssl
    text: "To require encrypted connections, set rds.force_ssl to 1 for RDS for SQL Server (a static parameter, so reboot) or require_secure_transport to ON for RDS for MySQL (no reboot needed) in the DB parameter group."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/SQLServer.Concepts.General.SSL.Using.html#SQLServer.Concepts.General.SSL.Forcing
  - id: tde
    text: "RDS for Oracle and RDS for SQL Server also support Transparent Data Encryption (TDE), an engine feature with its own keys that can run alongside RDS encryption at rest."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html
  - id: mysql-replica-upgrade
    text: "For a reduced-downtime RDS MySQL upgrade, upgrade a read replica, suspend source writes, promote the replica and redirect writes."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.MySQL.ReducedDowntime.html
  - id: aurora-mysql-tls
    text: "To require TLS connections for Aurora MySQL, set require_secure_transport to ON in the DB cluster parameter group."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Security.html
  - id: aurora-pg-tls
    text: "To require TLS connections for Aurora PostgreSQL, set rds.force_ssl to 1 in the DB cluster parameter group."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraPostgreSQL.Security.html
  - id: share-manual-only
    text: "Automated RDS snapshots cannot be shared directly; copy an automated snapshot to a manual snapshot before sharing it."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ShareSnapshot.html
  - id: share-cmk
    text: An RDS snapshot encrypted with the account's default AWS managed key can't be shared; copy it with a customer managed key, share that copy, and give the target account access to the key.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/share-encrypted-snapshot.html#share-encrypted-snapshot
  - id: copy-shared-encrypted
    text: "A receiving account can restore a shared encrypted RDS snapshot directly or copy it with a destination-account KMS key to avoid dependence on the source key."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/share-encrypted-snapshot.html
cards:
  - id: rds-065
    q: "All connections to an RDS for SQL Server instance must use SSL. Which setting enforces it?"
    a: "Set rds.force_ssl to 1 in its DB parameter group and reboot, because the parameter is static. (For RDS for MySQL the parameter is require_secure_transport.)"
    facts: [force-ssl]
  - id: rds-077
    q: "A company runs RDS for SQL Server and its auditors require the database engine itself to encrypt data files. Which feature fits?"
    a: "**Transparent Data Encryption (TDE)**, available on RDS for Oracle and RDS for SQL Server.\nIt uses its own keys and can run alongside RDS encryption at rest."
    facts: [tde]
  - id: rds-112
    q: "How can a team reduce downtime during an RDS for MySQL major version upgrade?"
    a: "Upgrade a read replica, suspend source writes at cutover, promote it and redirect writes."
    facts: [mysql-replica-upgrade]
  - id: rds-123
    q: "Which cluster parameter group settings enforce TLS connections for Aurora MySQL and Aurora PostgreSQL?"
    a: "Set `require_secure_transport` to `ON` for Aurora MySQL, and set `rds.force_ssl` to `1` for Aurora PostgreSQL, in the DB cluster parameter group."
    facts: [aurora-mysql-tls, aurora-pg-tls]
  - id: rds-124
    q: "A team needs to share an encrypted automated RDS snapshot with another AWS account so the target account can restore it without relying on the source KMS key. What steps are required?"
    a: "Copy the automated snapshot to a manual snapshot encrypted with a shared customer managed KMS key, share it with the target account, then copy it in the target account using a destination KMS key before restoring."
    facts: [share-manual-only, share-cmk, copy-shared-encrypted]
---
RDS and Aurora use engine-specific connection settings. RDS also has engine-level encryption options, a reduced-downtime MySQL upgrade path and snapshot-sharing steps.

### How it works

1. For RDS for SQL Server, set `rds.force_ssl` to `1` in the DB parameter group and reboot because the parameter is static. For RDS for MySQL, set `require_secure_transport` to `ON`; no reboot is needed.
2. For Aurora MySQL, set `require_secure_transport` to `ON` in the DB cluster parameter group. For Aurora PostgreSQL, set `rds.force_ssl` to `1` there.
3. RDS for Oracle and RDS for SQL Server support Transparent Data Encryption (TDE). TDE uses its own keys and can run alongside RDS encryption at rest.
4. To reduce downtime for an RDS for MySQL upgrade, upgrade a read replica, suspend writes to the source, promote the replica, then redirect writes.
5. To share an RDS snapshot, first copy an automated snapshot to a manual one. An encrypted snapshot using the account's default AWS managed key cannot be shared. Copy it using a customer managed key and give the target account access to that key. The receiving account can restore the shared snapshot directly, or copy it with a destination-account KMS key to avoid depending on the source key.

### Exam cues

- If the question says require SSL for RDS for SQL Server, think `rds.force_ssl = 1` and a reboot, because the parameter is static.
- If the question says require secure connections for RDS for MySQL, think `require_secure_transport = ON`, because this setting does not need a reboot.
- If the question says enforce TLS for Aurora MySQL or Aurora PostgreSQL, think of the matching DB cluster parameter, because each engine uses a different setting.
- If the question says the RDS for Oracle or RDS for SQL Server engine must encrypt data, think TDE, because it is an engine feature that can run with RDS encryption at rest.
- If the question says reduce downtime for an RDS for MySQL upgrade, think upgrade and promote a read replica after suspending source writes, because that is the documented cutover sequence.
- If the question says share an automated snapshot or a default-key encrypted snapshot, think copy it to a manual snapshot or customer-key copy first, because those original snapshots cannot be shared directly.
- If the question says restore a shared encrypted snapshot without relying on the source key, think copy it in the receiving account with a destination KMS key, because the copy removes that dependency.

### Remember

- RDS for SQL Server uses a static parameter and needs a reboot; RDS for MySQL does not need a reboot for its transport security setting.
- Aurora MySQL and Aurora PostgreSQL use different DB cluster parameter settings to require TLS.
- TDE is available for RDS for Oracle and RDS for SQL Server and uses its own keys.
- Snapshot sharing uses a manual snapshot and a customer managed key; a destination-key copy avoids dependence on the source key.

> **Trap:** Do not treat TDE as a replacement for RDS encryption at rest. For snapshot sharing, an automated snapshot or a snapshot encrypted with the account's default AWS managed key is not directly shareable, and a direct restore of a shared encrypted snapshot depends on access to the source key.
