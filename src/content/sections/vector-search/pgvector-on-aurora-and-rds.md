---
title: pgvector on Aurora and RDS
level: associate
order: 40
facts:
  - id: setup
    text: In PostgreSQL, CREATE EXTENSION vector enables pgvector, and a column of type vector(n) takes the dimension of the embedding model as n.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraPostgreSQL.VectorDB.html
  - id: operators
    text: "pgvector pairs each query operator with an index operator class: <=> with vector_cosine_ops, <#> (negative inner product) with vector_ip_ops and <-> with vector_l2_ops for Euclidean distance; with a wrong pair the planner cannot use the index."
    source: https://aws.amazon.com/blogs/database/running-pgvector-in-production-on-amazon-aurora-postgresql/
  - id: ivfflat-load
    text: An IVFFlat index needs data to find its centroids, so load the table before creating it, while an HNSW index can be built on an empty table; a higher ivfflat.probes (default 1) searches more IVFFlat lists for better recall and slower queries.
    source: https://aws.amazon.com/blogs/database/optimize-generative-ai-applications-with-pgvector-indexing-a-deep-dive-into-ivfflat-and-hnsw-techniques/
  - id: hnsw-choice
    text: AWS treats HNSW as the usual default, since it accepts inserts into a live index; IVFFlat is cheaper to build and fits large, mostly static data that is rebuilt on a schedule.
    source: https://aws.amazon.com/blogs/database/running-pgvector-in-production-on-amazon-aurora-postgresql/
  - id: query-settings
    text: A higher hnsw.ef_search (default 40) raises recall at the cost of latency, and SET LOCAL limits the value to one transaction.
    source: https://aws.amazon.com/blogs/database/running-pgvector-in-production-on-amazon-aurora-postgresql/
  - id: overfilter
    text: A WHERE clause on an approximate index can return fewer rows than LIMIT; pgvector 0.8.0 iterative index scans keep reading the index until the filter is satisfied or a limit is reached.
    source: https://aws.amazon.com/blogs/database/running-pgvector-in-production-on-amazon-aurora-postgresql/
  - id: partition
    text: Partitioning a table, for example by tenant or time, keeps each index small and allows rebuilding one partition at a time.
    source: https://aws.amazon.com/blogs/database/running-pgvector-in-production-on-amazon-aurora-postgresql/
  - id: build-memory
    text: Raising maintenance_work_mem speeds up building a pgvector index.
    source: https://aws.amazon.com/blogs/database/optimize-generative-ai-applications-with-pgvector-indexing-a-deep-dive-into-ivfflat-and-hnsw-techniques/
  - id: resident
    text: For good performance, an HNSW index and its full-precision vectors need to stay in memory.
    source: https://aws.amazon.com/blogs/database/running-pgvector-in-production-on-amazon-aurora-postgresql/
  - id: kb-access
    text: A Bedrock knowledge base on Aurora PostgreSQL needs pgvector 0.5.0 or higher, the RDS Data API and database credentials in Secrets Manager.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraPostgreSQL.VectorDB.html
  - id: kb-schema
    text: The knowledge base table has a UUID primary key, a vector column, a text column for chunks and a metadata column, with an HNSW index on the vectors and a text search (GIN) index on the chunks.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html
  - id: acid
    text: PostgreSQL with pgvector combines vector search with SQL queries and ACID transactions.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/choosing-an-aws-vector-database-for-rag-use-cases/vector-db-comparison.html
  - id: capacity
    text: Aurora bills for the capacity that you run, while S3 Vectors charges for storage and requests with no idle cost.
    source: https://docs.aws.amazon.com/decision-guides/latest/decision-guides/vector-database-guide.html
  - id: auto-pause
    text: Aurora serverless instances with a minimum capacity of 0 ACUs can pause when no user connections are open, and a paused instance has no charge for instance capacity.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2-auto-pause.html
  - id: pointer
    text: Moving large binary files from database columns to S3, and keeping only the metadata and the S3 URL in the row, lowers storage cost for the database, its read replicas and its backups.
    source: https://aws.amazon.com/blogs/database/migrate-amazon-rds-for-oracle-blob-column-data-to-amazon-s3/
