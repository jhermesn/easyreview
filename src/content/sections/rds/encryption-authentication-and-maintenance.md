---
title: Encryption, authentication and maintenance
level: associate
order: 70
facts:
  - id: kms
    text: Amazon RDS encrypts DB instances at rest with an AWS KMS key, either the AWS managed key for RDS (the default) or a customer managed key you choose when creating the instance.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html#Overview.Encryption.Overview
  - id: encrypt-existing
    text: To encrypt an unencrypted RDS DB instance or change its KMS key, copy a manual snapshot with encryption enabled and restore it, or use a blue/green deployment with an encrypted green environment.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html#Overview.Encryption.Limitations
  - id: key-fixed
    text: Once an encrypted RDS DB instance exists, you can't change the KMS key it uses.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html#Overview.Encryption.Limitations
  - id: share-cmk
    text: An RDS snapshot encrypted with the account's default AWS managed key can't be shared; copy it with a customer managed key, share that copy, and give the target account access to the key.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/share-encrypted-snapshot.html#share-encrypted-snapshot
  - id: share-public
    text: Encrypted RDS snapshots can't be shared publicly.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/share-encrypted-snapshot.html#share-encrypted-snapshot
  - id: tls
    text: SSL/TLS connections encrypt data moving between a client and an RDS DB instance and can verify the server's identity with its certificate.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html#UsingWithRDS.SSL
  - id: maz-os
    text: In a Multi-AZ deployment, RDS applies operating system updates to the standby first, promotes it to primary, then updates the old primary, which becomes the new standby.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.Maintenance.html#USER_UpgradeDBInstance.Maintenance.Multi-AZ
  - id: maz-engine
    text: A database engine upgrade on a Multi-AZ RDS instance modifies the primary and standby at the same time, so the database is unavailable until the upgrade finishes.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.Maintenance.html#USER_UpgradeDBInstance.Maintenance.Multi-AZ
  - id: force-ssl
    text: "To require encrypted connections, set rds.force_ssl to 1 for RDS for SQL Server (a static parameter, so reboot) or require_secure_transport to ON for RDS for MySQL (no reboot needed) in the DB parameter group."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/SQLServer.Concepts.General.SSL.Using.html#SQLServer.Concepts.General.SSL.Forcing
  - id: replica-encryption
    text: "A read replica matches its source in encryption state. Replicas of unencrypted instances cannot be encrypted; replicas of encrypted instances cannot be unencrypted."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html#Overview.Encryption.Limitations
  - id: log-export
    text: "RDS can publish database logs, such as the MySQL audit, error, general and slow query logs, to CloudWatch Logs, where they are kept until a retention period is set."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.Procedural.UploadtoCloudWatch.html#rds-integration-cw-logs
  - id: auto-minor-upgrade
    text: "RDS major version upgrades are always started manually; minor version upgrades can be applied manually or automatically by turning on Auto minor version upgrade."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.Upgrading.html
  - id: tde
    text: "RDS for Oracle and RDS for SQL Server also support Transparent Data Encryption (TDE), an engine feature with its own keys that can run alongside RDS encryption at rest."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html
  - id: cross-region-key
    text: "KMS keys belong to one Region, so copying an encrypted DB snapshot or creating an encrypted read replica in another Region requires a KMS key in the destination Region."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html
  - id: encryption-scope
    text: "RDS encryption at rest covers the DB instance storage plus its logs, automated backups, read replicas and snapshots."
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
  - id: copy-shared-encrypted
    text: "In the receiving account, copy a shared encrypted RDS snapshot before restoring it; re-encrypting the copy with a destination-account KMS key removes dependence on the source account's key."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/share-encrypted-snapshot.html
  - id: iam-connect-resource
    text: "An IAM policy authorizes RDS IAM database authentication with rds-db:connect on a resource ARN identifying the DB instance resource ID and database user name."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.IAMPolicy.html
  - id: rds-pg-force-ssl
    text: "For RDS for PostgreSQL, setting rds.force_ssl to 1 in the DB parameter group requires TLS connections."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/PostgreSQL.Concepts.General.SSL.html
  - id: no-direct-encrypted-restore
    text: "RDS cannot restore an unencrypted backup or snapshot directly to an encrypted DB instance."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html#Overview.Encryption.Limitations
  - id: no-disable-encryption
    text: "Encryption cannot be turned off on an existing encrypted RDS DB instance."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html#Overview.Encryption.Limitations
  - id: mandatory-optional-os
    text: "RDS applies mandatory operating system updates after their apply date during a maintenance window; optional operating system updates require customer action."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.Maintenance.html
  - id: maintenance-status
    text: "The RDS console shows pending maintenance and its status for each DB instance."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.Maintenance.html
