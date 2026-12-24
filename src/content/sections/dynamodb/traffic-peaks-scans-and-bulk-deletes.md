---
title: "Traffic peaks, full scans and bulk deletes"
level: associate
order: 65
facts:
  - id: throughput-exception
    text: "DynamoDB returns ProvisionedThroughputExceededException when requests exceed the provisioned throughput of a table or a global secondary index. The AWS SDKs retry it automatically with exponential backoff."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Programming.Errors.html
  - id: new-table
    text: "A new on-demand table can sustain up to 4,000 writes and 12,000 reads per second."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/on-demand-capacity-mode.html
  - id: double-peak
    text: "On-demand mode instantly accommodates up to double the previous traffic peak of a table. Exceeding double that peak within 30 minutes can cause throttling."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/on-demand-capacity-mode.html
  - id: prewarm
    text: "You can raise the warm throughput of a table before a planned peak, such as a product launch, so it is ready for load it has not seen. Raising it is charged."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/warm-throughput.html
  - id: scheduled-scaling
    text: "Application Auto Scaling supports target tracking and scheduled scaling for DynamoDB tables and global secondary indexes."
    source: https://docs.aws.amazon.com/autoscaling/application/userguide/services-that-can-integrate-dynamodb.html
  - id: schedule-first
    text: "Scheduled actions raise or lower capacity at set times ahead of predictable load, and a scaling policy can keep adjusting capacity after the action runs."
    source: https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-scheduled-scaling.html
  - id: scan-pages
    text: "One Scan request returns at most 1 MB of data. To continue, send the LastEvaluatedKey of the response as ExclusiveStartKey in the next request, until no LastEvaluatedKey comes back."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Scan.html
  - id: scan-helpers
    text: "The AWS CLI repeats Scan requests until the last page, and the AWS SDKs provide abstractions that paginate Scan results."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Scan.html
  - id: delete-cost
    text: "DeleteItem consumes write throughput for the size of the deleted item, rounded up to the next 1 KB."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/read-write-operations.html
  - id: batch-delete
    text: "BatchWriteItem handles up to 25 items as individual puts or deletes and rounds the size of each item up, so batching does not lower the write capacity used."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/read-write-operations.html
  - id: drop-table
    text: "DeleteTable removes a whole table in one operation, and the deletion cannot be undone."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.Basics.html
cards:
  - id: dynamodb-155
    q: "An application that uses an AWS SDK receives `ProvisionedThroughputExceededException` from DynamoDB now and then. What does it mean, and what already helps?"
    a: "Requests passed the provisioned throughput of a table or index. The SDK retries with exponential backoff.\nIf the error persists, raise the capacity or slow the requests."
    facts: [throughput-exception]
  - id: dynamodb-156
    q: "An on-demand DynamoDB table peaked at 10,000 reads per second. Traffic jumps to 50,000 within minutes and is throttled. Why?"
    a: "On-demand instantly covers up to double the previous peak, here 20,000. A faster jump within 30 minutes can throttle."
    trap: true
    facts: [double-peak]
  - id: dynamodb-157
    q: "A sale will push a DynamoDB on-demand table far above any traffic it has seen. What prepares it without changing the capacity mode?"
    a: "Raise the warm throughput of the table before the event."
    facts: [prewarm, double-peak]
  - id: dynamodb-158
    q: "A provisioned DynamoDB table is throttled at the same hour every morning, although target tracking is on. What fits better?"
    a: "Scheduled scaling with Application Auto Scaling. It raises capacity before the peak, and target tracking can stay on for the rest of the day."
    facts: [scheduled-scaling, schedule-first]
  - id: dynamodb-159
    q: "Code that calls the DynamoDB Scan API reads only part of a large table and reports no error. What is missing?"
    a: "Pagination. Each call returns at most 1 MB, so repeat it with `ExclusiveStartKey` set to the last `LastEvaluatedKey`, or use an SDK paginator."
    trap: true
    facts: [scan-pages, scan-helpers]
  - id: dynamodb-160
    q: "All items of a large DynamoDB test table must go before each run, and the table can be recreated. What costs the least write capacity?"
    a: "Delete the table with `DeleteTable` and create it again. Deleting items one by one consumes write capacity for each item."
    facts: [drop-table, delete-cost]
  - id: dynamodb-161
    q: "Does BatchWriteItem reduce the write capacity that DynamoDB charges to delete many items?"
    a: "No. Each item is processed as its own delete and rounded up separately. Batching saves network round trips."
    trap: true
    facts: [batch-delete]
---
Some DynamoDB work does not look like steady traffic: a launch day, a daily rush, a full table read, or a cleanup of every item. Each one has a limit that surprises people and a feature made for it.

### How it works

1. On-demand tables remember their previous peak. They absorb double that peak at once and grow further over time.
2. For a one-time peak far above that, raise the warm throughput first.
3. For a peak at a known hour on a provisioned table, use scheduled scaling. Target tracking reacts only after load has changed.
4. A full read comes back in pages of up to 1 MB. The client must ask for the next page until no key is returned.
5. Deletes are writes. Emptying a table item by item costs write capacity for all of its data.

| Situation | Fits | Does not solve it |
|---|---|---|
| Unpredictable traffic within double the last peak | On-demand mode | Scheduled scaling |
| One planned peak never seen before | Higher warm throughput | Waiting for on-demand to adapt |
| Same busy hour every day, provisioned mode | Scheduled scaling | Target tracking alone |
| Short bursts of throttling | SDK retries with backoff | Immediate retries |
| Remove all items | Delete and recreate the table | BatchWriteItem |

### Exam cues

- If the question says a predictable daily peak on provisioned capacity, think scheduled scaling, because capacity rises before the load arrives.
- If the question says an on-demand table throttles during a sudden surge, think double the previous peak, because growth beyond it within 30 minutes can throttle.
- If the question says a planned event far above past traffic, think warm throughput, because it prepares the table in advance.
- If the question says a scan returns incomplete results, think `LastEvaluatedKey`, because each request stops at 1 MB.
- If the question says clear a whole table at low cost, think `DeleteTable`, because item deletes consume write capacity.

### Remember

- New on-demand table: 4,000 writes and 12,000 reads per second.
- On-demand: double the previous peak at once; space larger growth over 30 minutes.
- Scan page: 1 MB.
- `BatchWriteItem`: up to 25 items, each charged on its own.

> **Trap:** On-demand mode does not mean unlimited at any moment. A table that has only seen light traffic can throttle at the start of a very large event.
