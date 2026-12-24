---
title: RDS design choices and limits
level: associate
order: 100
facts:
  - id: multiaz-backup-latency
    text: "RDS Multi-AZ deployments can experience elevated latency for a few minutes during automated backups, even for engines whose primary I/O is not suspended."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ManagingAutomatedBackups.html#USER_WorkingWithAutomatedBackups.BackupWindow
  - id: iam-auth
    text: IAM database authentication works with RDS for MariaDB, MySQL and PostgreSQL; clients connect with an authentication token that lasts 15 minutes instead of a password.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.html#UsingWithRDS.IAMDBAuth
  - id: public-access
    text: "Every DB instance has a private IP address in its VPC. To make it publicly accessible, every subnet in its DB subnet group must be public and the VPC needs DNS hostnames and DNS resolution turned on."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html
  - id: stop-seven-days
    text: "An RDS DB instance can be stopped for at most 7 consecutive days; after that RDS starts it automatically so it does not miss required maintenance."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_StopInstance.html#USER_StopInstance
  - id: proxy-private
    text: "RDS Proxy and its database must share a VPC. The proxy cannot be publicly accessible, even if the database is."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.html#rds-proxy.limitations
  - id: failover-cancel
    text: "During a failover, most client connections through RDS Proxy stay open; only connections in the middle of a transaction or SQL statement are canceled, and the proxy accepts new connections immediately."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.howitworks.html
  - id: replica-count
    text: "RDS for MySQL supports up to 15 read replicas per source DB instance in the same Region."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_MySQL.Replication.ReadReplicas.html
  - id: vpc-change
    text: "An eligible RDS DB instance can move to another VPC by selecting a DB subnet group in the destination VPC; Multi-AZ instances and instances with read-replica relationships must first have those restrictions resolved."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.VPC2VPC.html
  - id: relational-tables
    text: "A relational database organizes records in table rows and their attributes in columns."
    source: https://aws.amazon.com/rds/what-is-a-relational-database/
  - id: key-value-selection
    text: "A key-value database associates a value with a unique key, and applications can retrieve the associated data by that key."
    source: https://aws.amazon.com/nosql/
  - id: multiple-databases
    text: "A single RDS DB instance can serve more than one logical database when its engine allows it."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.DBInstance.html
  - id: compute-storage-cost
    text: "Amazon RDS pricing includes DB instance compute capacity and provisioned storage; Provisioned IOPS storage also charges for the IOPS provisioned."
    source: https://aws.amazon.com/rds/pricing/
  - id: iam-auth-privileges
    text: "IAM database authentication controls who can connect as a database user; the privileges granted to that user inside the database still control what it can do."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.DBAccounts.html
  - id: iam-ec2-credentials
    text: "An application on EC2 can use its instance profile credentials with RDS IAM database authentication."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.html#UsingWithRDS.IAMDBAuth
  - id: iam-tls
    text: "RDS IAM database authentication encrypts database network traffic using SSL or TLS."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.html#UsingWithRDS.IAMDBAuth
  - id: resource-events
    text: "RDS event notifications report events in categories associated with RDS resources."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Events.overview.html
  - id: instance-storage-maximum
    text: Most RDS DB instance classes can scale primary storage to 64 TiB, with limits that vary by engine and instance class.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html
  - id: additional-volumes
    text: Supported RDS DB instances can use additional storage volumes for a total capacity of up to 256 TiB.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIOPS.StorageTypes.html
  - id: mysql-transactions
    text: "The InnoDB storage engine used by RDS for MySQL supports transactions."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/amazon-rds-monitoring-alerting/database-instance-monitoring.html
  - id: application-security-group
    text: "An Amazon RDS DB instance can restrict database connections to an EC2 application by allowing inbound traffic on its database port from the application's security group."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.RDSSecurityGroups.html#Overview.RDSSecurityGroups.Scenarios
  - id: application-endpoint
    text: "An application connects to an Amazon RDS DB instance using its endpoint as the database host and the port configured for that instance."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_CommonTasks.Connect.EndpointAndPort.html#CHAP_CommonTasks.Connect.EndpointAndPort.Console
  - id: events-not-rows
    text: "RDS events come from resources such as DB instances, snapshots and parameter groups, in categories such as availability, backup and failover."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Events.Messages.html