cards:
  - id: rds-048
    q: A production RDS for MySQL instance was created without encryption. Compliance now requires encryption at rest. What is the supported path?
    a: "Take a manual snapshot, copy it with encryption enabled (KMS key), restore a new instance from it, and switch over.\nA blue/green deployment with an encrypted green environment also works."
    trap: true
    facts: [encrypt-existing, kms]
  - id: rds-049
    q: An encrypted RDS snapshot must be shared with another AWS account, but sharing fails. The snapshot uses the default aws/rds key. What fixes it?
    a: "Copy the snapshot with a customer managed KMS key, share the copy, and grant the other account use of that key."
    facts: [share-cmk]
  - id: rds-051
    q: How does a Multi-AZ RDS deployment reduce downtime during operating system maintenance?
    a: "RDS patches the standby, fails over to it, then patches the old primary, which becomes the standby."
    facts: [maz-os]
  - id: rds-052
    q: A team expects a database engine version upgrade on a Multi-AZ RDS instance to cause no downtime. Is that right?
    a: "No. Engine upgrades modify primary and standby together, so the database is down until the upgrade completes."
    trap: true
    facts: [maz-engine]
  - id: rds-053
    q: Can you switch an existing encrypted RDS instance to a different KMS key in place?
    a: "No. The key is fixed; copy a snapshot with the new key and restore, or use blue/green."
    facts: [key-fixed, encrypt-existing]
  - id: rds-054
    q: Which mechanism encrypts data in transit between an application and an Amazon RDS database?
    a: "SSL/TLS connections to the DB instance."
    facts: [tls]
  - id: rds-065
    q: "All connections to an RDS for SQL Server instance must use SSL. Which setting enforces it?"
    a: "Set rds.force_ssl to 1 in its DB parameter group and reboot, because the parameter is static. (For RDS for MySQL the parameter is require_secure_transport.)"
    facts: [force-ssl]
  - id: rds-070
    q: "Can you create an encrypted read replica to get an encrypted copy of an unencrypted RDS instance?"
    a: "No. A replica follows the source encryption state. Encrypt a snapshot copy and restore it, or use a blue/green deployment."
    trap: true
    facts: [replica-encryption]
  - id: rds-071
    q: "Auditors need RDS for MySQL audit logs searchable and retained for a year. What do you configure?"
    a: "Publish the audit log to CloudWatch Logs and set the log group retention to a year."
    facts: [log-export]
  - id: rds-077
    q: "A company runs RDS for SQL Server and its auditors require the database engine itself to encrypt data files. Which feature fits?"
    a: "**Transparent Data Encryption (TDE)**, available on RDS for Oracle and RDS for SQL Server.\nIt uses its own keys and can run alongside RDS encryption at rest."
    facts: [tde]
  - id: rds-078
    q: "Copying an encrypted RDS snapshot from us-east-1 to eu-west-1 fails when the team selects the source KMS key. What is required?"
    a: "A **KMS key in the destination Region** (eu-west-1). KMS keys are Regional, so a cross-Region copy or encrypted read replica must use a key from the target Region."
    facts: [cross-region-key]
  - id: rds-083
    q: "An RDS DB instance is encrypted at rest with KMS. Which related data is also encrypted?"
    a: "Its **logs, automated backups, read replicas and snapshots**, along with the instance storage."
    facts: [encryption-scope]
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
  - id: rds-126
    q: "An application role must connect as a configured database user through Amazon RDS IAM database authentication. Which IAM permission and resource scope authorize that connection?"
    a: "Allow `rds-db:connect` on the database-user ARN containing the DB instance resource ID and that database user name."
    facts: [iam-connect-resource]
  - id: rds-136
    q: "How can a team require TLS for RDS for PostgreSQL connections?"
    a: "Set rds.force_ssl to 1 in the DB parameter group."
    facts: [rds-pg-force-ssl]
  - id: rds-138
    q: "Can Amazon RDS directly restore an unencrypted snapshot to an encrypted DB instance?"
    a: "No. Make an encrypted snapshot copy first, then restore it."
    facts: [no-direct-encrypted-restore, encrypt-existing]
  - id: rds-139
    q: "Can encryption be disabled on an existing encrypted Amazon RDS DB instance?"
    a: "No. The encrypted instance cannot be changed to unencrypted."
    facts: [no-disable-encryption]
  - id: rds-140
    q: "How do mandatory and optional RDS operating system updates differ?"
    a: "RDS applies a mandatory update after its apply date during a maintenance window. Customers must apply optional updates."
    facts: [mandatory-optional-os]
  - id: rds-143
    q: "Where can a team inspect pending maintenance for an Amazon RDS DB instance?"
    a: "In the RDS console, review the instance maintenance status."
    facts: [maintenance-status]