cards:
  - id: vector-search-027
    q: "A query on Aurora PostgreSQL orders by <=>, but the pgvector index was built with vector_l2_ops and is ignored. What is the fix?"
    a: "Build the index with **`vector_cosine_ops`**.\n- The operator class must match the query operator."
    trap: true
    facts: [operators]
  - id: vector-search-028
    q: "A team creates an IVFFlat index on an empty Aurora PostgreSQL table, loads data afterwards and sees poor recall. What went wrong?"
    a: "IVFFlat learns its lists from existing rows.\n- **Load first, then create** the index, or use HNSW."
    trap: true
    facts: [ivfflat-load]
  - id: vector-search-029
    q: "Vectors in Amazon RDS for PostgreSQL are inserted all day. Which pgvector index type is the usual choice?"
    a: "**HNSW**.\n- It takes inserts into a live index; IVFFlat keeps centroids fixed from the build."
    facts: [hnsw-choice]
  - id: vector-search-030
    q: "One report query on Aurora PostgreSQL needs higher pgvector HNSW recall, and other queries must stay as they are. What do you do?"
    a: "Run **`SET LOCAL hnsw.ef_search`** with a higher value inside that transaction."
    facts: [query-settings]
  - id: vector-search-031
    q: "A selective WHERE filter on a pgvector HNSW index in Aurora returns 3 rows for LIMIT 10. Which pgvector feature addresses this?"
    a: "**Iterative index scans** (0.8.0).\n- The scan continues until enough rows pass the filter or a limit is hit."
    facts: [overfilter]
  - id: vector-search-032
    q: "Each query on a large pgvector table in Aurora is limited to one tenant, and index rebuilds take hours. Which table design helps?"
    a: "**Partition by tenant**.\n- Indexes are smaller and can be rebuilt one at a time."
    facts: [partition]
  - id: vector-search-033
    q: "A team connects its own Aurora PostgreSQL cluster to an Amazon Bedrock knowledge base. Which access features must be in place?"
    a: "The **RDS Data API** and a **Secrets Manager secret**, with pgvector installed."
    facts: [kb-access]
  - id: vector-search-034
    q: "Which two indexes does the Aurora PostgreSQL table of an Amazon Bedrock knowledge base need for its vectors and its chunks?"
    a: "An **HNSW index** on the embedding and a **GIN text search index** on the chunks."
    facts: [kb-schema]
  - id: vector-search-092
    q: "A document search on Amazon RDS for PostgreSQL needs embeddings, SQL filters on metadata and the original PDF files. Where should each part live?"
    a: "Embeddings and metadata in the **database row**, and the files in **Amazon S3** with their object URL or key in the row.\n- The application searches with SQL, then fetches the file from S3."
    facts: [pointer, acid]
  - id: vector-search-093
    q: "A pgvector store on a provisioned Amazon Aurora instance is searched a few times a week. How does its billing compare with Amazon S3 Vectors?"
    a: "Aurora bills the **capacity that runs**, busy or idle.\n- S3 Vectors charges for storage and requests only.\n- Aurora serverless can pause at 0 ACUs, which stops the instance charge."
    facts: [capacity, auto-pause]
---
pgvector turns PostgreSQL into a vector store. The vectors live in a column next to the rows they describe, so one SQL query can filter, join and rank by similarity.

### How it works

1. Enable the extension and add a `vector(n)` column.
2. Store each embedding with its row.
3. Create an index whose operator class matches your distance.
4. Order by the distance operator and add a `LIMIT`.

| Operator | Distance | Index operator class |
|---|---|---|
| `<=>` | Cosine | `vector_cosine_ops` |
| `<#>` | Negative inner product | `vector_ip_ops` |
| `<->` | Euclidean | `vector_l2_ops` |

It fits when rows, permissions and vectors change together: one transaction keeps them consistent, and a join replaces a second lookup. Keep the original files in S3 and store their location in the row, so the database holds only what SQL filters and ranks. The price is operational work: you plan the instance size, the memory and the index builds.

### Exam cues

- If the question says index not used, think operator class mismatch, because the planner needs the matching pair.
- If the question says filtered search returns too few rows, think iterative scans or partitioning, because the filter removes index candidates.
- If the question says slow index build, think more `maintenance_work_mem`.
- If the question says knowledge base on Aurora, think Data API and Secrets Manager, because Bedrock connects that way.

### Remember

- HNSW: default, works on an empty table. IVFFlat: load data first.
- Defaults: `ef_search` 40, `probes` 1; higher values raise recall and latency.
- Iterative scans: pgvector 0.8.0.
- Keep the HNSW index in memory.

> **Trap:** `<#>` returns the negative inner product, so ascending order gives the most similar rows first.
