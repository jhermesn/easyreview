---
title: "DynamoDB request and export details"
level: associate
order: 110
facts:
  - id: partiql
    text: "DynamoDB supports a subset of PartiQL for SQL-compatible statements that select, insert, update and delete items."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ql-reference.html#ql-reference.what-is
  - id: emr-export
    text: "Amazon EMR Hive can export DynamoDB table data to Amazon S3."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/EMR_Hive_Commands.html#EMR_Hive_Commands_exporting
  - id: glue-export
    text: "AWS Glue can copy DynamoDB table data to Amazon S3."
    source: https://aws.amazon.com/blogs/big-data/how-to-export-an-amazon-dynamodb-table-to-amazon-s3-using-aws-step-functions-and-aws-glue/
  - id: capacity-return
    text: "ReturnConsumedCapacity accepts INDEXES, TOTAL or NONE; INDEXES includes the total and subtotals for tables and indexes accessed."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_UpdateItem.html
  - id: batch-write-limits
    text: "BatchWriteItem can return unprocessed writes and does not support updates or conditions on individual writes."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_BatchWriteItem.html
  - id: upsert
    text: "UpdateItem creates an item if its key does not exist, or changes the existing item."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_UpdateItem.html
  - id: conditional
    text: "A conditional write succeeds only if the current item satisfies its condition, protecting against concurrent conflicting updates."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithItems.html
  - id: kcl-adapter
    text: "The DynamoDB Streams Kinesis Adapter lets Kinesis Client Library applications process DynamoDB Streams records."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.KCLAdapter.html
  - id: storage-growth
    text: "DynamoDB manages table partitions automatically, adding partitions when storage or provisioned throughput needs grow."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html
  - id: query-scan-size
    text: "Each Query adds the sizes of its items and rounds that request total up to 4 KB; separate queries round separately. A Scan counts all items evaluated before filtering."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/read-write-operations.html#read-operation-consumption
  - id: partition-key-uniform
    text: "DynamoDB hashes partition key values to determine item placement; many distinct key values support uniform distribution across partitions."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html#HowItWorks.Partitions.SimpleKey
  - id: dax-client-integration
    text: "Applications use a language-specific DAX client and make small code changes to send DynamoDB requests through DAX."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.client.html
  - id: dax-endpoint-discovery
    text: "A DAX cluster endpoint lets the client discover cluster nodes as replicas change, without an application-maintained list of node addresses."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.concepts.cluster.html#DAX.concepts.cluster-endpoint
  - id: dax-cache-propagation
    text: "An eventual-read cache miss fetches the item from DynamoDB and fills the primary cache; DAX synchronizes read replicas with that primary."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.concepts.html#DAX.concepts.request-processing-read
  - id: failed-condition-cost
    text: "A conditional write whose condition is false still consumes write capacity, based on the existing item size with a minimum of 1 unit, and the error does not report how much was consumed."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithItems.html#WorkingWithItems.ConditionalWrites.ReturnConsumedCapacity
  - id: put-if-absent
    text: "A PutItem with the condition attribute_not_exists on the partition key fails when the item already exists, so it can't replace an item."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_PutItem.html
