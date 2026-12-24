---
title: Encryption, authentication and maintenance
level: associate
order: 70
revised:
  - date: 2026-12-17
    note: RDS can encrypt eligible replicas and restores directly when creating a new DB instance.
    cards: [rds-048, rds-053, rds-070, rds-138]
facts:
  - id: kms
    text: Amazon RDS encrypts DB instances at rest with an AWS KMS key, either the AWS managed key for RDS (the default) or a customer managed key you choose when creating the instance.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html#Overview.Encryption.Overview
  - id: encrypt-existing
    text: To encrypt an unencrypted RDS DB instance or change its KMS key, create a new instance through a blue/green deployment, a read replica, or a restore, specifying the desired key.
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
  - id: replica-encryption
    text: "An encrypted read replica of an unencrypted RDS instance must be in the same Region as its source. A replica of an encrypted instance cannot be unencrypted."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html#Overview.Encryption.Limitations
  - id: log-export
    text: "RDS can publish database logs, such as the MySQL audit, error, general and slow query logs, to CloudWatch Logs, where they are kept until a retention period is set."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.Procedural.UploadtoCloudWatch.html#rds-integration-cw-logs
  - id: auto-minor-upgrade
    text: "RDS major version upgrades are always started manually; minor version upgrades can be applied manually or automatically by turning on Auto minor version upgrade."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.Upgrading.html
  - id: cross-region-key
    text: "KMS keys belong to one Region, so copying an encrypted DB snapshot or creating an encrypted read replica in another Region requires a KMS key in the destination Region."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html
  - id: encryption-scope
    text: "RDS encryption at rest covers the DB instance storage plus its logs, automated backups, read replicas and snapshots."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html
  - id: iam-connect-resource
    text: "An IAM policy authorizes RDS IAM database authentication with rds-db:connect on a resource ARN identifying the DB instance resource ID and database user name."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.IAMPolicy.html
  - id: no-direct-encrypted-restore
    text: "RDS can restore an unencrypted backup or snapshot to a new encrypted DB instance by specifying a KMS key."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html#Overview.Encryption.Limitations
  - id: no-disable-encryption
    text: "Encryption cannot be turned off on an existing encrypted RDS DB instance."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html#Overview.Encryption.Limitations
  - id: rds-transparent-decryption
    text: "Amazon RDS transparently decrypts data when it is read from encrypted storage."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html
  - id: sqlserver-tde
    text: "SQL Server Transparent Data Encryption encrypts database files at rest and decrypts data when read."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Appendix.SQLServer.Options.TDE.html
  - id: kerberos-authentication
    text: "Amazon RDS supports Kerberos with Active Directory for centralized database-user authentication and single sign-on. Documented integrations include SQL Server, Oracle and PostgreSQL; MariaDB does not support Kerberos authentication."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/kerberos-authentication.html
  - id: audit-plugin
    text: "On RDS for MySQL, the MariaDB Audit Plugin option records activity such as user logins and the queries they run in a log file; exporting to CloudWatch Logs does not replace the plugin."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Appendix.MySQL.Options.AuditPlugin.html
  - id: postgres-port
    text: An RDS for PostgreSQL instance listens on port 5432 by default.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ConnectToPostgreSQLInstance.html
  - id: app-sg-source
    text: A security group rule for an RDS instance can name the security group of the application servers as its source instead of IP addresses.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.RDSSecurityGroups.html
  - id: cert-bundle
    text: "To verify an RDS server certificate, a client downloads the certificate bundle for its Region or the global bundle and uses it when it connects."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html
