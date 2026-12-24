---
title: Metadata and filtering
level: associate
order: 30
facts:
  - id: sidecar
    text: "For an S3 data source, a document's metadata goes in a file named after it plus `.metadata.json`, stored in the same folder and no larger than 10 KB."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/s3-data-source-connector.html
  - id: embed
    text: "Each metadata attribute can be included in the embedded text, so it affects similarity, or only stored for filtering."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/s3-data-source-connector.html
  - id: types
    text: "Metadata attributes can be strings, numbers, booleans or string lists."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-metadata.html#kb-metadata-data-types
  - id: csv
    text: "For a CSV file, a metadata file can name one content column and the columns kept as metadata; each row is processed separately, and the column values are stored as strings."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-metadata.html#kb-metadata-csv-example
  - id: operators
    text: "Query filters include comparisons such as equals, greaterThan and in, and can be combined with andAll and orAll; greaterThan and lessThan work on numbers."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html
  - id: unsupported
    text: "The startsWith and stringContains filters can't be used with S3 Vectors or with a managed knowledge base."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html
  - id: implicit
    text: "Implicit metadata filtering has a model build the filter from the user's query and a schema that describes the attributes."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html
  - id: prefilter
    text: "AWS advises using metadata filters to narrow the search space by source, freshness or scope before vector similarity runs."
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf03-bp03.html
  - id: not-auth
    text: "A tenant ID filter narrows results but does not authorize access; IAM permissions, such as a role scoped to one vector index per tenant, isolate tenants."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-metadata-filtering.html
  - id: resync
    text: "A changed metadata file is picked up by syncing the data source; in some cases Bedrock updates the metadata without creating new embeddings."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html#kb-data-source-sync-ingest-metadata-optimization
  - id: s3v-limit
    text: "With S3 Vectors as the store, each vector can carry up to 1 KB of custom metadata and 35 metadata keys, and ingestion throws an exception beyond that."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html
  - id: csv-columns
    text: "In a CSV metadata file, every column except the content column becomes metadata when no include or exclude list is given; an include list keeps only the columns it names."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-metadata.html#kb-metadata-csv-example
  - id: csv-limits
    text: "A CSV configuration takes one content column, and naming the same column in both the include and the exclude list fails validation."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-metadata.html#kb-metadata-csv-example
  - id: metadata-only
    text: "A sync updates metadata without new embeddings only when just metadata files changed, the content is not CSV and the data source has no transformation Lambda function; otherwise the document is ingested again in full."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html#kb-data-source-sync-ingest-metadata-optimization
cards:
  - id: bedrock-knowledge-bases-017
    q: "You add S3 object tags to documents, but filters on an Amazon Bedrock knowledge base find nothing. How do you supply metadata for an S3 data source?"
    a: "With a `.metadata.json` file next to each document, then a sync.\nThe file shares the document's full name."
    trap: true
    facts: [sidecar, resync]
  - id: bedrock-knowledge-bases-018
    q: "You want an Amazon Bedrock knowledge base to filter on a department attribute without it changing similarity scores. What do you set?"
    a: "Keep the attribute out of the embedding (`includeForEmbedding: false`).\nIt stays available for filtering."
    facts: [embed]
  - id: bedrock-knowledge-bases-019
    q: "An Amazon Bedrock knowledge base must return only documents dated after a given day. How should the date be stored?"
    a: "As a number, filtered with greaterThan.\nRange comparisons work on numeric attributes."
    facts: [types, operators]
  - id: bedrock-knowledge-bases-020
    q: "Users name a year or product in their question and an Amazon Bedrock knowledge base should filter on it without your code parsing the text. Which feature?"
    a: "Implicit metadata filtering.\nA model builds the filter from the question and your attribute schema."
    facts: [implicit]
  - id: bedrock-knowledge-bases-021
    q: "Is a tenant ID metadata filter on an Amazon Bedrock knowledge base backed by S3 Vectors enough to isolate tenants?"
    a: "No.\nThe filter only narrows results. IAM must control access, for example one vector index and role per tenant."
    trap: true
    facts: [not-auth]
  - id: bedrock-knowledge-bases-022
    q: "You have one CSV of product descriptions with price and city columns. How can an Amazon Bedrock knowledge base filter on those columns?"
    a: "Add a metadata file that names the content column and the metadata columns.\nEach row is processed with its own values, stored as strings."
    facts: [csv]
  - id: bedrock-knowledge-bases-023
    q: "A filter with startsWith fails on an Amazon Bedrock knowledge base that uses S3 Vectors. Why?"
    a: "S3 Vectors knowledge bases don't support startsWith or stringContains.\nStore a separate attribute and match it exactly."
    facts: [unsupported]
  - id: bedrock-knowledge-bases-024
    q: "Ingestion into an Amazon Bedrock knowledge base on S3 Vectors fails after you add many attributes to each document. What limit should you check?"
    a: "Custom metadata per vector: 1 KB and 35 keys."
    facts: [s3v-limit]
  - id: bedrock-knowledge-bases-084
    q: "New columns added to a CSV source keep turning up as metadata in an Amazon Bedrock knowledge base. What stops that?"
    a: "List the wanted columns in **`fieldsToInclude`**.\nWith no list, every column except the content column becomes metadata."
    facts: [csv-columns]
  - id: bedrock-knowledge-bases-085
    q: "You change only the metadata file of a CSV document in an Amazon Bedrock knowledge base. Does the next sync avoid embedding it again?"
    a: "No. CSV files are always **ingested again in full**.\nThe metadata-only update also needs unchanged content and no transformation Lambda function."
    trap: true
    facts: [metadata-only]
---
Metadata is data about a document, such as owner, date, version or language. A filter on it removes documents that must not compete for a place in the prompt.

### How it works

1. You write the attributes next to each S3 document, or in columns of a CSV file.
2. A sync stores them with the chunks.
3. A query sends a filter, or lets a model build one.
4. Only matching chunks are ranked by similarity.

### Exam cues

- If the question says only current, regional or department documents, think metadata filter, because it narrows the search before ranking.
- If the question says filter built from natural language, think implicit filtering, because a model builds the filter from the query.
- If the question says isolate tenants securely, think IAM and separate stores or indexes, because a filter is not authorization.
- If the question says date ranges, think numeric attribute, because greaterThan and lessThan work on numbers.

### Remember

- Metadata file: document name plus `.metadata.json`, same folder, 10 KB at most.
- S3 Vectors: 1 KB custom metadata, 35 keys, no startsWith or stringContains.
- CSV: one content column; without an include list, all other columns become metadata.
- Metadata-only sync: no CSV, no transformation Lambda function, no changed content.
- A useful scheme records source, owner, date, version and language.

> **Trap:** Never build a tenant or group filter from what the user typed. Set it in your backend from the verified identity, and still control access with IAM.
