---
title: "Before the task: assessment, schema scope and placement"
level: associate
order: 35
facts:
  - id: premigration
    text: "A DMS premigration assessment evaluates parts of a migration task to find problems that might stop it from running as expected, so you can fix them before you run a new or changed task."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.AssessmentReport.html
  - id: assessment-scope
    text: "An individual assessment can check, for example, which source data types or primary key formats can be migrated."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.AssessmentReport.html
  - id: basic-schema
    text: "A DMS task supports basic schema migration: it creates tables and primary keys. It does not create secondary indexes, foreign keys or user accounts on the target."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_BestPractices.html
  - id: no-code-objects
    text: "DMS ongoing replication does not carry over indexes, users, privileges or stored procedures."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_BestPractices.html
  - id: homogeneous
    text: "DMS homogeneous data migrations move a database to the same engine with native database tools in a serverless environment, and can include functions and stored procedures."
    source: https://docs.aws.amazon.com/dms/latest/userguide/data-migrations.html
  - id: homogeneous-modes
    text: "Homogeneous data migrations run as full load, ongoing replication, or full load with ongoing replication."
    source: https://docs.aws.amazon.com/dms/latest/userguide/data-migrations.html
  - id: same-region-vpc
    text: "When practical, AWS recommends placing a DMS replication instance close to the target endpoint: in its Region, and in its VPC or subnet."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.VPC.html
  - id: same-az
    text: "An AWS walkthrough for DMS says that placing the primary replication server and the target database in one Availability Zone generally performs better."
    source: https://docs.aws.amazon.com/dms/latest/sbs/chap-rdsoracle2postgresql.steps.createreplicationinstance.html
  - id: random-az
    text: "If you name no Availability Zone, DMS picks a random one for the replication instance. The zone cannot be set for a Multi-AZ instance."
    source: https://docs.aws.amazon.com/dms/latest/APIReference/API_CreateReplicationInstance.html
cards:
  - id: dms-087
    q: "Before an AWS DMS task runs, a team wants to know whether unsupported data types will break it. Premigration assessment or data validation?"
    a: "A **premigration assessment**. It checks the task for problems before it runs.\nData validation compares source and target rows after they are loaded."
    trap: true
    facts: [premigration, assessment-scope]
  - id: dms-088
    q: "After an AWS DMS full load, queries on the target are slow and foreign keys are missing. Did the task fail?"
    a: "No. DMS creates tables and primary keys only. Create secondary indexes and foreign keys yourself, or with native tools or schema conversion."
    trap: true
    facts: [basic-schema]
  - id: dms-089
    q: "An on-premises PostgreSQL database with stored procedures moves to Amazon RDS for PostgreSQL, with changes replicated until cutover. Which serverless AWS DMS option fits?"
    a: "Homogeneous data migrations. They use native tools in a serverless environment and support full load with ongoing replication."
    facts: [homogeneous, homogeneous-modes]
  - id: dms-090
    q: "Source and target databases of an AWS DMS migration are in different Regions. Where should the replication instance run?"
    a: "In the Region of the target, ideally in its VPC or subnet."
    facts: [same-region-vpc]
  - id: dms-091
    q: "A new AWS DMS replication instance shows more latency to its target than expected, although both are in the same VPC. What placement detail should be checked?"
    a: "The Availability Zone. Without a choice, DMS picks one at random. Placing the instance in the zone of the target generally performs better."
    facts: [same-az, random-az]
---
Many DMS problems are decided before the task starts: whether the data types fit, which objects the task creates, and where the replication instance runs.

### How it works

1. For a move to the same engine, first look at homogeneous data migrations. They use native tools, and DMS manages the compute and storage.
2. For other tasks, place the replication instance near the target: same Region, same VPC and, when you can choose, the same Availability Zone.
3. Create the objects that DMS leaves out. The task itself creates tables and primary keys.
4. Run a premigration assessment and fix what it reports. Then start the task.

| Need | Feature |
|---|---|
| Find problems before the task runs | Premigration assessment |
| Compare rows after the load | Data validation |
| Estimate schema conversion work for another engine | Schema conversion assessment |
| Move to the same engine with its code objects | Homogeneous data migration |

### Exam cues

- If the question says check a task for unsupported types before it runs, think premigration assessment, because validation compares data only after loading.
- If the question says indexes or foreign keys are missing after DMS, think basic schema support, because the task creates tables and primary keys only.
- If the question says same engine, stored procedures and least management, think homogeneous data migrations, because they run native tools in a serverless environment.
- If the question says reduce DMS latency, think placement beside the target, because AWS recommends its Region and VPC.

### Remember

- DMS creates tables and primary keys. You create the rest.
- Default Availability Zone: random.

> **Trap:** A clean premigration assessment says nothing about copied data. Turn on data validation to compare rows.
