---
title: "DynamoDB request and export details"
level: associate
order: 110
facts:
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
cards:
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
---
DynamoDB offers different ways to write items, report consumed capacity, and move table data to Amazon S3. Choose the operation that matches whether the task needs a conditional write, a batch, or a stream consumer.

### How it works

1. `UpdateItem` creates an item when its key is missing or changes the existing item. A condition can make the write depend on the item's current state.
2. `BatchWriteItem` can return writes it did not process. It cannot update items or apply conditions to individual writes.
3. For a data processing job that copies table data to S3, use Amazon EMR Hive or AWS Glue.
4. Set `ReturnConsumedCapacity` to `INDEXES`, `TOTAL`, or `NONE`. `INDEXES` reports the total and the subtotals for tables and indexes accessed.
5. To let a Kinesis Client Library application process DynamoDB Streams records, use the DynamoDB Streams Kinesis Adapter.

### Exam cues

- If a Kinesis Client Library application must process DynamoDB Streams records, think DynamoDB Streams Kinesis Adapter, because it connects those records to KCL applications.
- If a DynamoDB data processing job must copy table data to S3, think Amazon EMR Hive or AWS Glue, because both can export the data.
- If the request needs consumed-capacity totals and table or index subtotals, think `ReturnConsumedCapacity=INDEXES`, because `TOTAL` gives only the aggregate.
- If a DynamoDB batch must update items or apply per-item conditions, do not choose `BatchWriteItem`, because it supports neither.
- If a DynamoDB write must create a missing item or change an existing one, think `UpdateItem`; add a condition when success must depend on the current item.

### Remember

- `ReturnConsumedCapacity`: `INDEXES`, `TOTAL`, or `NONE`.
- `BatchWriteItem` can return unprocessed writes; handle them separately.
- A conditional write succeeds only when the current item satisfies its condition.

> **Trap:** `BatchWriteItem` is not a substitute for conditional updates. It supports neither updates nor conditions on individual writes.