cards:
  - id: rds-055
    q: "Does an Amazon RDS Multi-AZ deployment guarantee no performance impact during automated backups?"
    a: "No. Multi-AZ deployments can experience elevated latency for a few minutes during automated backups, even when primary I/O is not suspended."
    facts: [multiaz-backup-latency]
  - id: rds-050
    q: A Lambda function must connect to RDS for PostgreSQL without storing a database password. Which feature fits?
    a: "IAM database authentication: the function's role generates a 15-minute token used instead of a password."
    facts: [iam-auth]
  - id: rds-076
    q: "An RDS DB instance was created with Public access set to Yes, but its DB subnet group contains private subnets. Can clients on the internet reach it?"
    a: "No. **Every** subnet in the DB subnet group must be public for a publicly accessible DB instance, and the VPC needs DNS hostnames and DNS resolution turned on."
    trap: true
    facts: [public-access]
  - id: rds-066
    q: "A test database on RDS is used two days a week. Can the team simply keep it stopped between tests?"
    a: "Only for up to 7 consecutive days; RDS then starts it automatically. For longer idle periods, take a snapshot and delete the instance, then restore when needed."
    trap: true
    facts: [stop-seven-days]
  - id: rds-072
    q: "Can a client on the internet connect straight to an RDS Proxy endpoint?"
    a: "No. RDS Proxy is never publicly accessible; clients reach it from inside the VPC or through connected networks."
    trap: true
    facts: [proxy-private]
  - id: rds-082
    q: "An application connects to Aurora through RDS Proxy. During a writer failover, which client connections are affected?"
    a: "Only connections **in the middle of a transaction or SQL statement** are canceled. Idle connections stay open and the proxy accepts new ones immediately, so the app must retry interrupted work."
    facts: [failover-cancel]
  - id: rds-081
    q: "How many same-Region read replicas can one RDS for MySQL source DB instance have?"
    a: "Up to **15**. Size each replica like the source, and scale replicas when you scale the source."
    facts: [replica-count]
  - id: rds-095
    q: "Can an Amazon RDS DB instance be moved to a different VPC by changing its DB subnet group?"
    a: "Yes, when eligible. Use a subnet group in the destination VPC; first resolve restrictions such as Multi-AZ deployment or read-replica relationships."
    facts: [vpc-change]
  - id: rds-099
    q: "An application being evaluated for Amazon RDS organizes records with consistent attributes and relationships between tables. Which database model fits?"
    a: "The relational model. Records are rows, attributes are columns, and tables can be related."
    facts: [relational-tables]
  - id: rds-101
    q: "A team comparing Amazon RDS with a key-value database only needs to look up an object by its unique identifier. Which access model matches that requirement?"
    a: "Key-value access. The unique key identifies the associated value to retrieve."
    facts: [key-value-selection]
  - id: rds-103
    q: "A team planning Amazon RDS capacity has several logical databases. Does every logical database require a separate DB instance?"
    a: "No. Depending on its engine's capabilities, a DB instance can hold multiple user-created databases."
    facts: [multiple-databases]
  - id: rds-104
    q: "A team estimates Amazon RDS cost for a database using Provisioned IOPS SSD storage. Which capacity charges should it include?"
    a: "DB instance compute capacity, provisioned storage and provisioned IOPS. Size each for the workload requirements."
    facts: [compute-storage-cost]
  - id: rds-105
    q: "An application connects to Amazon RDS for MySQL with IAM database authentication. Does the IAM policy decide which tables it can read?"
    a: "No. IAM decides who can connect as the database user; database privileges (GRANT, REVOKE) decide what that user can do."
    trap: true
    facts: [iam-auth-privileges]
  - id: rds-113
    q: "How can an EC2 application authenticate to an RDS database with IAM?"
    a: "Use its EC2 instance profile credentials to obtain an IAM database authentication token."
    facts: [iam-ec2-credentials]
  - id: rds-116
    q: "How does an Amazon RDS IAM database authentication connection protect traffic?"
    a: "It uses SSL or TLS to encrypt network traffic."
    facts: [iam-tls]
  - id: rds-118
    q: "A team wants notifications about events associated with Amazon RDS resources. What should it use?"
    a: "Amazon RDS event notifications, which report events in categories associated with RDS resources."
    facts: [resource-events]
  - id: rds-133
    q: For most Amazon RDS DB instance classes, what is the documented primary storage maximum, and can additional volumes raise total capacity?
    a: 64 TiB of primary storage, subject to engine and class limits. Supported engines can add storage volumes to raise total capacity.
    facts: [instance-storage-maximum, additional-volumes]
  - id: rds-159
    q: "Can an Amazon RDS for MySQL database use transactions with InnoDB tables?"
    a: "Yes. InnoDB supports transactions, including commit and rollback."
    facts: [mysql-transactions]
  - id: rds-161
    q: "An EC2 application needs to connect to Amazon RDS while database access stays limited to the application tier. What inbound rule belongs on the DB instance's security group?"
    a: "Allow the database port with the application's security group as the source. Associate the rule's security group with the DB instance."
    facts: [application-security-group]
  - id: rds-167
    q: "An application is being configured to use an Amazon RDS DB instance. Which values belong in its database host and port settings?"
    a: "Use the DB instance endpoint as the host and its configured database port. Both are listed under Connectivity & security in the RDS console."
    facts: [application-endpoint]
  - id: rds-198
    q: "Can an Amazon RDS event notification tell an application that a row was inserted?"
    a: "No. RDS events report what happens to resources, such as a failover or a backup, and not changes to rows."
    trap: true
    facts: [events-not-rows]
