---
title: Schema evolution and the Glue Schema Registry
level: associate
order: 70
facts:
  - id: registry-formats
    text: "Glue Schema Registry versions Avro, JSON Schema and Protobuf schemas and integrates with Apache Kafka, Amazon MSK, Kinesis Data Streams, Managed Service for Apache Flink and Lambda."
    source: https://docs.aws.amazon.com/glue/latest/dg/schema-registry.html
  - id: backward
    text: "In Glue Schema Registry, BACKWARD lets consumers on the new schema read the previous version's data, and FORWARD lets consumers on the previous schema read data written with the new one."
    source: https://docs.aws.amazon.com/glue/latest/dg/schema-registry.html
  - id: full
    text: "Glue Schema Registry FULL checks both directions against adjacent versions and the _ALL modes check every previous version; NONE skips checks and DISABLED blocks new versions."
    source: https://docs.aws.amazon.com/glue/latest/dg/schema-registry.html
  - id: format-rules
    text: "Glue Schema Registry's BACKWARD examples allow deleting Avro fields or adding optional ones; JSON Schema optional-property additions also depend on the old schema's additionalProperties setting."
    source: https://docs.aws.amazon.com/glue/latest/dg/schema-registry.html
  - id: column-access
    text: "Athena reads Parquet by name and ORC by position by default, switchable with SerDe properties; name access supports adding, removing and reordering columns but not renaming, while position access supports renaming."
    source: https://docs.aws.amazon.com/athena/latest/ug/handling-schema-updates-chapter.html
  - id: partition-serde
    text: "Athena table SerDe access properties do not automatically propagate to partitions; partition definitions need their own property settings."
    source: https://docs.aws.amazon.com/athena/latest/ug/handling-schema-updates-chapter.html
  - id: crawler-control
    text: "A Glue crawler can log schema changes without updating a table by using UpdateBehavior LOG, and can make partition metadata inherit from the table through InheritFromTable."
    source: https://docs.aws.amazon.com/glue/latest/dg/crawler-schema-changes-prevent.html
  - id: iceberg-evolution
    text: "Athena Iceberg schema evolution supports adding, dropping, renaming and reordering columns through metadata changes without rewriting data files."
    source: https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg-evolving-table-schema.html
  - id: serializer
    text: "The registry serializer fails a record that does not match a registered schema, so it never reaches the destination; records that pass carry the schema version ID that consumers use to fetch the schema."
    source: https://docs.aws.amazon.com/glue/latest/dg/schema-registry-works.html
  - id: partition-mismatch
    text: "Athena raises HIVE_PARTITION_SCHEMA_MISMATCH when partition and table schemas are incompatible; CSV, JSON and Avro are verified by column position, so dropping and re-adding the affected partition is the usual fix."
    source: https://docs.aws.amazon.com/athena/latest/ug/updates-and-partitions.html
cards:
  - id: data-engineering-052
    q: "A new Amazon MSK consumer must read records written with the previous schema. Which AWS Glue Schema Registry compatibility direction fits?"
    a: "BACKWARD. The new reader must understand old data."
    facts: [registry-formats, backward]
  - id: data-engineering-053
    q: "An old Kinesis Data Streams consumer must read records written with a new schema. Which AWS Glue Schema Registry compatibility direction fits?"
    a: "FORWARD. The old reader must understand new data."
    facts: [registry-formats, backward]
  - id: data-engineering-054
    q: "An AWS Glue Schema Registry contract must preserve reader compatibility in both directions across all retained versions. Which mode fits?"
    a: "FULL_ALL. FULL checks adjacent versions; FULL_ALL extends both directions across prior versions."
    facts: [full]
  - id: data-engineering-055
    q: "Does AWS Glue Schema Registry NONE stop producers from registering new schema versions?"
    a: "No. NONE skips compatibility checks. DISABLED blocks new versions."
    trap: true
    facts: [full]
  - id: data-engineering-056
    q: "Does AWS Glue Schema Registry BACKWARD accept every optional-property addition in JSON Schema?"
    a: "No. Acceptance also depends on additionalProperties in the previous JSON Schema. Optional alone is not a universal compatibility guarantee."
    trap: true
    facts: [format-rules]
  - id: data-engineering-057
    q: "An Amazon Athena Parquet table uses default column access. Can a metadata-only column rename preserve its name-based mapping to existing files?"
    a: "No. Parquet reads by name by default, and name-based access does not support renaming."
    trap: true
    facts: [column-access]
  - id: data-engineering-058
    q: "An Amazon Athena ORC table must add columns in the middle and remove old columns. Which column-access method fits?"
    a: "Read by name by setting orc.column.index.access to false. The default is position-based."
    facts: [column-access]
  - id: data-engineering-060
    q: "An AWS Glue crawler must preserve a deliberately curated table schema and align partition metadata with it. Which controls fit?"
    a: "UpdateBehavior LOG for the table and InheritFromTable for partition metadata."
    facts: [crawler-control]
  - id: data-engineering-078
    q: "A producer using the AWS Glue Schema Registry serializer sends a record that matches no registered schema. Does the stream receive it?"
    a: "No. The serializer raises an exception and the application fails to deliver the record."
    facts: [serializer]
  - id: data-engineering-079
    q: "Amazon Athena queries over a partitioned CSV table fail with HIVE_PARTITION_SCHEMA_MISMATCH after a column type change. What is the usual fix?"
    a: "Drop the affected partition and add it again, so its schema matches the table."
    facts: [partition-mismatch]
---
Schema evolution changes the contract between stored or streamed records and their readers. AWS Glue Schema Registry controls streaming schema versions. Athena column access determines which table changes still match existing files.

### How it works

1. Register a schema in Glue Schema Registry using Avro, JSON Schema or Protobuf. The producer's serializer rejects records that do not match and tags the rest with a schema version ID.
2. Choose which readers must tolerate which data versions. The registry checks new-version registration against that compatibility policy.
3. Extend checks across history with an ALL mode when readers must handle more than adjacent versions.
4. For Athena files, inspect both format and column-access method before changing columns. Apply relevant SerDe settings to partitions too.
5. Control crawlers when their discoveries must not overwrite the intended Data Catalog schema.
6. When table and partition schemas drift apart, queries can fail with a partition schema mismatch.
7. For Iceberg tables, Athena supports metadata-only column additions, drops, renames and reordering without rewriting the stored data files.

| Mode | Reader requirement |
|---|---|
| BACKWARD | New reader accepts previous data |
| FORWARD | Previous reader accepts new data |
| FULL | Both directions across adjacent versions |
| Corresponding ALL mode | Extends checks across previous versions |
| NONE | Accepts new versions without compatibility checks |
| DISABLED | Prevents new versions |

### Exam cues

- If the question says bad producers must be stopped before the stream, think the registry serializer, because it fails records that match no schema.
- If the question says new consumers must replay old records, think BACKWARD, because the new reader must accept older data.
- If the question says old consumers must survive new producers, think FORWARD, because the previous reader must accept new data.
- If the question says Athena must reorder Parquet columns, think name-based access, because field names preserve the mapping.
- If the question says protect curated catalog metadata from crawler changes, think LOG and partition inheritance, because discovery need not overwrite the table schema.

### Remember

- Parquet defaults to reading by name; ORC defaults to reading by index.
- Adding a column at the end has broad format support in Athena.
- Optional fields do not make every JSON Schema change compatible.
- Schema Registry NONE and DISABLED have different effects.
- Iceberg schema changes do not rewrite the underlying data files.

> **Trap:** A schema change accepted for one format is not automatically safe for another. Check compatibility rules and whether readers match fields by name or position.
