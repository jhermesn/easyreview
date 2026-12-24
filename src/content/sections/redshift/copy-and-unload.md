---
title: "Loading with COPY and exporting with UNLOAD"
level: associate
order: 920
facts:
  - id: file-parallel
    text: "COPY loads multiple or splittable files in parallel and splits uncompressed CSV, Parquet or ORC files of 128 MB or more; for other formats AWS recommends similar files of 1 MB to 1 GB compressed, in a multiple of the cluster slices."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-use-multiple-files.html
  - id: manifest
    text: "A COPY manifest lists exact object URLs; a missing mandatory file fails the load, mandatory defaults to false, and finding no files also fails."
    source: https://docs.aws.amazon.com/redshift/latest/dg/loading-data-files-using-manifest.html
  - id: role
    text: "COPY uses an attached IAM role to authorize source access and requires INSERT privilege on the target table."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_COPY.html
  - id: load-errors
    text: "SYS_LOAD_ERROR_DETAIL reports COPY error details including the file line, column and error message."
    source: https://docs.aws.amazon.com/redshift/latest/dg/SYS_LOAD_ERROR_DETAIL.html
  - id: legacy-errors
    text: "STL_LOAD_ERRORS covers main provisioned clusters; SYS_LOAD_ERROR_DETAIL also covers Serverless and concurrency scaling."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_STL_LOAD_ERRORS.html
  - id: auto-copy
    text: "An S3 event integration and COPY JOB detect new files and track loaded files; source bucket and target warehouse must share a Region."
    source: https://docs.aws.amazon.com/redshift/latest/dg/loading-data-copy-job.html
  - id: unload-files
    text: "UNLOAD writes files in parallel by default, and PARALLEL OFF writes serially into files of at most 6.2 GB; PARTITION BY writes Hive-style partition folders that must be registered separately in a catalog."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_UNLOAD.html
  - id: export-controls
    text: "UNLOAD supports SSE-KMS through ENCRYPTED and KMS_KEY_ID, MANIFEST lists output files, a bucket in another Region needs REGION, and ALLOWOVERWRITE cannot be combined with CLEANPATH, which deletes destination files."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_UNLOAD.html
  - id: single-copy
    text: "Several concurrent COPY commands loading one table force a serialized load; one COPY over an object prefix or manifest loads the files in parallel."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-single-copy-command.html
  - id: inserts
    text: "AWS recommends COPY for large loads because individual INSERT statements can be prohibitively slow; data already in Redshift tables can move with INSERT INTO SELECT or CREATE TABLE AS."
    source: https://docs.aws.amazon.com/redshift/latest/dg/t_Loading_tables_with_the_COPY_command.html
  - id: default-role
    text: "CREATE EXTERNAL SCHEMA and other commands, including COPY, can name the IAM role set as default for the warehouse with the default keyword."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/default-iam-role.html
  - id: load-checks
    text: "MAXERROR lets a COPY continue until the error count is reached and defaults to 0; NOLOAD checks the data files without loading them."
    source: https://docs.aws.amazon.com/redshift/latest/dg/copy-parameters-data-load.html
cards:
  - id: redshift-029
    q: "An Amazon Redshift load must read a precise set of objects and fail if one is missing. What fits?"
    a: "A COPY manifest with mandatory set to true for required objects."
    facts: [manifest]
  - id: redshift-030
    q: "Where should an Amazon Redshift Serverless COPY failure be investigated?"
    a: "SYS_LOAD_ERROR_DETAIL, including the failing column, file line and error message."
    facts: [load-errors, legacy-errors]
  - id: redshift-031
    q: "Amazon Redshift must ingest newly arriving S3 files without an external scheduler. What setup fits?"
    a: "Create an S3 event integration and COPY JOB in the same Region as the source bucket and target warehouse."
    facts: [auto-copy]
  - id: redshift-032
    q: "Does Amazon Redshift UNLOAD PARALLEL OFF guarantee a single output file?"
    a: "No. Output is serial, but files still have a 6.2 GB maximum."
    facts: [unload-files]
    trap: true
  - id: redshift-033
    q: "Does Amazon Redshift UNLOAD PARTITION BY automatically register an external table?"
    a: "No. It creates partition folders; register them separately in the catalog."
    facts: [unload-files]
    trap: true
  - id: redshift-034
    q: "How should an Amazon Redshift UNLOAD explicitly choose an SSE-KMS key?"
    a: "Use ENCRYPTED with KMS_KEY_ID and appropriate authorization."
    facts: [export-controls]
  - id: redshift-035
    q: "Can Amazon Redshift UNLOAD combine CLEANPATH and ALLOWOVERWRITE for reruns?"
    a: "No. Choose deletion of existing destination files with CLEANPATH or overwriting with ALLOWOVERWRITE."
    facts: [export-controls]
    trap: true
  - id: redshift-117
    q: "Several jobs run concurrent Amazon Redshift COPY commands into one table, one file each. Does this load the table in parallel?"
    a: "No. Concurrent COPY commands on one table are serialized.\nUse a single COPY with a prefix or manifest."
    facts: [single-copy]
    trap: true
  - id: redshift-118
    q: "Which Amazon Redshift COPY option checks data files for errors without loading any rows?"
    a: "`NOLOAD`. It only checks the files.\n`MAXERROR` is different: it lets a real load continue past some bad rows."
    facts: [load-checks]
---
Amazon Redshift bulk transfers depend on file layout and exact object selection. COPY loads source files; UNLOAD controls how query results become reusable files in Amazon S3.

### How it works

1. Stage data as files and load them with one COPY per table, not row-by-row INSERT statements. Prepare multiple files for formats that cannot be split, and authorize COPY with an attached IAM role and table INSERT privilege.
2. Check doubtful files with NOLOAD, or allow a bounded number of bad rows with MAXERROR. Use a manifest when a prefix could include unwanted objects. Investigate rejected data with SYS_LOAD_ERROR_DETAIL.
3. For ongoing arrivals, configure the S3 event integration before creating COPY JOB.
4. Choose export format, partition folders, encryption and rerun behavior before UNLOAD. Register external partitions separately.

### Exam cues

- If the question says loading with many single-row INSERT statements is slow, think COPY from files, because it is the bulk load path.
- If the question says a required input object must exist, think a mandatory manifest entry, because prefix discovery does not name an exact set.
- If the question says serial export must fit one file, think the 6.2 GB limit, because PARALLEL OFF can still produce multiple files.

### Remember

- Compressed files that cannot be split: 1 MB to 1 GB each.
- MAXERROR defaults to 0; NOLOAD loads nothing.
- `IAM_ROLE default` uses the default role of the warehouse.
- Concurrent COPY commands into one table run serialized.
- UNLOAD defaults to parallel output and needs REGION for a destination in another Region.
- CLEANPATH and ALLOWOVERWRITE are mutually exclusive.

> **Trap:** Partition folders do not create catalog entries.
