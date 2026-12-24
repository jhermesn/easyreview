---
title: "Crawler targets, permissions and run time"
level: associate
order: 85
facts:
  - id: role
    text: "A crawler assumes the IAM role you specify. The role needs the AWSGlueServiceRole policy or an equivalent, plus permission to read the data store."
    source: https://docs.aws.amazon.com/glue/latest/dg/crawler-prereqs.html
  - id: database
    text: "A crawler writes its tables to a database in the Data Catalog; if the crawler names no database, they go to the default database."
    source: https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html
  - id: schedule
    text: "A crawler runs on demand or on its own schedule, which you can write in cron format."
    source: https://docs.aws.amazon.com/glue/latest/dg/schedule-crawler.html
  - id: start-api
    text: "The StartCrawler API starts a crawl regardless of the schedule and returns CrawlerRunningException when that crawler is already running."
    source: https://docs.aws.amazon.com/glue/latest/webapi/API_StartCrawler.html
  - id: jdbc-target
    text: "A crawler can catalog relational databases through a Glue JDBC connection and an include path of database/schema/table, or database/table for engines such as MySQL and Oracle."
    source: https://docs.aws.amazon.com/glue/latest/dg/define-crawler-choose-data-sources.html
  - id: jdbc-access
    text: "A JDBC crawler can create tables only for objects that the user name in its connection can access."
    source: https://docs.aws.amazon.com/glue/latest/dg/define-crawler-choose-data-sources.html
  - id: table-or-partition
    text: "When most schemas at an S3 folder level are similar, the crawler creates one table with partitions; to get separate tables, add each table root folder as its own data store."
    source: https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html#crawler-s3-folder-table-partition
  - id: similarity
    text: "AWS Support documents the similarity threshold as above 70 percent; folders whose schemas do not match become separate tables."
    source: https://aws.amazon.com/premiumsupport/knowledge-center/glue-crawler-multiple-tables/
  - id: table-threshold
    text: "TableThreshold sets the most tables a crawler may create. When a crawl detects more, it fails and writes nothing to the Data Catalog."
    source: https://docs.aws.amazon.com/glue/latest/dg/crawler-maximum-number-of-tables.html
  - id: first-megabyte
    text: "A crawler lists each file and reads the first megabyte of new ones, so many small files take longer than a few large ones. For Parquet, Avro and ORC it reads the metadata stored in the file."
    source: https://aws.amazon.com/premiumsupport/knowledge-center/long-running-glue-crawler/
  - id: exclude-speed
    text: "Exclude patterns make a crawl faster because the crawler has fewer files to list."
    source: https://aws.amazon.com/premiumsupport/knowledge-center/long-running-glue-crawler/
  - id: scan-rate
    text: "The crawler scan rate is a percentage of the read capacity units of a DynamoDB table; it is a setting of DynamoDB targets."
    source: https://docs.aws.amazon.com/glue/latest/webapi/API_DynamoDBTarget.html
  - id: crawl-billing
    text: "Crawlers are billed by the second for the DPUs they use, with a minimum of 10 minutes for each crawl."
    source: https://aws.amazon.com/glue/pricing/
cards:
  - id: glue-121
    q: "An AWS Glue crawler has the AWSGlueServiceRole policy and still cannot read its S3 source. What should be added to its role?"
    a: "Read permission on that data store. The service policy covers the Data Catalog, and access to the source is granted separately."
    facts: [role]
  - id: glue-122
    q: "Which AWS Glue feature registers the schema of tables in a relational database in the Data Catalog without custom code?"
    a: "A crawler with a JDBC connection and an include path such as `database/schema/table`."
    facts: [jdbc-target]
  - id: glue-123
    q: "An AWS Glue crawler on a JDBC source finds only some of the tables under its include path. What should be checked first?"
    a: "The database user in the Glue connection. The crawler creates tables only for objects that user can access."
    facts: [jdbc-access]
  - id: glue-124
    q: "New files arrive in Amazon S3 at random times and an AWS Glue crawler should run after each arrival. Which call starts it, and what must the caller handle?"
    a: "`StartCrawler`, for example from a Lambda function. It ignores the schedule.\nHandle `CrawlerRunningException` with a retry, because a running crawler rejects a second start."
    facts: [start-api]
  - id: glue-125
    q: "An AWS Glue crawler merged two different S3 datasets with similar columns into one table. How can you make it create two tables?"
    a: "Give each dataset root folder its own data store in the crawler. With one include path above both, similar schemas become partitions of one table."
    trap: true
    facts: [table-or-partition]
  - id: glue-126
    q: "An AWS Glue crawler sometimes registers hundreds of unwanted tables when a partition layout is wrong. Which setting stops them from reaching the Data Catalog?"
    a: "`TableThreshold`. If a crawl detects more tables than the limit, it fails and writes nothing."
    facts: [table-threshold]
  - id: glue-127
    q: "An AWS Glue crawler takes hours on a prefix with millions of tiny JSON files. What reduces the work?"
    a: "Exclude patterns for files it does not need, and fewer, larger files.\nThe crawler lists each file and reads the first megabyte of each new one."
    facts: [first-megabyte, exclude-speed]
  - id: glue-128
    q: "Will a higher scan rate speed up an AWS Glue crawler on Amazon S3?"
    a: "No. The scan rate is a share of read capacity units on a DynamoDB target. For S3, reduce the files to list."
    trap: true
    facts: [scan-rate, exclude-speed]
  - id: glue-129
    q: "An AWS Glue crawler finishes in one minute and runs every five minutes. Why can it cost more than expected?"
    a: "Each crawl is billed for at least 10 minutes. Crawl less often, or let the job update the catalog."
    trap: true
    facts: [crawl-billing]
---
An AWS Glue crawler needs a target, a role and a catalog database.

### How it works

1. Give the crawler an IAM role with Glue permissions and read access to the source.
2. Choose the target. For S3, set an include path. For a relational database, use a JDBC connection and a path such as `database/schema/table`.
3. Choose the catalog database for the tables. The data stays where it is; only table definitions are written.
4. Run it on demand, on a cron schedule, or with `StartCrawler` from your own code.
5. The crawler compares folder schemas. Similar folders become partitions of one table; different ones become separate tables.

| Problem | Control |
|---|---|
| Two datasets land in one table | One data store for each table root folder |
| Too many tables from a bad layout | `TableThreshold` makes the crawl fail with no catalog changes |
| Slow crawl on S3 | Exclude patterns, larger files, or a sample size |
| Crawl uses too much DynamoDB read capacity | Lower scan rate |
| Crawl started while another runs | Catch `CrawlerRunningException` and retry |

### Exam cues

- If the question says catalog the schema of a relational database with little effort, think a crawler with a JDBC connection, because it creates the table definitions for you.
- If the question says start a crawl when data arrives, think `StartCrawler` from an event, because it does not wait for the schedule.
- If the question says a crawler creates one table where two are expected, think separate include paths, because similar schemas under one path are grouped.
- If the question says crawl time grows with the number of files, think exclude patterns and larger files, because every file must be listed.

### Remember

- Role: `AWSGlueServiceRole` or equivalent, plus read access to the source.
- Output: tables in a Data Catalog database.
- Similarity threshold: above 70 percent.
- Billing: by the second, 10-minute minimum for each crawl.
- Scan rate: DynamoDB targets.

> **Trap:** A crawler writes table metadata to the Data Catalog, never files to S3. An ETL job writes data.
