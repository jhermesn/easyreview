---
{
  "title": "Relational indexes and tree structures",
  "level": "associate",
  "order": 10,
  "facts": [
    {
      "id": "btree",
      "text": "A B-tree keeps data sorted in a balanced tree for equality and range searches; a multicolumn B-tree is most efficient when the query constrains its leftmost columns.",
      "source": "https://aws.amazon.com/blogs/database/index-types-supported-in-amazon-aurora-postgresql-and-amazon-rds-for-postgresql-b-tree/"
    },
    {
      "id": "covering",
      "text": "When a query filters and fetches only indexed columns, PostgreSQL can answer it with an index-only scan instead of also reading the table.",
      "source": "https://aws.amazon.com/blogs/database/index-types-supported-in-amazon-aurora-postgresql-and-amazon-rds-for-postgresql-b-tree/"
    },
    {
      "id": "index-cost",
      "text": "Indexes add write overhead on tables that are updated, so remove unused and unneeded ones.",
      "source": "https://aws.amazon.com/blogs/database/build-hypothetical-indexes-in-amazon-rds-for-postgresql-with-hypopg/"
    },
    {
      "id": "partial-expression",
      "text": "PostgreSQL partial indexes cover a subset of rows, which helps skip common values, and expression indexes are built on the result of an immutable function of columns.",
      "source": "https://aws.amazon.com/blogs/database/index-types-supported-in-amazon-aurora-postgresql-and-amazon-rds-for-postgresql-b-tree/"
    },
    {
      "id": "leading-wildcard",
      "text": "A LIKE pattern with a leading wildcard cannot use a B-tree index condition, while a prefix pattern can.",
      "source": "https://aws.amazon.com/blogs/database/improve-query-performance-with-explain-plans-in-amazon-aurora-dsql/"
    },
    {
      "id": "trigram",
      "text": "The PostgreSQL pg_trgm extension adds GIN operator classes that support LIKE, ILIKE and regular expression searches.",
      "source": "https://aws.amazon.com/blogs/database/index-types-supported-in-amazon-aurora-postgresql-and-amazon-rds-for-postgresql-using-extensions-bloom-pg_trgm-and-pg_bigm/"
    },
    {
      "id": "index-types",
      "text": "On Aurora and RDS for PostgreSQL, GIN serves JSON, arrays and full text search, hash serves only equality, and BRIN is a small index for large ordered data such as time series.",
      "source": "https://aws.amazon.com/blogs/database/index-types-supported-in-amazon-aurora-postgresql-and-amazon-rds-for-postgresql-gin-gist-hash-brin/"
    },
    {
      "id": "lsm",
      "text": "A log-structured merge tree (LSM tree) buffers writes in memory, flushes them to sorted immutable files and merges those by compaction, favoring write efficiency; a lookup may search several levels.",
      "source": "https://aws.amazon.com/blogs/database/increase-write-throughput-on-amazon-rds-for-mariadb-using-the-myrocks-storage-engine/"
    },
    {
      "id": "partitions",
      "text": "PostgreSQL date-range partitioning lets you archive a partition and drop it, instead of deleting rows in bulk.",
      "source": "https://aws.amazon.com/blogs/database/archive-and-purge-data-for-amazon-rds-for-postgresql-and-amazon-aurora-with-postgresql-compatibility-using-pg_partman-and-amazon-s3/"
    },
    {
      "id": "columnar",
      "text": "Amazon Redshift uses columnar storage, which greatly reduces disk I/O for analytic queries.",
      "source": "https://docs.aws.amazon.com/redshift/latest/dg/c_columnar_storage_disk_mem_mgmnt.html"
    },
    {
      "id": "query-plan",
      "text": "Reading the current PostgreSQL query plan helps identify what is slow before changing anything.",
      "source": "https://docs.aws.amazon.com/prescriptive-guidance/latest/postgresql-query-tuning/introduction.html"
    },
    {
      "id": "load-diagnosis",
      "text": "CloudWatch Database Insights for RDS visualizes database load and filters it by waits, SQL statements, hosts or users.",
      "source": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html"
    }
  ],
  "cards": [
    {
      "id": "database-design-001",
      "q": "Which index type on Aurora PostgreSQL fits searches inside JSON documents and arrays?",
      "a": "GIN. It is the inverted index for values held inside one column.",
      "facts": [
        "index-types"
      ]
    },
    {
      "id": "database-design-002",
      "q": "An Amazon RDS for PostgreSQL query filters on `lower(email)`, but `email` has a plain index. What index fits?",
      "a": "An expression index on `lower(email)`.\nThe index must be built on the same function result that the query filters.",
      "trap": true,
      "facts": [
        "partial-expression"
      ]
    },
    {
      "id": "database-design-005",
      "q": "An Amazon RDS database has high load and the responsible SQL is unknown. What should the team do before adding indexes?",
      "a": "Find the statements and waits in CloudWatch Database Insights, then read their query plans.\nThat shows which access path needs work.",
      "facts": [
        "load-diagnosis",
        "query-plan"
      ]
    },
    {
      "id": "database-design-025",
      "q": "An Aurora PostgreSQL B-tree index is on `(customer_id, created_at)`. Is it equally good for a query that filters only on `created_at`?",
      "a": "No. A multicolumn B-tree works best with a condition on its leftmost column.\nThis query skips `customer_id`.",
      "trap": true,
      "facts": [
        "btree"
      ]
    },
    {
      "id": "database-design-026",
      "q": "Writes slowed on an Amazon RDS for PostgreSQL table that has many indexes, some never used. What is a sound fix?",
      "a": "Drop the unused indexes.\nEach index adds write overhead.",
      "facts": [
        "index-cost"
      ]
    },
    {
      "id": "database-design-027",
      "q": "Will a B-tree index on Aurora PostgreSQL serve `LIKE '%abc%'` on a text column?",
      "a": "No. A leading wildcard cannot use a B-tree index condition.\nEvaluate a GIN index with `pg_trgm`.",
      "trap": true,
      "facts": [
        "leading-wildcard",
        "trigram"
      ]
    },
    {
      "id": "database-design-028",
      "q": "A very large Amazon RDS for PostgreSQL table is stored in time order and queried by time range. Which small index fits?",
      "a": "BRIN. It summarizes ranges of pages and takes far less space than a B-tree.",
      "facts": [
        "index-types"
      ]
    },
    {
      "id": "database-design-029",
      "q": "On Amazon RDS for MariaDB, a write-heavy workload is limited by its InnoDB B-tree tables. Which storage structure favors writes?",
      "a": "An LSM tree, through the MyRocks engine.\nIt buffers writes and merges sorted files later, and reads may search several levels.",
      "facts": [
        "lsm"
      ]
    },
    {
      "id": "database-design-030",
      "q": "An Aurora PostgreSQL table must shed a month of old rows regularly without bulk deletes. What design fits?",
      "a": "Partition by date range and drop old partitions, after archiving them if needed.",
      "facts": [
        "partitions"
      ]
    },
    {
      "id": "database-design-031",
      "q": "Analytical queries over a few columns of many rows are slow on a transactional database. Is adding more indexes the AWS fit?",
      "a": "No. Move the analytics to a columnar store such as Amazon Redshift.\nColumnar storage greatly reduces disk I/O for such queries.",
      "trap": true,
      "facts": [
        "columnar",
        "index-cost"
      ]
    }
  ]
}
---
An index is a second structure that finds rows without reading the whole table. It speeds reads and costs space and write work.

