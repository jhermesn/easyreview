---
title: Table mappings, LOBs and validation
level: associate
order: 50
facts:
  - id: mapping-filters
    text: "DMS table mappings choose source schemas and tables, while column filters restrict which rows are replicated."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.CustomizingTasks.TableMapping.html
  - id: mapping-transform
    text: "DMS transformation rules can rename objects, change letter case, add or remove columns and change column data types."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.CustomizingTasks.TableMapping.SelectionTransformation.Transformations.html
  - id: limited-lob
    text: "Limited LOB mode preallocates memory for bulk loading and truncates values above LobMaxSize (at most 100 MB) with a log warning; query the longest source LOB first to set the limit."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.LOBSupport.html
  - id: inline-lob
    text: "Full LOB mode copies values of any size in pieces and can be slow; inline LOB mode sends small LOBs inline and larger ones in full LOB mode, and is unavailable for endpoints without full LOB support, such as S3 and Redshift."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.LOBSupport.html
  - id: parallel-table-load
    text: "DMS table settings support parallel full load using partitions or column ranges, subject to source endpoint support."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.CustomizingTasks.TableMapping.SelectionTransformation.Tablesettings.html
  - id: parallel-table-count
    text: "MaxFullLoadSubTasks controls how many tables DMS loads concurrently; increasing concurrency too far can reduce performance."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_BestPractices.html
  - id: load-object-timing
    text: "AWS recommends disabling target constraints and triggers for full load, creating supporting secondary indexes before CDC, and enabling triggers just before cutover."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_BestPractices.html
  - id: validation-rows
    text: "DMS validation needs a primary key or unique index, compares source and target rows and reports mismatches in target control tables; PostgreSQL targets on DMS 3.6.1 and later use awsdms_validation_failures_v2."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Validating.html
  - id: validation-workload
    text: "Validation adds queries and resource use at both endpoints and on the network; validation-only tasks compare data without migrating it."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Validating.html
  - id: target-prep
    text: "TargetTablePrepMode sets how full load treats existing target tables: DO_NOTHING leaves data and metadata, DROP_AND_CREATE replaces the table and TRUNCATE_BEFORE_LOAD removes only the data."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.CustomizingTasks.TaskSettings.FullLoad.html
  - id: performance-factors
    text: "DMS migration speed depends on source resources, network throughput, replication server capacity, how fast the target ingests, the data and the number of objects."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_BestPractices.html#CHAP_BestPractices.Performance
  - id: batch-apply
    text: "DMS applies changes transactionally by default; batch optimized apply groups them for efficiency but allows temporary lapses in transactional integrity and almost always violates referential integrity constraints."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.CustomizingTasks.TaskSettings.ChangeProcessingTuning.html
  - id: table-statistics
    text: "DMS table statistics show the state of each table and how many inserts, updates and deletes have occurred for it, as a measure of progress."
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Monitoring.html
cards:
  - id: dms-033
    q: "An AWS DMS migration must omit some rows and rename a column. Which mapping mechanisms serve those needs?"
    a: "Use a row filter for the rows and a transformation rule to rename the column."
    facts: [mapping-filters, mapping-transform]
  - id: dms-034
    q: "AWS DMS limited LOB mode completes with warnings for values above LobMaxSize. Were those values fully copied?"
    a: "No. DMS truncates oversized LOBs. Measure maximum source length and choose a sufficient limit or another supported mode."
    facts: [limited-lob]
    trap: true
  - id: dms-035
    q: "An AWS DMS source has mostly small LOBs and a few large ones. Which mode preserves both while optimizing small values?"
    a: "Inline LOB mode, if the endpoints support it. Small values move inline and larger ones use full LOB mode."
    facts: [inline-lob]
  - id: dms-036
    q: "One AWS DMS table dominates full-load duration. Which setting splits work within that table?"
    a: "A parallel-load table setting using partitions or column ranges, where the source supports it. MaxFullLoadSubTasks controls table concurrency."
    facts: [parallel-table-load, parallel-table-count]
  - id: dms-037
    q: "When should target triggers be enabled for an AWS DMS full-load-plus-CDC migration?"
    a: "Just before cutover. Disable them during loading; supporting secondary indexes should be ready before CDC."
    facts: [load-object-timing]
  - id: dms-038
    q: "Can AWS DMS validate a table with neither a primary key nor a unique index?"
    a: "No. Data validation requires one of those keys."
    facts: [validation-rows]
    trap: true
  - id: dms-039
    q: "How can AWS DMS compare existing source and target rows without running another data migration?"
    a: "Run a validation-only task. Budget for the extra queries on both endpoints and network use."
    facts: [validation-workload]
  - id: dms-040
    q: "Where should a team look for AWS DMS validation mismatches on a PostgreSQL target with DMS 3.6.1 or later?"
    a: "The target validation control table awsdms_validation_failures_v2."
    facts: [validation-rows]
  - id: dms-067
    q: "An AWS DMS full load must empty existing target tables but keep their definitions. Which target preparation mode fits?"
    a: "`TRUNCATE_BEFORE_LOAD`. `DROP_AND_CREATE` replaces the table, and `DO_NOTHING` leaves the old rows."
    facts: [target-prep]
  - id: dms-068
    q: "AWS DMS applies changes to a relational target too slowly and temporary lapses in transactional integrity are acceptable. Which option helps?"
    a: "Batch optimized apply. It groups changes into batches; turn off referential constraints while it runs."
    facts: [batch-apply]
  - id: dms-086
    q: "AWS DMS table statistics show that every table finished loading. Does that prove that source and target rows are equal?"
    a: "No. Table statistics report progress and counts of operations. Turn on **data validation**, which compares each source row with its target row."
    trap: true
    facts: [table-statistics, validation-rows]