---
RDS security includes encryption at rest and SSL/TLS encryption for connections. Maintenance behavior on Multi-AZ is another common exam topic.

### How it works

1. Choose encryption and a KMS key when creating the instance.
2. To fix an unencrypted instance: snapshot, encrypted copy, restore (or blue/green).
3. To share an encrypted snapshot: it must use a customer managed key shared with the target account.
4. Clients use SSL/TLS to encrypt connections in transit.

For IAM database authentication, grant the application role `rds-db:connect` on the database-user ARN. That ARN identifies the DB instance resource ID and the configured database user name, so the grant can target one database account.

| Maintenance on Multi-AZ | Effect |
|---|---|
| Operating system update | Standby first, then failover, then old primary: short interruption |
| Database engine upgrade | Primary and standby together: downtime until done |

### Exam cues

- If the question says where can a team inspect pending maintenance for an Amazon RDS DB instance, think in the RDS console, review the instance maintenance status, because the RDS console shows pending maintenance and its status for each DB instance.

- If the question says how do mandatory and optional RDS operating system updates differ, think rDS applies a mandatory update after its apply date during a maintenance window. Customers must apply optional updates, because rDS applies mandatory operating system updates after their apply date during a maintenance window; optional operating system updates require customer action.

- If the question says can encryption be disabled on an existing encrypted Amazon RDS DB instance, think no. The encrypted instance cannot be changed to unencrypted, because encryption cannot be turned off on an existing encrypted RDS DB instance.

- If the question says can Amazon RDS directly restore an unencrypted snapshot to an encrypted DB instance, think no. Make an encrypted snapshot copy first, then restore it, because rDS cannot restore an unencrypted backup or snapshot directly to an encrypted DB instance.

- If the question says how can a team require TLS for RDS for PostgreSQL connections, think set rds.force_ssl to 1 in the DB parameter group, because for RDS for PostgreSQL, setting rds.force_ssl to 1 in the DB parameter group requires TLS connections.

- If the question says authorize an application role to connect as an RDS database user through IAM authentication, think `rds-db:connect` on that database-user ARN, because the grant identifies both the DB instance and the user.
- If the question says reduce downtime for an RDS MySQL major upgrade, think an upgraded read replica and a controlled promotion, because writes must stop at cutover.
- If the question says encrypt an existing unencrypted RDS database, think encrypted snapshot copy and restore.
- If the question says share an encrypted snapshot across accounts, think a customer managed key.
- If the question says share an automated RDS snapshot or restore a shared encrypted snapshot, think copy automated to manual first, then copy the shared snapshot in the receiving account with a destination KMS key before restoring.
- If the question says encrypt connections to an RDS database, think SSL/TLS.
- If the question says enforce TLS on Aurora MySQL or Aurora PostgreSQL, think `require_secure_transport` set to `ON` for Aurora MySQL and `rds.force_ssl` set to `1` for Aurora PostgreSQL in the DB cluster parameter group.

### Remember

- Encryption at rest is set at creation; the KMS key can't change later.
- Default-key snapshots can't be shared; encrypted snapshots can't be public.
- Automated snapshots cannot be shared directly; copy to a manual snapshot first.
- Aurora TLS enforcement uses the DB cluster parameter group: `require_secure_transport = ON` (Aurora MySQL), `rds.force_ssl = 1` (Aurora PostgreSQL).

> **Trap:** Multi-AZ protects against OS patching and instance failure, not engine upgrades. An engine version upgrade still causes downtime.
