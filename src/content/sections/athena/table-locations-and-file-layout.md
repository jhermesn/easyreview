---
title: "Table locations and file layout"
level: associate
order: 25
facts:
  - id: folder
    text: "The LOCATION of an Athena table is a folder path in S3 or an access point alias, with a trailing slash; file names, wildcards and glob patterns are not allowed."
    source: https://docs.aws.amazon.com/athena/latest/ug/tables-location-format.html
  - id: reads-all
    text: "Athena reads all data in the S3 folder of a table, so data that should stay out needs a different folder."
    source: https://docs.aws.amazon.com/athena/latest/ug/tables-location-format.html
  - id: double-slash
    text: "An Athena table location must not contain empty folders, which show as a double slash (`//`) in the path."
    source: https://docs.aws.amazon.com/athena/latest/ug/tables-location-format.html
  - id: hidden
    text: "Athena treats source files whose names start with an underscore or a dot as hidden and does not read them; renaming the files solves it."
    source: https://docs.aws.amazon.com/athena/latest/ug/troubleshooting-athena.html
  - id: zip
    text: "Athena reads several compression formats, such as GZIP, BZIP2 and Snappy, but does not support ZIP files."
    source: https://docs.aws.amazon.com/athena/latest/ug/compression-formats.html
  - id: sorted
    text: "When Parquet or ORC files are sorted by a filtered column, Athena can skip parts of the files by comparing the filter with their stored minimum and maximum values."
    source: https://docs.aws.amazon.com/athena/latest/ug/performance-tuning-data-optimization-techniques.html#performance-tuning-use-columnar-file-formats
  - id: sort-not-partition
    text: "For rare filters on a short time window, AWS suggests records sorted by timestamp instead of partitions by hour, because sorting is almost as efficient and avoids extra partitions."
    source: https://docs.aws.amazon.com/athena/latest/ug/performance-tuning-data-optimization-techniques.html#performance-tuning-avoid-optimizing-for-rare-queries
  - id: file-balance
    text: "The number of compressed files limits how many Athena workers can process a query, so a dataset should have neither too many files nor too few."
    source: https://docs.aws.amazon.com/athena/latest/ug/performance-tuning-data-optimization-techniques.html#performance-tuning-compress-data
  - id: flat
    text: "Files should sit directly in the partition location, because extra folder levels below it make Athena list S3 several times while it plans the query."
    source: https://docs.aws.amazon.com/athena/latest/ug/performance-tuning-data-optimization-techniques.html#performance-tuning-avoid-additional-storage-hierarchies-beyond-the-partition
  - id: equality
    text: "Queries run faster with an equality condition on every partition key; a missing or range condition makes Athena filter the list of all partitions, which matters with tens of thousands of them."
    source: https://docs.aws.amazon.com/athena/latest/ug/performance-tuning-data-optimization-techniques.html#performance-tuning-query-partitions-by-equality
cards:
  - id: athena-080
    q: "Which path should the LOCATION of an Amazon Athena table contain: `s3://bucket/data/sales.csv` or `s3://bucket/data/`?"
    a: "`s3://bucket/data/`. LOCATION is a folder with a trailing slash, never a file name."
    facts: [folder]
  - id: athena-081
    q: "Two datasets with different columns share one S3 folder. What happens to an Amazon Athena table defined on that folder?"
    a: "Athena reads **all** files in the folder, so rows of both datasets mix. Give each dataset its own folder."
    trap: true
    facts: [reads-all]
  - id: athena-082
    q: "An Amazon Athena table does not return the rows of a file named `_part-01.csv`. Why?"
    a: "Athena treats names that start with `_` or `.` as hidden. Rename the file."
    trap: true
    facts: [hidden]
  - id: athena-083
    q: "A partner delivers ZIP archives of CSV files to S3. Can Amazon Athena query them as they are?"
    a: "No. ZIP is not supported. Convert the files, for example to GZIP or Parquet."
    trap: true
    facts: [zip]
  - id: athena-084
    q: "An Amazon Athena table is partitioned by day, and some queries filter one hour. How can they scan less without hourly partitions?"
    a: "**Sort** the records by timestamp inside Parquet or ORC files. Athena then skips blocks by their minimum and maximum values."
    facts: [sorted, sort-not-partition]
  - id: athena-085
    q: "A daily job merges all gzip text of an Amazon Athena table into one huge file. Why can queries get slower?"
    a: "The number of compressed files limits how many workers can read at once. Aim for neither one huge file nor many tiny ones."
    trap: true
    facts: [file-balance]
  - id: athena-086
    q: "An Amazon Athena table has 50,000 partitions with keys Region and day. Queries filter only on day. What makes them faster?"
    a: "An equality condition on **both** keys. Without it Athena must filter the list of all partitions."
    facts: [equality]
---
An Athena table is a pointer to a folder in Amazon S3. When a query returns nothing, returns foreign rows or runs slowly, the cause is often the path of the table or the way its files are written.

### How it works

1. Give each table its own folder and set LOCATION to it, with a trailing slash.
2. Athena reads every file under that folder, except files whose names start with an underscore or a dot.
3. Write columnar files that are neither tiny nor few, with the rows sorted by the column that queries filter most.
4. Keep the files flat inside each partition folder, and filter every partition key with an equality condition when the table has very many partitions.

| Symptom | Likely cause |
| --- | --- |
| Rows of another dataset appear | Two datasets share the folder of the table |
| A file is never read | Its name starts with `_` or `.` |
| The table finds no data | LOCATION names a file, uses a wildcard or contains `//` |
| ZIP archives are not read | Format not supported by Athena |
| Range filter scans whole files | Rows are not sorted by that column |

### Exam cues

- If the question says an Athena table returns no rows although files exist, think the LOCATION path and hidden file names, because a file name, `//` or a leading underscore keeps data out.
- If the question says fewer bytes scanned without a new partition key, think sorted Parquet or ORC, because the statistics of each block become selective.
- If the question says the source files are ZIP archives, think a conversion step first, because Athena cannot read ZIP.

### Remember

- LOCATION: a folder with a trailing slash, no wildcard, no `//`.
- Names that start with `_` or `.` are ignored.
- Not too many files, not too few.
- ZIP is not supported.

> **Trap:** LOCATION accepts a folder, never a file name. To query one file only, put it in a folder of its own.