---
AWS Database Migration Service mappings control which data moves and how it is shaped. Large object (LOB) settings balance memory and transfer cost against truncation risk. Validation compares the resulting rows with their source.

### How it works

1. Select schemas and tables, filter rows by column values, and apply transformations such as renaming or changing column types.
2. Measure LOB lengths before choosing a mode. Limited mode needs a sufficient size limit; full mode copies values in pieces; inline mode combines inline transfer with full mode for larger values.
3. Use table parallel-load settings to divide a large table. Use `MaxFullLoadSubTasks` to increase concurrent tables only while resources can support the additional work.
4. Disable target constraints and triggers during full load. Build supporting secondary indexes before CDC. Enable triggers just before cutover.
5. Choose the target preparation mode before the load. For a slow migration, check the source, network, replication instance and target; batch apply can speed up changes.
6. Validate corresponding rows when a primary key or unique index is present. Inspect target mismatch control tables and allow capacity for comparison queries. A validation-only task can perform the comparison separately.

| LOB mode | Fits | Limitation |
| --- | --- | --- |
| Limited | A measured maximum fits the configured limit. | Larger values are truncated with a warning. |
| Full | Values must be copied regardless of size. | Piecewise retrieval can be slow. |
| Inline | Mostly small values with some large values. | Requires endpoint support for full LOB mode. |

### Exam cues

- If the question says LOB values were shortened, think limited mode size, because exceeding the limit causes truncation.
- If the question says one huge table delays full load, think parallel-load table segments, because table concurrency alone does not divide that table.
- If the question says empty the target tables but keep their definitions, think `TRUNCATE_BEFORE_LOAD`, because drop and create replaces the table.
- If the question says change apply is too slow and brief inconsistency is acceptable, think batch apply, because it groups changes.
- If the question says compare an already loaded target, think validation-only, because it does not migrate data.

### Remember

- Limited LOB mode accepts a configured maximum of 100 MB.
- S3 and Redshift endpoints do not support inline LOB mode.
- Validation requires a primary key or unique index and consumes endpoint resources.
- PostgreSQL targets on DMS 3.6.1 and later use the v2 validation failure table.
- Table statistics show progress; data validation compares rows.

> **Trap:** Increasing every concurrency or LOB size setting can reduce throughput by exhausting resources. Measure the data and tune within available capacity.
