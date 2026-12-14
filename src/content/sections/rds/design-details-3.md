---
title: Custom availability and authentication details
level: associate
order: 120
facts:
  - id: custom-multiaz
    text: "RDS Custom for Oracle and RDS Custom for SQL Server support Multi-AZ deployments with a synchronous standby in another AZ; unlike regular RDS Multi-AZ, they need prerequisites set up first because RDS Custom runs inside your account."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-sqlserver-multiaz.html#custom-sqlserver-multiaz
  - id: custom-oracle-eos
    text: "AWS will end support for RDS Custom for Oracle on March 31, 2027, after which its console and resources can no longer be accessed (noted November 2026)."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-oracle-multiaz.html#custom-oracle-multiaz
  - id: transactional-row-layout
    text: "Row-based data layouts suit transactional access that reads or changes complete records; columnar layouts suit analytical queries that scan selected columns."
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/perf03-bp04.html#implementation-guidance
  - id: iam-mysql-plugin
    text: "RDS for MySQL uses AWSAuthenticationPlugin for database users configured for IAM authentication."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.DBAccounts.html#UsingWithRDS.IAMDBAuth.DBAccounts.MySQL
  - id: iam-password
    text: "RDS can retain standard database authentication when IAM database authentication is enabled; for a PostgreSQL user granted rds_iam, IAM authentication takes precedence over password authentication."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.html#UsingWithRDS.IAMDBAuth
cards:
  - id: rds-056
    q: "A legacy Oracle application needs OS-level customization of the database host and higher availability. Which managed option fits?"
    a: "RDS Custom for Oracle with a Multi-AZ deployment. Regular RDS for Oracle gives no OS access, and EC2 leaves all failover work to the team. Note that AWS ends support for RDS Custom for Oracle on March 31, 2027."
    facts: [custom-multiaz, custom-oracle-eos]
  - id: rds-089
    q: "A team is choosing a data layout for a transactional database on Amazon RDS that frequently accesses complete records. Which layout fits?"
    a: "A row-based layout. Transactional access to whole records suits rows; large analytical scans of selected fields suit a columnar layout."
    facts: [transactional-row-layout]
  - id: rds-114
    q: "Which plugin authenticates an IAM-enabled RDS for MySQL database user?"
    a: "AWSAuthenticationPlugin."
    facts: [iam-mysql-plugin]
  - id: rds-122
    q: "Can an Amazon RDS database still use standard authentication after IAM database authentication is enabled?"
    a: "Yes. Users can keep signing in with passwords.\nOn PostgreSQL, a user granted `rds_iam` must use IAM: it takes precedence over that user's password."
    facts: [iam-password]
---
Amazon RDS design choices include availability for customized databases, data layout for access patterns, and authentication for database users. Each choice depends on the workload or engine.

### How it works

1. RDS Custom for Oracle and SQL Server can use a synchronous standby in another Availability Zone (AZ) for Multi-AZ deployments. Set up the prerequisites first, because RDS Custom runs inside your account.
2. For transactional access to complete records, use a row-based layout. Columnar layouts suit analytical queries that scan selected columns.
3. For an IAM-enabled RDS for MySQL user, authentication uses `AWSAuthenticationPlugin`. Standard database authentication can remain available when IAM database authentication is enabled.
4. For a PostgreSQL user granted `rds_iam`, IAM authentication takes precedence over password authentication.

### Exam cues

- If the question says an RDS Custom deployment needs a standby, think Multi-AZ, because it supports a synchronous standby in another AZ after prerequisites are set up.
- If the question says a transactional workload accesses complete records, think row-based layout, because it suits that access pattern.
- If the question says an IAM-enabled RDS for MySQL user needs authentication, think `AWSAuthenticationPlugin`, because that is the plugin used for the user.
- If the question says a PostgreSQL user has `rds_iam`, think IAM authentication, because it takes precedence over that user's password.

### Remember

- RDS Custom for Oracle support ends March 31, 2027. After that date, its console and resources cannot be accessed.
- IAM database authentication can coexist with standard database authentication.

> **Trap:** Enabling IAM database authentication does not remove standard authentication for every user. A PostgreSQL user granted `rds_iam`, however, must use IAM authentication rather than a password.