cards:
  - id: rds-048
    q: A production RDS for MySQL instance was created without encryption. Compliance now requires encryption at rest. What is the supported path?
    a: "Create a new encrypted instance using a snapshot or point-in-time restore, a same-Region read replica, or a blue/green deployment. Specify the KMS key and switch over."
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
    a: "No. Create a new instance with the desired key using a restore, read replica, or blue/green deployment."
    facts: [key-fixed, encrypt-existing]
  - id: rds-054
    q: Which mechanism encrypts data in transit between an application and an Amazon RDS database?
    a: "SSL/TLS connections to the DB instance."
    facts: [tls]
  - id: rds-070
    q: "Can you create an encrypted read replica to get an encrypted copy of an unencrypted RDS instance?"
    a: "Yes. Create an encrypted read replica in the same Region as the unencrypted source and specify a KMS key."
    trap: true
    facts: [replica-encryption]
  - id: rds-071
    q: "Auditors need RDS for MySQL audit logs searchable and retained for a year. What do you configure?"
    a: "Publish the audit log to CloudWatch Logs and set the log group retention to a year."
    facts: [log-export]
  - id: rds-078
    q: "Copying an encrypted RDS snapshot from us-east-1 to eu-west-1 fails when the team selects the source KMS key. What is required?"
    a: "A **KMS key in the destination Region** (eu-west-1). KMS keys are Regional, so a cross-Region copy or encrypted read replica must use a key from the target Region."
    facts: [cross-region-key]
  - id: rds-083
    q: "An RDS DB instance is encrypted at rest with KMS. Which related data is also encrypted?"
    a: "Its **logs, automated backups, read replicas and snapshots**, along with the instance storage."
    facts: [encryption-scope]
  - id: rds-126
    q: "An application role must connect as a configured database user through Amazon RDS IAM database authentication. Which IAM permission and resource scope authorize that connection?"
    a: "Allow `rds-db:connect` on the database-user ARN containing the DB instance resource ID and that database user name."
    facts: [iam-connect-resource]
  - id: rds-138
    q: "Can Amazon RDS directly restore an unencrypted snapshot to an encrypted DB instance?"
    a: "Yes. Specify a KMS key when restoring to a new DB instance."
    facts: [no-direct-encrypted-restore, encrypt-existing]
  - id: rds-139
    q: "Can encryption be disabled on an existing encrypted Amazon RDS DB instance?"
    a: "No. The encrypted instance cannot be changed to unencrypted."
    facts: [no-disable-encryption]
  - id: rds-160
    q: "What does SQL Server Transparent Data Encryption protect on Amazon RDS?"
    a: "It encrypts database files at rest and decrypts data on read."
    facts: [sqlserver-tde]
  - id: rds-162
    q: "An application connecting to Amazon RDS for PostgreSQL must use existing Active Directory identities for database sign-on. Which authentication option fits?"
    a: "Kerberos authentication integrated with Active Directory. It provides centralized database-user authentication and single sign-on."
    facts: [kerberos-authentication]
  - id: rds-190
    q: "Audit log export to CloudWatch Logs is enabled on Amazon RDS for MySQL, but no audit events arrive. What is likely missing?"
    a: "The **MariaDB Audit Plugin** in the option group. The plugin records logins and queries, and the export only forwards its log."
    trap: true
    facts: [audit-plugin, log-export]
  - id: rds-196
    q: "Which default port must a security group open for clients of Amazon RDS for PostgreSQL?"
    a: "TCP 5432.\nUse the security group of the application as the source, so the rule follows its servers."
    facts: [postgres-port, app-sg-source]
  - id: rds-199
    q: "What does a client need to verify the server when it connects to Amazon RDS over SSL/TLS?"
    a: "The RDS certificate bundle, Regional or global, imported on the client."
    facts: [cert-bundle]
---
RDS security includes encryption at rest and SSL/TLS encryption for connections. Maintenance behavior on Multi-AZ is another common exam topic.

### How it works

1. Choose encryption and a KMS key when creating the instance.
2. To encrypt an existing unencrypted instance, create a new encrypted instance through a restore, a same-Region read replica, or blue/green deployment.
3. To share an encrypted snapshot: it must use a customer managed key shared with the target account.
4. Clients use SSL/TLS to encrypt connections in transit.
5. For database-user single sign-on with Active Directory, consider Kerberos on a supported engine, such as SQL Server, Oracle or PostgreSQL. MariaDB does not support Kerberos authentication.

For IAM database authentication, grant the application role `rds-db:connect` on the database-user ARN. That ARN identifies the DB instance resource ID and the configured database user name, so the grant can target one database account.

| Maintenance on Multi-AZ | Effect |
|---|---|
| Operating system update | Standby first, then failover, then old primary: short interruption |
| Database engine upgrade | Primary and standby together: downtime until done |

### Exam cues

- If the question says use Active Directory identities for RDS database single sign-on, think Kerberos on a supported engine, because it centralizes database-user authentication.
- If the question says encrypt SQL Server database files, think Transparent Data Encryption, because SQL Server encrypts data at rest and decrypts it on read.
- If the question says can encryption be disabled on an existing encrypted Amazon RDS DB instance, think no. The encrypted instance cannot be changed to unencrypted, because encryption cannot be turned off on an existing encrypted RDS DB instance.
- If the question says can Amazon RDS directly restore an unencrypted snapshot to an encrypted DB instance, think yes, because RDS can encrypt the new instance during restore when you specify a KMS key.
- If the question says authorize an application role to connect as an RDS database user through IAM authentication, think `rds-db:connect` on that database-user ARN, because the grant identifies both the DB instance and the user.
- If the question says encrypt an existing unencrypted RDS database, think restore, same-Region read replica, or blue/green deployment with a KMS key.
- If the question says share an encrypted snapshot across accounts, think a customer managed key.
- If the question says encrypt connections to an RDS database, think SSL/TLS.
- If the question says record who logged in and which queries ran on RDS for MySQL, think the MariaDB Audit Plugin, because it writes that activity to the audit log.

### Remember

- Encryption at rest is set at creation; the KMS key can't change later.
- Default-key snapshots can't be shared; encrypted snapshots can't be public.

> **Trap:** Multi-AZ protects against OS patching and instance failure, not engine upgrades. An engine version upgrade still causes downtime.
