---
title: "DynamoDB basics"
level: foundational
order: 5
facts:
  - id: nosql
    text: "Amazon DynamoDB is a serverless, fully managed, distributed NoSQL database with single-digit millisecond performance at any scale."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html#Introduction
  - id: dax
    text: "DAX is an in-memory cache for repeated eventually consistent DynamoDB reads with microsecond response times."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.html
  - id: hit
    text: "The DAX client routes requests to a cluster; hits avoid table reads, while misses read DynamoDB and cache results."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.concepts.html
  - id: strong
    text: "DAX forwards strong reads and TransactGetItems to DynamoDB without caching their results."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.consistency.html
  - id: items
    text: "A table contains items made of named attributes; non-key attributes may differ between items."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html
  - id: keys
    text: "A simple primary key is a partition key; a composite primary key adds a sort key and its combined values uniquely identify an item."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html
  - id: global-tables
    text: DynamoDB global tables replicate a table across AWS Regions with managed replication, and every replica can serve reads and writes.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html
  - id: document-types
    text: DynamoDB supports document types, including maps for storing JSON documents.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.NamingRulesDataTypes.html#HowItWorks.DataTypes
  - id: batch-write
    text: BatchWriteItem puts or deletes multiple DynamoDB items across one or more tables.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_BatchWriteItem.html
  - id: storage-growth
    text: "DynamoDB manages table partitions automatically, adding partitions when storage or provisioned throughput needs grow."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html
  - id: regional-table
    text: "A DynamoDB table without global tables is Regional."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-global-table-design.html
  - id: on-demand-capacity
    text: "DynamoDB on-demand mode automatically adjusts table read and write capacity to traffic, without customer server administration."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html#Introduction
  - id: ssd-storage
    text: "DynamoDB stores table data in partitions backed by solid-state drives (SSDs)."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html
cards:
  - id: dynamodb-049
    q: "For a high-frequency application built on Amazon DynamoDB, which service properties support serverless NoSQL use with low latency as demand grows?"
    a: "Amazon DynamoDB is a serverless, fully managed, distributed NoSQL database with single-digit millisecond performance at any scale."
    facts: [nosql]
  - id: dynamodb-008
    q: "Which feature gives Amazon DynamoDB an in-memory cache for microsecond read response times?"
    a: "Amazon DynamoDB Accelerator (DAX), an in-memory cache for DynamoDB reads."
    facts: [dax]
  - id: dynamodb-015
    q: "Do all items in an Amazon DynamoDB table have to share the exact same set of attributes?"
    a: "No. Non-key attributes may differ between items in a DynamoDB table."
    trap: true
    facts: [items]
  - id: dynamodb-071
    q: "Users in several AWS Regions must read and write the same Amazon DynamoDB data with low latency in their own Region. Which DynamoDB feature fits?"
    a: "DynamoDB global tables. AWS replicates the table across Regions, and every replica serves reads and writes."
    facts: [global-tables]
  - id: dynamodb-073
    q: Can Amazon DynamoDB store JSON documents?
    a: Yes. DynamoDB supports document types such as maps for JSON documents.
    facts: [document-types]
  - id: dynamodb-074
    q: "How does Amazon DynamoDB handle table storage as the data grows?"
    a: "DynamoDB automatically expands the table storage. Items can have different non-key attributes."
    facts: [storage-growth, items]
  - id: dynamodb-075
    q: "Does an Amazon DynamoDB table replicate across Regions without global tables?"
    a: "No. A table without global tables is Regional; global tables replicate across Regions."
    facts: [regional-table, global-tables]
  - id: dynamodb-092
    q: "Which Amazon DynamoDB capacity mode handles changing request traffic without planning read and write capacity?"
    a: "On-demand mode. DynamoDB adjusts capacity automatically, with no servers for the customer to manage."
    facts: [on-demand-capacity]
revised:
  - date: 2026-12-17
    note: "Storage notes now explain SSD-backed partitions and automatic partition growth."
    cards: []
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [dynamodb-008, dynamodb-015]
---
Amazon DynamoDB is a serverless NoSQL database for fast key-value and document access.

### How it works

1. Create a table with a key.
2. Read and write items through the API.
3. DynamoDB stores data in SSD-backed partitions and adds partitions as storage or provisioned throughput needs grow, without application partition management.

### Exam cues

- If the question says serverless NoSQL with capacity that follows unpredictable traffic, think DynamoDB on-demand mode, because it adjusts read and write capacity automatically.
- If the question says a DynamoDB table grows as items are added, think automatic storage expansion, because DynamoDB increases storage as needed.
- If the question says replicate DynamoDB data between Regions, think global tables, because a table without them is Regional.
- If the question says serverless NoSQL or key-value at any scale, think DynamoDB.
- If the question says store JSON documents, think DynamoDB document types, because maps hold JSON data.
- If the question says put or delete multiple DynamoDB items in one request, think BatchWriteItem, because it handles both operations in batches.

### Remember

- Serverless NoSQL, single-digit millisecond.
- SSD-backed partitions; partition management is automatic.
- Global tables: multi-Region replicas, each readable and writable.

> **Trap:** DynamoDB is a NoSQL database. Choose it for key-value and document access patterns.
