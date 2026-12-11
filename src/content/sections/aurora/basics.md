---
title: "Aurora basics"
level: foundational
order: 5
facts:
  - id: relational
    text: "Amazon Aurora is a fully managed relational database engine compatible with MySQL and PostgreSQL."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html#CHAP_AuroraOverview
  - id: engine-compat
    text: Amazon Aurora is a fully managed relational database engine compatible with MySQL and PostgreSQL.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html
  - id: managed-patching
    text: Amazon RDS manages Aurora operating system and engine patching. Updates can be applied immediately or scheduled for maintenance; instance-level OS updates use the instance window, and optional OS updates are not applied automatically.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_UpgradeDBInstance.Maintenance.html
  - id: self-healing
    text: "Aurora storage continuously scans data blocks and disks for errors and replaces damaged components automatically."
    source: https://docs.aws.amazon.com/rds/latest/auroraextendedcontent/aurora-features-availability.html#aurora-features-fault-tolerant
  - id: postgres-json
    text: "Aurora PostgreSQL supports the JSON and JSONB data types for JSON documents."
    source: https://docs.aws.amazon.com/dms/latest/oracle-to-aurora-postgresql-migration-playbook/chap-oracle-aurora-pg.special.json.html
  - id: aurora-performance-scope
    text: AWS describes Aurora throughput relative to PostgreSQL and MySQL on the Aurora product page.
    source: https://aws.amazon.com/rds/aurora/
cards:
  - id: aurora-046
    q: "What kind of database is Amazon Aurora?"
    a: "Amazon Aurora is a fully managed relational database engine compatible with MySQL and PostgreSQL."
    facts: [relational]
  - id: aurora-031
    q: A company runs MySQL and PostgreSQL applications and wants a managed relational database that AWS patches for it. Which AWS database fits?
    a: "Amazon Aurora.\nIt is compatible with MySQL and PostgreSQL, and RDS manages OS and engine patching. Customers choose when to apply optional OS updates."
    facts: [engine-compat, managed-patching]
  - id: aurora-052
    q: "Does a customer have to manually replace failed disks in Amazon Aurora storage?"
    a: "No. Aurora storage continuously scans for errors and automatically replaces damaged components."
    trap: true
    facts: [self-healing]
  - id: aurora-053
    q: "An application on Amazon Aurora PostgreSQL must store JSON documents in table columns. Which data types support them?"
    a: "JSON and JSONB. Aurora PostgreSQL supports both data types for JSON documents."
    trap: true
    facts: [postgres-json]
revised:
  - date: 2026-12-03
    note: Aurora maintenance can be applied immediately or use cluster or instance windows, and optional OS updates require customer action.
    cards: [aurora-031]
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [aurora-052, aurora-053]
---
Amazon Aurora is AWS's MySQL- and PostgreSQL-compatible relational database, managed through Amazon RDS.

### How it works

1. Create an Aurora cluster with the MySQL or PostgreSQL edition.
2. Applications connect as they would to MySQL or PostgreSQL.
3. RDS manages patching. Schedule updates for maintenance or apply them immediately; optional OS updates require customer action. Instance-level OS updates use the instance's maintenance window.

### Exam cues

- If the question says apply an Aurora performance comparison to every RDS engine, think engine-specific comparison, because the published claim describes Aurora.
- If the question says an Aurora PostgreSQL database must store JSON documents, think JSON or JSONB, because PostgreSQL supports both data types.
- If the question says Aurora storage detects a damaged block, think self-healing storage, because Aurora scans and replaces damaged components automatically.
- If the question says MySQL- or PostgreSQL-compatible managed database built by AWS, think Aurora.

### Remember

- Compatible with MySQL and PostgreSQL.

> **Trap:** Aurora is relational; DynamoDB is the NoSQL choice.