cards:
  - id: dynamodb-062
    q: "An application team wants SQL-compatible statements for reading and modifying Amazon DynamoDB items. Which interface can it use?"
    a: "PartiQL. DynamoDB supports a subset for reads, inserts, updates and deletes."
    facts: [partiql]
  - id: dynamodb-109
    q: "Which AWS services can copy DynamoDB table data to S3 using a data processing job?"
    a: "Amazon EMR with Hive or AWS Glue."
    facts: [emr-export, glue-export]
  - id: dynamodb-101
    q: "Which DynamoDB ReturnConsumedCapacity value includes the total and applicable table and index subtotals?"
    a: "INDEXES. TOTAL returns only the aggregate; NONE omits capacity details."
    facts: [capacity-return]
  - id: dynamodb-105
    q: "Can DynamoDB BatchWriteItem apply conditions or update individual items?"
    a: "No. It supports puts and deletes, and can return unprocessed writes."
    facts: [batch-write-limits]
  - id: dynamodb-106
    q: "What happens when DynamoDB UpdateItem targets a key that does not exist?"
    a: "It creates an item, unless a condition prevents the write."
    facts: [upsert, conditional]
  - id: dynamodb-103
    q: "How can a Kinesis Client Library application process DynamoDB Streams records?"
    a: "Use the DynamoDB Streams Kinesis Adapter."
    facts: [kcl-adapter]
  - id: dynamodb-121
    q: "Does an application need to allocate new Amazon DynamoDB partitions as table storage or provisioned throughput grows?"
    a: "No. DynamoDB manages partitions and adds them as storage or provisioned throughput requires."
    facts: [storage-growth]
  - id: dynamodb-118
    q: "Why can combining needed items in one Amazon DynamoDB Query use fewer read units than several small Query requests?"
    a: "Each Query rounds its own total item size up to a 4 KB boundary. Separate requests repeat that rounding."
    facts: [query-scan-size]
  - id: dynamodb-119
    q: "How does Amazon DynamoDB use a partition key to place and find an item?"
    a: "It hashes the partition key value to locate the storage partition. Many distinct key values help spread data across partitions."
    facts: [partition-key-uniform]
  - id: dynamodb-110
    q: "What client change does an application need to read Amazon DynamoDB data through DAX?"
    a: "Use the DAX client for the application language and adapt the code to send requests through it."
    facts: [dax-client-integration]
  - id: dynamodb-144
    q: "Many Amazon DynamoDB conditional writes fail their condition check. Do the failed writes consume write capacity?"
    a: "Yes. A failed condition still consumes write units, based on the existing item size with a minimum of 1.\nThe error does not report the units consumed."
    trap: true
    facts: [failed-condition-cost]
  - id: dynamodb-172
    q: "Two DynamoDB clients try to register the same user name with `PutItem`. How does only the first one succeed?"
    a: "Add the condition `attribute_not_exists` on the partition key.\nWithout it, the second PutItem replaces the item."
    trap: true
    facts: [put-if-absent, conditional]
revised:
  - date: 2026-12-18
    note: "The request notes now include PartiQL support for SQL-compatible item operations."
    cards: []
---
DynamoDB offers different ways to write items, report consumed capacity, and move table data to Amazon S3. Choose the operation that matches whether the task needs a conditional write, a batch, or a stream consumer.

### How it works

1. Use PartiQL when the application needs SQL-compatible statements to select, insert, update or delete DynamoDB items. DynamoDB implements a subset of the language.
2. `UpdateItem` creates an item when its key is missing or changes the existing item. A condition can make the write depend on the item's current state.
3. `BatchWriteItem` can return writes it did not process. It cannot update items or apply conditions to individual writes.
4. For a data processing job that copies table data to S3, use Amazon EMR Hive or AWS Glue.
5. Set `ReturnConsumedCapacity` to `INDEXES`, `TOTAL`, or `NONE`. `INDEXES` reports the total and the subtotals for tables and indexes accessed.
6. To let a Kinesis Client Library application process DynamoDB Streams records, use the DynamoDB Streams Kinesis Adapter.

### Exam cues

- If the question says SQL-compatible statements against DynamoDB, think PartiQL, because it supports selecting and modifying items through a subset of SQL-compatible syntax.
- If a Kinesis Client Library application must process DynamoDB Streams records, think DynamoDB Streams Kinesis Adapter, because it connects those records to KCL applications.
- If a DynamoDB data processing job must copy table data to S3, think Amazon EMR Hive or AWS Glue, because both can export the data.
- If the request needs consumed-capacity totals and table or index subtotals, think `ReturnConsumedCapacity=INDEXES`, because `TOTAL` gives only the aggregate.
- If a DynamoDB batch must update items or apply per-item conditions, do not choose `BatchWriteItem`, because it supports neither.
- If a DynamoDB write must create a missing item or change an existing one, think `UpdateItem`; add a condition when success must depend on the current item.

### Remember

- PartiQL supports a subset of SQL-compatible statements for selecting and modifying items.
- `ReturnConsumedCapacity`: `INDEXES`, `TOTAL`, or `NONE`.
- `BatchWriteItem` can return unprocessed writes; handle them separately.
- A conditional write succeeds only when the current item satisfies its condition.
- A failed conditional write still consumes write capacity: the existing item size, minimum 1 unit.
- Create only when absent: `attribute_not_exists` on the partition key.

> **Trap:** `BatchWriteItem` is not a substitute for conditional updates. It supports neither updates nor conditions on individual writes.
