---
title: Reserved DB instances and database cost levers
level: professional
order: 950
facts:
  - id: reserved
    text: "A reserved DB instance is a billing discount for a one- or three-year term on matching on-demand instances, matched on Region, engine and instance type, not a physical instance."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithReservedDBInstances.html
  - id: size-flex
    text: "Size-flexible reservations apply to RDS for Db2, MariaDB, MySQL, PostgreSQL and Oracle BYOL, within one instance class type; not to SQL Server or Oracle License Included."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithReservedDBInstances.html
  - id: multi-az-units
    text: "A Multi-AZ DB instance with one standby uses twice the normalized units of a Single-AZ instance of the same size."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithReservedDBInstances.html
  - id: database-plan
    text: "Database Savings Plans cover generation 7 and newer instances and serverless options, across engines, instance families and Regions."
    source: https://aws.amazon.com/savingsplans/faqs/
  - id: compute-plan
    text: "Compute Savings Plans apply to EC2, Fargate and Lambda usage; database usage has a separate plan type, Database Savings Plans."
    source: https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html
  - id: serverless-fit
    text: "Aurora Serverless v2 is meant for variable or unpredictable workloads, while provisioned Aurora clusters suit steady ones."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.html
  - id: auto-pause
    text: "Aurora Serverless v2 with a minimum of 0 ACUs can pause when idle, and no instance capacity is charged while it is paused."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2-auto-pause.html
  - id: stopped-billing
    text: "A stopped DB instance has no instance-hour charge but still pays for provisioned storage and backups, and can stay stopped for at most 7 consecutive days."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_StopInstance.html
  - id: final-snapshot
    text: "A final snapshot taken when you delete a DB instance can be used to restore it later."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DeleteInstance.html
  - id: extended-support
    text: "RDS Extended Support charges start the day after an engine version's end of standard support and stop when the database is upgraded to a supported version or deleted."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/extended-support-charges.html
  - id: extended-price
    text: "Extended Support is priced per vCPU-hour for provisioned RDS for MySQL, RDS for PostgreSQL and Aurora, and per ACU-hour for Aurora Serverless v2."
    source: https://aws.amazon.com/rds/pricing/
  - id: io-optimized
    text: "Aurora I/O-Optimized has no read and write I/O charges and can save cost when I/O is more than 25% of total Aurora spend."
    source: https://aws.amazon.com/rds/aurora/pricing/
cards:
  - id: rds-168
    q: "A company reserves an RDS for PostgreSQL db.r6i.large and later moves that database to db.r6i.xlarge. Is the reservation wasted?"
    a: "No. Size flexibility applies it to the larger size in the same class type.\nIt then covers part of the xlarge and the rest is on demand."
    facts: [size-flex, reserved]
  - id: rds-169
    q: "A team wants to change the instance size of a reserved RDS for SQL Server database during the term. Will the discount follow?"
    a: "No. SQL Server has no size flexibility.\nThe instance size must match the reservation."
    trap: true
    facts: [size-flex, reserved]
  - id: rds-170
    q: "A reservation covers one RDS for MySQL Single-AZ instance. The team converts it to Multi-AZ with one standby at the same size. Is it still fully covered?"
    a: "No. Multi-AZ uses twice the normalized units.\nThe reservation covers about half, so buy more to cover all."
    trap: true
    facts: [multi-az-units, size-flex]
  - id: rds-171
    q: "A company buys a Compute Savings Plan to lower its Amazon RDS bill. What happens to the RDS charges?"
    a: "Nothing. Compute Savings Plans cover EC2, Lambda and Fargate.\nUse reserved DB instances or a Database Savings Plan."
    trap: true
    facts: [compute-plan, database-plan, reserved]
  - id: rds-172
    q: "An Aurora database runs at a high, steady load all day. A team proposes Aurora Serverless v2 to cut cost. Is that the natural choice?"
    a: "No. Provisioned instances suit steady workloads, and can be reserved.\nServerless v2 fits variable or unpredictable load."
    trap: true
    facts: [serverless-fit, reserved]
  - id: rds-173
    q: "An RDS database will not be used for three months but its data must be kept. Why is stopping it a poor way to save money?"
    a: "It can stay stopped only 7 days, and storage is billed meanwhile.\nTake a final snapshot, delete the instance and restore it later."
    facts: [stopped-billing, final-snapshot]
  - id: rds-174
    q: "An RDS for MySQL version is near the end of standard support. How does a team avoid Extended Support charges?"
    a: "Upgrade to a version under standard support before that date.\nThe charges start the day after it."
    facts: [extended-support]
  - id: rds-175
    q: "An old major version runs on a large RDS for PostgreSQL instance in Extended Support. What drives the size of the surcharge?"
    a: "The vCPUs and the hours they run.\nExtended Support is priced per vCPU-hour, on top of the instance price."
    facts: [extended-price, extended-support]
---
Database bills have several levers: a commitment discount, the compute model, idle time, engine version and, on Aurora, the storage configuration. Each works on a different part of the bill.

### How it works

1. Fix the waste first: idle instances, old versions and oversized classes.
2. For what runs all the time, commit: a reservation or a Database Savings Plan.
3. For load that swings or stops, use serverless or stop schedules.

| Situation | Lever |
|---|---|
| Fixed engine, family and Region for years | Reserved DB instances |
| Engines, Regions or serverless use will change | Database Savings Plan, for supported instance generations |
| Variable or idle Aurora load | Serverless v2, with auto-pause if resume time is acceptable |
| Test database idle for a few days | Stop it |
| Database idle for months | Final snapshot, then delete |
| Version past standard support | Upgrade |
| Aurora I/O above a quarter of the bill | I/O-Optimized |

### Exam cues

- If the question says maximum discount for a database that will not change, think reserved DB instances, because the reservation is tied to one engine, type and Region.
- If the question says migrate to another engine during the term, think Database Savings Plan, because it follows usage across engines.
- If the question says charges grew with no change in usage, on an old version, think Extended Support, because it starts when standard support ends.

### Remember

- Size flexibility: not SQL Server, not Oracle License Included.
- Multi-AZ with one standby: double the units.
- Stopped: 7 days at most, storage still billed.
- Extended Support: per vCPU-hour, or per ACU-hour for Serverless v2.
- I/O-Optimized: check it when I/O passes 25% of Aurora spend.

> **Trap:** A stopped instance is not free, and it does not stay stopped. For long idle time, keep a snapshot, not an instance.