### How it works

1. Find the expensive statements with CloudWatch Database Insights, then read their query plans.
2. Match the index to the predicate. A B-tree keeps keys sorted, so it serves equality and ranges.
3. Order multicolumn keys around the filters. Lead with the equality column and put the range column after it.
4. Let the index hold everything the query reads when an index-only scan is worth the extra size.
5. Narrow the index with a condition (partial) or build it on a function result (expression).
6. Choose another structure when a B-tree does not fit the data.

| Data or predicate | Choice |
|---|---|
| Equality and ranges | B-tree |
| Values inside JSON, arrays or text | GIN |
| `LIKE` with a leading wildcard | GIN with `pg_trgm` |
| Equality only | Hash |
| Large table in time order | BRIN |
| Write-heavy storage engine | LSM tree (MyRocks) |

### Exam cues

- If the question says filter on a function of a column, think expression index, because a plain column index does not hold the result.
- If the question says one common value and a few rare ones that are searched, think partial index, because it skips the common value.
- If the question says delete old data by date, think partitions, because dropping one replaces a bulk delete.
- If the question says analytics over many rows, think columnar storage, because it reads less from disk.

### Remember

- A multicolumn B-tree is most efficient with a condition on its leftmost column.
- Hash indexes serve only equality.
- Unused indexes still cost write work.

> **Trap:** A B-tree can use a prefix pattern such as `abc%`, but not `%abc%`.

> **Trap:** More indexes do not turn a transactional database into an analytics store.