revised:
  - date: 2026-12-18
    note: "Application connections now explicitly use the DB instance endpoint and configured port."
    cards: []
  - date: 2026-12-17
    note: "Multi-AZ automated backups can raise latency for a few minutes even without suspending primary I/O."
    cards: [rds-055]
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [rds-118]
---
RDS design choices affect database access, availability and operations. These details help you choose how clients connect and what to expect from backups, failover and stopped instances.

### How it works

1. Automated backups can cause elevated latency for a few minutes in a Multi-AZ deployment, even when primary I/O is not suspended.
2. For MariaDB, MySQL and PostgreSQL, IAM database authentication lets clients use a short-lived token instead of a password.
3. Every DB instance has a private IP address in its VPC, a private virtual network. To make an instance publicly accessible, every subnet in its DB subnet group must be public, and the VPC must have DNS hostnames and DNS resolution enabled. See working with a DB instance in a VPC.
4. RDS Proxy must be in the database's VPC and cannot be public. During failover, most client connections remain open, but connections in the middle of a transaction or SQL statement are canceled. The proxy accepts new connections immediately.
5. A stopped DB instance starts automatically after its maximum stop period, so it does not miss required maintenance.
6. For data modeling, relational tables store records as rows and attributes as columns. Key-value access suits looking up a value by its key.
7. A DB instance can host multiple logical databases, depending on its engine. Estimate instance compute, provisioned storage and any provisioned IOPS separately.
8. An eligible instance can change VPCs through a destination DB subnet group, after resolving Multi-AZ and replica restrictions.
9. For an EC2 application connecting to RDS, allow inbound traffic on the database port from the application's security group in the DB instance's security group.
10. Use the DB instance endpoint as the application database host and its configured port. Find both under **Connectivity & security** in the RDS console.

### Exam cues

- If the question says configure an application connection to an RDS DB instance, think its endpoint and configured port, because they identify the database connection destination.
- If the question says only the EC2 application tier may connect to RDS, think database-port ingress from the application security group, because that rule limits the permitted source.
- If the question says group changes into a transaction in RDS for MySQL, think InnoDB, because that storage engine supports transactions.
- If the question says protect traffic for an RDS IAM database authentication connection, think SSL or TLS, because IAM database authentication encrypts database traffic.
- If the question says an EC2 application needs IAM database authentication to RDS, think instance profile credentials, because they can be used to access the database.
- If the question says avoid storing a database password for a PostgreSQL client, think IAM database authentication, because it uses a token.
- If the question says public access is enabled but the DB subnet group contains private subnets, think subnet configuration, because every subnet in the group must be public.
- If the question says a proxy client was executing a transaction during failover, think canceled connection, because in-flight work is interrupted.
- If the question says a test instance should remain stopped indefinitely, think automatic restart, because RDS limits the stop period.
- If the question says size RDS storage, think engine and instance class limits, because the primary volume maximum is not the same for every configuration.

### Remember

- Application database host: DB instance endpoint; database port: the instance's configured port.
- IAM authentication tokens last 15 minutes.
- A DB instance can remain stopped for at most 7 consecutive days.
- RDS for MySQL supports up to 15 read replicas per source DB instance in the same Region.
- IAM database authentication decides who connects; database privileges decide what that user can do.

> **Trap:** Public access on a DB instance does not make RDS Proxy public. The proxy remains private even when its database is publicly accessible.
