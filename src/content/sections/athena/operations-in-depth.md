---
title: Partition discovery and SerDes
level: associate
order: 30
revised:
  - date: 2026-12-22
    note: Non-Hive partition registration uses explicit locations; projection remains an alternative to catalog registration.
    cards: []
facts:
  - id: hive
    text: Hive-style partition paths use key=value components; MSCK REPAIR TABLE discovers this layout.
    source: https://docs.aws.amazon.com/athena/latest/ug/msck-repair-table.html
  - id: non-hive
    text: Non-Hive partition paths can be registered with ALTER TABLE ADD PARTITION and an explicit LOCATION.
    source: https://docs.aws.amazon.com/athena/latest/ug/alter-table-add-partition.html
  - id: projection
    text: "Partition projection computes partition values and locations from table properties instead of looking them up in Glue; it can be slower on sparse tables because Athena lists calculated locations that hold no data."
    source: https://docs.aws.amazon.com/athena/latest/ug/partition-projection.html
  - id: table-serde
    text: An Athena table can specify a SerDe that matches its data format, such as a JSON SerDe for JSON data.
    source: https://docs.aws.amazon.com/athena/latest/ug/supported-serdes.html
  - id: repair-lifecycle
    text: "MSCK REPAIR TABLE adds catalog partitions and never removes stale ones (use ALTER TABLE DROP PARTITION). With many partitions it can time out partway; if none are added, check glue:BatchCreatePartition."
    source: https://docs.aws.amazon.com/athena/latest/ug/msck-repair-table.html
  - id: partition-visibility
    text: For a table using catalog partitions, newly added S3 partition directories need catalog registration before Athena can query their data.
    source: https://docs.aws.amazon.com/athena/latest/ug/msck-repair-table.html
  - id: projection-scope
    text: Predictable date, integer or enumerated paths suit projection; other engines such as Redshift Spectrum and Athena for Spark use standard partition metadata instead.
    source: https://docs.aws.amazon.com/athena/latest/ug/partition-projection.html
  - id: partition-index
    text: A Glue table supports up to three partition indexes to accelerate eligible GetPartitions filters; Athena also needs partition_filtering.enabled set to true.
    source: https://docs.aws.amazon.com/glue/latest/dg/partition-indexes.html
  - id: job-registration
    text: A Glue ETL job can register its new S3 partitions during the write by setting enableUpdateCatalog and partitionKeys, avoiding another crawler run.
    source: https://docs.aws.amazon.com/glue/latest/dg/update-from-job.html
  - id: crawler-events
    text: An S3 event crawler makes an initial full listing, then consumes queued events on its crawl schedule to list changed folders and update catalog partitions.
    source: https://docs.aws.amazon.com/glue/latest/dg/crawler-s3-event-notifications.html
  - id: projection-types
    text: "Partition projection columns can be of type enum (a listed set such as Regions), integer, date or injected, and one table can combine them."
    source: https://docs.aws.amazon.com/athena/latest/ug/partition-projection-supported-types.html
  - id: crawler-schema
    text: "A Glue crawler uses classifiers to infer the format and schema of data and writes the table metadata to the Data Catalog."
    source: https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html
  - id: partition-api
    text: "The Glue API has a CreatePartition action that adds one partition to the Data Catalog and a BatchCreatePartition action that adds one or more in a batch, so the program that writes the files can register them."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-catalog-partitions.html
