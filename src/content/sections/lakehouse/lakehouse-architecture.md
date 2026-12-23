---
title: Lakehouse architecture
level: professional
order: 40
facts:
  - id: unified
    text: SageMaker lakehouse architecture combines access to S3 lake data and Redshift warehouse data through Iceberg-compatible engines without requiring copies for each engine.
    source: https://docs.aws.amazon.com/glue/latest/dg/zero-etl-using.html
  - id: publish
    text: "Registering Redshift clusters or namespaces in the Glue Data Catalog creates federated catalogs that point to them, so Iceberg-compatible engines can use their tables and views."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/managing-namespaces-datacatalog.html
  - id: scope
    text: Redshift namespace publishing exposes databases and tables at cluster or namespace scope, whereas datashares require sharing individual objects.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/managing-namespaces-datacatalog.html
  - id: grants
    text: Lake Formation can share Redshift federated catalog resources within or across accounts and restrict access with row and column filters.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/managing-namespaces-datacatalog.html
  - id: roles
    text: The Redshift producer administrator registers a namespace; the lake administrator accepts the invitation, creates the federated catalog and grants access.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/managing-namespaces-datacatalog.html
  - id: zero-etl
    text: "Glue zero-ETL integrations manage replication from supported operational and application sources; from self-managed databases the target is a Redshift data warehouse."
    source: https://docs.aws.amazon.com/glue/latest/dg/zero-etl-using.html
  - id: join
    text: Redshift SQL can join local Redshift tables to Iceberg tables in the lake.
    source: https://docs.aws.amazon.com/redshift/latest/dg/querying-iceberg.html
  - id: ownership
    text: AWS offers self-managed Spark maintenance, Glue Data Catalog optimizers and built-in S3 Tables maintenance as Iceberg maintenance choices.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/apache-iceberg-on-aws/best-practices.html
  - id: hosting
    text: "S3 Tables runs maintenance and native replication for you; self-managed Iceberg in general purpose buckets gives control of file layout, compaction timing and catalog, and fits data colocated with an existing lake."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/apache-iceberg-on-aws/apache-iceberg-on-aws-self-managed-vs-s3-tables.html
  - id: recovery
    text: "For self-managed Iceberg, a disaster recovery copy must handle data files, metadata files and the catalog pointer; S3 Tables offers managed read-only replicas across Regions and accounts."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/apache-iceberg-on-aws/apache-iceberg-on-aws-self-managed-vs-s3-tables.html
  - id: workgroups
    text: "Athena workgroups separate workloads, control team access and help control query costs."
    source: https://docs.aws.amazon.com/athena/latest/ug/workgroups-manage-queries-control-costs.html
  - id: datashares
    text: "Redshift data sharing lets separate warehouses work on the same live data, which gives read workload isolation and chargeback."
    source: https://docs.aws.amazon.com/redshift/latest/dg/datashare-overview.html
