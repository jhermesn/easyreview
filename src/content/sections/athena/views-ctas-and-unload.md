---
title: Views, CTAS and UNLOAD
level: associate
order: 50
facts:
  - id: logical-view
    text: An Athena view holds a query definition rather than physical data, and its defining query runs whenever the view is referenced.
    source: https://docs.aws.amazon.com/athena/latest/ug/views.html
  - id: shared-view
    text: Glue Data Catalog views provide a common view across Athena and Redshift and use the creator's permissions, allowing readers to query the view without access to its base tables.
    source: https://docs.aws.amazon.com/athena/latest/ug/views.html
  - id: catalog-view-limits
    text: Athena Data Catalog views cannot reference other views, federated sources or external Hive metastores; the underlying S3 tables must be managed through Lake Formation.
    source: https://docs.aws.amazon.com/athena/latest/ug/views-glue.html
  - id: ctas-output
    text: "CTAS writes query results to S3 as a new table and can convert to Parquet (the default) or ORC, compress, partition and bucket them in the same statement."
    source: https://docs.aws.amazon.com/athena/latest/ug/considerations-ctas.html
  - id: insert-limit
    text: "CTAS and INSERT INTO each write at most 100 partitions per statement; load more with a CTAS followed by INSERT INTO statements whose non-overlapping WHERE clauses cover up to 100 partitions each."
    source: https://docs.aws.amazon.com/athena/latest/ug/ctas-insert-into.html
  - id: partition-order
    text: For partitioned CTAS and INSERT INTO, the partition columns must appear last in the SELECT column list.
    source: https://docs.aws.amazon.com/athena/latest/ug/insert-into.html
  - id: append-files
    text: INSERT INTO adds new files without modifying existing S3 files; repeating the same selected rows adds those rows again.
    source: https://docs.aws.amazon.com/athena/latest/ug/insert-into.html
  - id: unload-format
    text: UNLOAD exports query results without creating a table and supports Parquet, ORC, Avro, JSON and TEXTFILE, while ordinary SELECT output is CSV.
    source: https://docs.aws.amazon.com/athena/latest/ug/unload.html
  - id: unload-destination
    text: "Nonpartitioned UNLOAD needs an empty S3 destination while partitioned UNLOAD can write repeatedly to it; output is written in parallel, so ORDER BY sorts within each file but not across files."
    source: https://docs.aws.amazon.com/athena/latest/ug/unload.html
  - id: orphaned-data
    text: "A CTAS external_location must be empty, and Athena never overwrites data there; a failed CTAS or INSERT INTO can leave orphaned files that later queries read, listed in the data manifest."
    source: https://docs.aws.amazon.com/athena/latest/ug/considerations-ctas.html
  - id: dedup
    text: "To keep the latest record per key, AWS suggests aggregate functions such as max_by instead of row_number or rank, which use more resources."
    source: https://docs.aws.amazon.com/athena/latest/ug/performance-tuning-query-optimization-techniques.html
  - id: schedule
    text: "Step Functions can start an Athena query and wait for it to finish, running ad hoc or scheduled queries without servers."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-athena.html
cards:
  - id: athena-045
    q: An Athena report must reflect its base tables without maintaining a separate derived dataset. Which object stores the reusable query?
    a: An Athena view. Its defining query runs each time the view is referenced.
    facts: [logical-view]
  - id: athena-046
    q: Athena and Redshift readers need a common restricted view without direct access to base tables. Which view type fits?
    a: A Glue Data Catalog view using definer permissions. Readers can receive view access without base-table access.
    facts: [shared-view]
  - id: athena-047
    q: Can an Athena Data Catalog view wrap a federated database source?
    a: No. Data Catalog views do not support Athena federated sources.
    trap: true
    facts: [catalog-view-limits]
  - id: athena-048
    q: An Athena query must export Parquet for another job without creating a catalog table. Which statement fits?
    a: UNLOAD with Parquet output. CTAS also writes query data but creates a table.
    facts: [unload-format, ctas-output]
  - id: athena-049
    q: "An Athena load would write 180 partitions with CTAS or INSERT INTO. How should it be divided?"
    a: "Into statements of at most 100 partitions each, for example a CTAS and then INSERT INTO with non-overlapping WHERE ranges."
    facts: [insert-limit]
  - id: athena-050
    q: A batch repeats the same Athena INSERT INTO SELECT after a successful run. Does it replace the earlier S3 files?
    a: No. It writes additional files and adds the selected rows again.
    trap: true
    facts: [append-files]
  - id: athena-051
    q: Must every Athena UNLOAD destination be empty, including partitioned output?
    a: No. Empty destinations are required for nonpartitioned UNLOAD; partitioned UNLOAD can write repeatedly to the same partitions.
    trap: true
    facts: [unload-destination]
  - id: athena-052
    q: An Athena UNLOAD query contains ORDER BY. Can a consumer assume all output files form one globally sorted sequence?
    a: No. Each file can be sorted internally, but parallel output files are not globally ordered.
    trap: true
    facts: [unload-destination]
  - id: athena-075
    q: "An Athena CTAS query points external_location at an S3 prefix that already holds last week's output. Will it replace those files?"
    a: "No. The CTAS location must be empty and Athena does not overwrite it; use a new prefix or delete the old data first."
    facts: [orphaned-data]
    trap: true
---
Athena offers separate tools for reusable query definitions and reusable query output. A view stores a definition. CTAS creates a derived table, while UNLOAD exports files for consumers that do not need a table.

### How it works

1. Choose an Athena view to simplify recurring query text. Its defining query runs whenever the view is used.
2. Choose a Glue Data Catalog view for shared Athena and Redshift access under definer permissions. Readers need access to the view; the definer needs access to its base tables.
3. Use CTAS to persist selected results as a derived table in S3. It can compress, partition and bucket the output in one statement, into an empty location. For partitioned output, put partition columns last in SELECT.
4. Use INSERT INTO to add batches to an existing table. CTAS and INSERT INTO write at most 100 partitions per statement. Account for duplicate rows when rerunning a batch, and use Step Functions to run scheduled appends.
5. To clean data while writing a curated table, keep the latest record per key with `max_by` rather than `row_number`.
6. Use UNLOAD for a large file export without a table; workers write output in parallel. Give nonpartitioned output an empty destination, and inspect leftover files after failed writes.

| Requirement | Operation | What persists |
|---|---|---|
| Reuse query text | Athena view | Query definition |
| Share a governed view across engines | Data Catalog view | Common definition with definer permissions |
| Query a prepared derived dataset | CTAS | Table and S3 data |
| Append to an existing table | INSERT INTO | Additional S3 files |
| Export non-CSV results without a table | UNLOAD | Files in the chosen format |

### Exam cues

- If the question says share a view without exposing base tables, think Data Catalog view, because it uses definer permissions.
- If the question says export JSON or Parquet without creating metadata for a table, think UNLOAD, because it writes files without a new table.
- If the question says duplicate rows after retrying a successful INSERT, think append behavior, because existing files are not replaced.
- If the question says an INSERT spans too many partitions, think filtered batches, because each statement writes at most 100 partitions.

### Remember

- UNLOAD supports Parquet, ORC, Avro, JSON and TEXTFILE.
- Ordinary SELECT output is CSV.
- Partition columns belong last in SELECT for partitioned CTAS and INSERT INTO.
- Data Catalog views cannot reference other views or federated sources.
- A CTAS target must be empty.
- Failed CTAS and INSERT INTO writes can leave orphaned files.

> **Trap:** A view is a logical table. It does not materialize the query's data.

> **Trap:** UNLOAD with ORDER BY does not guarantee a global order across output files.
