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
    q: "An eligible Amazon RDS Custom for SQL Server database needs an AWS-managed synchronous standby in another Availability Zone. Which availability option should the design use?"
    a: "A Multi-AZ deployment, after its prerequisites are set up. RDS Custom for SQL Server supports a synchronous standby in another AZ."
    facts: ["custom-multiaz"]
  - id: rds-089
    q: "A team is choosing between transactional and analytical database designs for an Amazon RDS application that reads and updates complete records. Which workload should the design prioritize?"
    a: "Transactional processing of complete records. Analytical designs focus on scans of selected columns."
    facts: ["transactional-row-layout"]
  - id: rds-114
    q: "An application needs IAM database authentication for its Amazon RDS for MySQL users. Can that engine support the design?"
    a: "Yes. RDS for MySQL supports database users configured for IAM authentication."
    facts: [iam-mysql-plugin]
  - id: rds-122
    q: "An Amazon RDS design requires standard database authentication for some users. Must enabling IAM database authentication remove that option for every user?"
    a: "No. Standard database authentication can remain available alongside IAM database authentication."
    facts: ["iam-password"]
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