cards:
  - id: lakehouse-025
    q: A lakehouse needs Spark-compatible access to existing Redshift data without copying every table. Which integration fits?
    a: Register the Redshift cluster or namespace in Glue Data Catalog for Iceberg-compatible engine access.
    facts: [publish]
  - id: lakehouse-026
    q: How does Redshift namespace publishing differ from object-level datashares in a lakehouse?
    a: Namespace publishing exposes databases and tables at cluster or namespace scope. Datashares share individual objects.
    facts: [scope]
  - id: lakehouse-027
    q: A Redshift federated catalog must expose only selected rows and columns to another account. Which control fits?
    a: Lake Formation sharing and row and column filters.
    facts: [grants]
  - id: lakehouse-028
    q: Who completes access setup after a Redshift producer registers a namespace with Glue Data Catalog?
    a: The lake administrator accepts the invitation, creates the federated catalog and grants access.
    facts: [roles]
  - id: lakehouse-030
    q: A supported operational source needs managed ingestion into an AWS lakehouse. Which Glue capability reduces custom pipeline work?
    a: A zero-ETL integration for the supported source and destination.
    facts: [zero-etl]
  - id: lakehouse-031
    q: Can a Glue zero-ETL integration from a self-managed database target any lakehouse storage destination?
    a: No. The documented destination for self-managed database sources is a Redshift data warehouse.
    trap: true
    facts: [zero-etl]
  - id: lakehouse-032
    q: Must a lakehouse copy an Iceberg table into Redshift storage just to join it to a Redshift table?
    a: No. Redshift SQL supports joins between its tables and lake tables.
    trap: true
    facts: [join]
  - id: lakehouse-044
    q: "New Iceberg tables must sit beside an existing S3 data lake, and the team wants to control file layout and compaction timing. Which hosting fits?"
    a: "Self-managed Iceberg in general purpose buckets.\nS3 Tables takes over maintenance and layout."
    facts: [hosting]
  - id: lakehouse-045
    q: "A self-managed Iceberg table is protected by copying only its data files to another Region. Is that a usable recovery copy?"
    a: "No. The metadata files and the catalog pointer must be handled too.\nS3 Tables replication is the managed alternative."
    facts: [recovery]
    trap: true
  - id: lakehouse-046
    q: "Analysts running ad-hoc Athena queries must be kept apart from scheduled reports, with separate cost control. What fits?"
    a: "Separate Athena workgroups."
    facts: [workgroups]
diagrams:
  - id: federated-access
    title: Redshift data through a federated catalog
    width: 780
    height: 280
    nodes:
      - { id: warehouse, label: Redshift, x: 20, y: 160, w: 180, h: 72, tone: database, icon: redshift }
      - { id: catalog, label: Glue Data Catalog, x: 300, y: 160, w: 180, h: 72, tone: mgmt, icon: glue }
      - { id: reader, label: Athena, x: 580, y: 160, w: 180, h: 72, tone: compute, icon: athena }
      - { id: permissions, label: Lake Formation, x: 300, y: 20, w: 180, h: 72, tone: security, icon: lake-formation }
    edges:
      - { from: warehouse, to: catalog, step: 1 }
      - { from: permissions, to: catalog, step: 2 }
      - { from: catalog, to: reader, step: 3 }
    steps:
      - Register the Redshift namespace and create its federated catalog.
      - Grant access to catalog resources through Lake Formation.
      - Query the shared data with an Iceberg-compatible engine such as Athena.
    facts: [publish, roles, grants]
---
A lakehouse gives analytics engines common access to lake and warehouse data. Catalog federation exposes existing storage through shared metadata and permissions, reducing copies made solely for engine access.

### How it works

1. Register the Redshift cluster or namespace with Glue Data Catalog.
2. Have the lake administrator accept the invitation and create a federated catalog.
3. Grant access to the required resources with Lake Formation.
4. Query through compatible engines, or join warehouse and Iceberg data in Redshift.

| Design need | Choice | Boundary |
|---|---|---|
| Access warehouse data from compatible engines | Publish a Redshift namespace | Publishing scope differs from per-object datashares |
| Restrict shared data | Lake Formation grants and filters | Grant only the intended resources |
| Ingest supported operational sources | Glue zero-ETL | Source and destination combinations matter |
| Own Iceberg maintenance | Spark, Glue optimizers or S3 Tables | Choose who runs the maintenance |

### Exam cues

- If the question says query Redshift data from Athena without a copy, think namespace registration and a federated catalog, because compatible engines can access registered data in place.
- If the question says share selected federated tables across accounts, think Lake Formation, because it grants access to catalog resources.
- If the question says join local warehouse tables with Iceberg data, think Redshift SQL, because it can join lake and warehouse tables directly.
- If the question says recover an Iceberg lake in another Region, think data, metadata and catalog together, or S3 Tables replication.
- If the question says one team slows another, think separate Athena workgroups or separate Redshift warehouses with data sharing.

### Remember

- A shared catalog does not require moving every dataset to one storage system.
- Namespace publishing and datashares have different sharing scopes.
- Self-managed database zero-ETL integrations target a Redshift data warehouse.

> **Trap:** Zero-ETL support for one source does not imply every destination is supported. Check the source and destination combination.
