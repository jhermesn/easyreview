---
title: "PLACEHOLDER rds/design-details-4"
level: associate
order: 910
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
    text: "In the receiving account, copy a shared encrypted RDS snapshot before restoring it; re-encrypting the copy with a destination-account KMS key removes dependence on the source account's key."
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
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