cards:
  - id: athena-015
    q: An Athena administrator runs MSCK REPAIR TABLE against non-Hive date paths and finds
      no partitions. What should the administrator use?
    a: Use ALTER TABLE ADD PARTITION for non-Hive paths, or configure partition projection. MSCK
      discovers Hive-style key=value paths.
    facts:
      - hive
      - non-hive
      - projection
    trap: true
  - id: athena-016
    q: What is Athena partition projection, and when can it make query planning worse?
    a: It calculates partition locations from table-property rules instead of catalog lookups. On sparse
      datasets it can list many locations that contain no data.
    facts: [projection]
  - id: athena-017
    q: A team creates an Athena table over JSON data in S3. What should the table use to parse the data?
    a: Specify a JSON SerDe, a serializer and deserializer suited to the data format.
    facts:
      - table-serde
  - id: athena-030
    q: An Athena table uses catalog partitions. A new S3 date folder contains records but queries cannot see them. What metadata step is missing?
    a: Register the new partition, for example with ALTER TABLE ADD PARTITION. Copying files alone does not update catalog partition metadata.
    facts: [partition-visibility, non-hive]
  - id: athena-031
    q: An Athena administrator deletes an S3 partition and runs MSCK REPAIR TABLE, but the catalog entry remains. What removes it?
    a: ALTER TABLE DROP PARTITION. MSCK only adds partitions to metadata.
    trap: true
    facts: [repair-lifecycle]
  - id: athena-032
    q: Athena MSCK REPAIR TABLE finds no new partitions despite valid Hive paths. Which Glue action should the caller be allowed?
    a: glue:BatchCreatePartition. Also investigate partial registration if the command times out.
    facts: [repair-lifecycle]
  - id: athena-033
    q: An Athena table has many registered partitions and slow catalog filtering. Which metadata optimization keeps explicit registration?
    a: Create a Glue partition index and enable partition_filtering.enabled for Athena. A table supports up to three indexes.
    facts: [partition-index]
  - id: athena-034
    q: A Glue job writes new S3 partitions for Athena every day. How can it expose them without rerunning a crawler?
    a: Set enableUpdateCatalog and partitionKeys on the Glue job sink so the write updates the catalog.
    facts: [job-registration]
  - id: athena-035
    q: An Athena table uses projection over regular date paths. Will Redshift Spectrum automatically use those projection rules?
    a: No. Redshift Spectrum uses standard partition metadata, so register partitions for that reader.
    trap: true
    facts: [projection-scope]
  - id: athena-072
    q: "New S3 data for Athena arrives in an unknown format with no table definition. Should the team start with ALTER TABLE ADD PARTITION or an AWS Glue crawler?"
    a: "A crawler. It infers the format and schema and creates the table metadata; ADD PARTITION only registers partitions of a table that already exists."
    facts: [crawler-schema, partition-visibility]
  - id: athena-096
    q: "A custom program writes a new S3 partition every few minutes, and Amazon Athena must see it immediately. What is better than a scheduled crawler?"
    a: "Let the program call the Glue `CreatePartition` or `BatchCreatePartition` API after each write. No crawl or repair has to run."
    facts: [partition-api, partition-visibility]
---
Athena needs partition locations and a serializer and deserializer, or SerDe, matched to the data format. Partition registration tells it where data lives; projection calculates those locations from rules.

### How it works

1. Inspect the layout. Hive paths contain `key=value` components. `MSCK REPAIR TABLE` discovers them; `ALTER TABLE ADD PARTITION` can register an explicit location for a non-Hive path.
2. Register each new partition before querying it, or use projection for predictable paths. Projection uses table properties instead of catalog partition lookups.
3. For a writing Glue job, set `enableUpdateCatalog` and `partitionKeys` to register output without another crawler run. An S3 event crawler starts with a full listing, then lists changed folders on subsequent scheduled crawls.
4. Projected columns can be enum, integer, date or injected. When the schema is unknown, let a Glue crawler infer it and create the table.
5. For many registered partitions, consider a Glue partition index and set `partition_filtering.enabled` to `true`. Choose a SerDe for the records, such as a JSON SerDe for JSON data.

| Situation | Choice | Boundary |
|---|---|---|
| Unknown format and schema | Glue crawler | Costs a crawl run |
| Regular date paths queried through Athena | Partition projection | Sparse projected paths can add listing overhead |
| One known new partition | ADD PARTITION | Supply LOCATION for non-Hive paths |
| Initial Hive partition discovery | MSCK REPAIR TABLE | Can time out with partial registration |
| Repeated S3 change discovery | S3 event crawler | First crawl still lists the whole target |
| Slow filtering of registered catalog partitions | Partition index | Enable Athena partition filtering too |

### Exam cues

- If the question says new S3 files are invisible in a catalog-partitioned Athena table, think register the partition, because writing objects does not update catalog metadata.
- If the question says MSCK leaves deleted partitions in the catalog, think DROP PARTITION, because repair only adds entries.
- If the question says MSCK adds nothing despite Hive paths, think `glue:BatchCreatePartition`, because the caller must be authorized to register partitions.
- If the question says predictable dates with no repeated registration, think projection, because Athena computes paths from configured rules.
- If the question says reuse projection in Spectrum, think standard partition metadata, because projection applies to Athena queries.
- If the question says a new partition must be visible right after a program writes it, think the Glue CreatePartition API, because the catalog then does not wait for a crawler.

### Remember

- A Glue table supports up to three partition indexes.
- Projection can perform worse when many calculated locations are empty.
- MSCK can time out with many partitions and leave registration incomplete; add routine new partitions with ADD PARTITION.
- Projection types: enum, integer, date, injected.
- A SerDe parses the table's data format.
- CreatePartition and BatchCreatePartition register partitions from code.

> **Trap:** MSCK does not discover non-Hive date paths. Register explicit locations or configure projection.

> **Trap:** Projection replaces partition lookups for Athena; other engines still need standard metadata.
