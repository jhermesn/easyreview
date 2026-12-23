---
{
  "title": "Indexes and read consistency",
  "level": "associate",
  "order": 10,
  "facts": [
    {
      "id": "query",
      "text": "Query requires partition-key equality and optionally a sort-key comparison, BETWEEN range, or begins_with prefix.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.KeyConditionExpressions.html"
    },
    {
      "id": "pages",
      "text": "Query reads at most 1 MB before filtering; a non-null LastEvaluatedKey means the client must paginate.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.KeyConditionExpressions.html"
    },
    {
      "id": "sort",
      "text": "Query sorts ascending by sort key by default; ScanIndexForward=false reverses order.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.KeyConditionExpressions.html"
    },
    {
      "id": "scan",
      "text": "Scan reads all items in a table or index; its post-read filter does not reduce read capacity consumption.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Scan.html"
    },
    {
      "id": "lsi",
      "text": "An LSI keeps the table partition key, changes the sort key, is created with the table, and supports eventual or strong reads.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/SecondaryIndexes.html"
    },
    {
      "id": "gsi",
      "text": "A GSI can use different keys, can be added or removed later, and only supports eventual reads.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/SecondaryIndexes.html"
    },
    {
      "id": "projection",
      "text": "KEYS_ONLY projects table/index keys, INCLUDE adds chosen attributes, and ALL projects all attributes.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LSI.html"
    },
    {
      "id": "fetch",
      "text": "An LSI query can fetch unprojected attributes from the table at extra latency and read capacity cost.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LSI.html"
    },
    {
      "id": "collection",
      "text": "An LSI item collection is limited to 10 GB for one partition key including base table and local index entries.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LSI.html"
    },
    {
      "id": "default",
      "text": "GetItem reads are eventually consistent by default; strong reads return the latest successfully updated value.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithItems.html"
    },
    {
      "id": "conditional",
      "text": "A conditional write succeeds only if the current item satisfies its condition, protecting against concurrent conflicting updates.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithItems.html"
    },
    {
      "id": "lsi-limit",
      "text": "A DynamoDB table can have at most five local secondary indexes, and this quota cannot be increased.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ServiceQuotas.html"
    },
    {
      "id": "sparse-index",
      "text": "DynamoDB writes an index entry only when the item has the index key attributes, so a sparse index holds just the items that carry them.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-indexes-general-sparse-indexes.html"
    },
    {
      "id": "consistent-read-param",
      "text": "GetItem, Query and Scan default to eventual consistency; ConsistentRead=true requests strong reads on tables and local secondary indexes, but not global secondary indexes.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html"
    },
    {
      "id": "gsi-projected-only",
      "text": "A global secondary index query returns only attributes projected into the index; it cannot fetch other attributes from the base table.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GSI.html"
    },
    {
      "id": "gsi-key-schema",
      "text": "Every global secondary index has a partition key and an optional sort key, and its key schema can differ from the table's.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GSI.html"
    },
    {
      "id": "projection-cost",
      "text": "A global secondary index that projects fewer attributes costs less to store and less to write.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GSI.html#GSI.StorageConsiderations"
    },
    {
      "id": "lsi-lifecycle",
      "text": "Local secondary indexes are created with the table and are deleted when the table is deleted.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LSI.html"
    },
    {
      "id": "read-projection",
      "text": "A projection expression selects which attributes a DynamoDB read returns, including for Scan.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ProjectionExpressions.html"
    },
    {
      "id": "scan-projection-cost",
      "text": "A Scan projection does not reduce the capacity charged for the items read.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Scan.html#Scan.CapacityUnits"
    },
    {
      "id": "parallel-scan",
      "text": "Parallel Scan assigns table segments to concurrent workers and can consume substantial read capacity.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-query-scan.html#bp-query-scan-parallel"
    },
    {
      "id": "scan-page-size",
      "text": "Reducing a Scan page size can reduce capacity used by each request and give other requests time between pages.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-query-scan.html#bp-query-scan-spikes"
    },
    {
      "id": "expression-alias",
      "text": "Expression attribute names are placeholders for attribute names in DynamoDB expressions.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ExpressionAttributeNames.html"
    },
    {
      "id": "update-expression",
      "text": "An update expression specifies item changes; a condition expression determines whether an update may proceed.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_UpdateItem.html"
    },
    {
      "id": "optimistic-version",
      "text": "Optimistic locking rejects a write when the stored version differs from the version the client read.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamoDBMapper.OptimisticLocking.html"
    },
    {
      "id": "mrec-version-conflict",
      "text": "MREC global tables reconcile concurrent writes using last-writer-wins, so version locking does not reliably resolve cross-Region conflicts.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamoDBMapper.OptimisticLocking.html"
    },
    {
      "id": "atomic-counter",
      "text": "UpdateItem can increment or decrement a numeric attribute atomically without a condition, but retrying an uncertain write can count it twice.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithItems.html#WorkingWithItems.AtomicCounters"
    },
    {
      "id": "transaction-write",
      "text": "TransactWriteItems groups put, update, delete and condition check actions across items and tables into one all-or-nothing operation.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html"
    },
    {
      "id": "batch-read",
      "text": "BatchGetItem reads keyed items from one or more tables and can process reads in parallel.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_BatchGetItem.html"
    },
    {
      "id": "batch-efficiency",
      "text": "DynamoDB batch operations combine individual requests, reducing network round trips while DynamoDB processes them in parallel.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithItems.html#WorkingWithItems.BatchOperations"
    },
    {
      "id": "batch-write-limits",
      "text": "BatchWriteItem can return unprocessed writes and does not support updates or conditions on individual writes.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_BatchWriteItem.html"
    },
    {
      "id": "upsert",
      "text": "UpdateItem creates an item if its key does not exist, or changes the existing item.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_UpdateItem.html"
    },
    {
      "id": "index-capacity",
      "text": "Local secondary indexes use base table read and write capacity; global secondary index reads use index capacity.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/SecondaryIndexes.html"
    },
    {
      "id": "delete-table",
      "text": "DeleteTable removes a table and all of its items.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_DeleteTable.html"
    },
    {
      "id": "query-filter-capacity",
      "text": "A DynamoDB Query applies its filter after reading items, so adding a filter does not lower the read capacity consumed.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.FilterExpression.html"
    },
    {
      "id": "mrsc-write-conflict",
      "text": "For a DynamoDB global table using multi-Region strong consistency (MRSC), a write that overlaps an item update in another Region fails with ReplicatedWriteConflictException and can be retried after the competing update finishes.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_HowItWorks.html#V2globaltables_HowItWorks.consistency-modes.mrsc"
    },
    {
      "id": "gsi-quota",
      "text": "A DynamoDB table can have up to 20 global secondary indexes by default, a quota AWS Support can raise.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ServiceQuotas.html"
    },
    {
      "id": "gsi-preferred",
      "text": "AWS describes global secondary indexes as often the more useful type, although the application requirements decide, and a global secondary index has no size limit.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-indexes-general.html"
    }
  ],
  "cards": [
    {
      "id": "dynamodb-014",
      "q": "A DynamoDB LSI query repeatedly fetches extra attributes from the table. How can the team reduce those reads?",
      "a": "Project required attributes with INCLUDE or ALL. This trades index storage for fewer base table fetches.",
      "facts": [
        "projection",
        "fetch"
      ]
    },
    {
      "id": "dynamodb-054",
      "q": "A DynamoDB table has a local secondary index, and one partition key will grow beyond 10 GB across the base table and index entries. What design constraint applies?",
      "a": "An LSI item collection is limited to **10 GB** per partition key, including the base table and local index entries.",
      "facts": [
        "collection"
      ]
    },
    {
      "id": "dynamodb-001",
      "q": "How do DynamoDB LSI and GSI keys, creation, and consistency differ?",
      "a": "An LSI keeps the table partition key, changes the sort key, must exist at table creation, and supports strong reads. A GSI can change both keys, be added later, and only supports eventual reads.",
      "facts": [
        "lsi",
        "gsi"
      ],
      "trap": true
    },
    {
      "id": "dynamodb-009",
      "q": "A new DynamoDB table needs an alternate sort key with strongly consistent reads. Which index fits?",
      "a": "An LSI, defined at table creation, with the same partition key.",
      "facts": [
        "lsi"
      ]
    },
    {
      "id": "dynamodb-011",
      "q": "An existing DynamoDB table needs strong reads through a new alternate sort key. Can the team add an LSI?",
      "a": "No. Create a replacement table with the LSI and migrate the data. An LSI cannot be added later.",
      "facts": [
        "lsi"
      ],
      "trap": true
    },
    {
      "id": "dynamodb-012",
      "q": "A DynamoDB application knows an asset partition key and needs revisions within a date range. Which request fits?",
      "a": "Query with partition-key equality and BETWEEN on the date sort key. Use begins_with for a sort-key prefix.",
      "facts": [
        "query"
      ]
    },
    {
      "id": "dynamodb-013",
      "q": "A filtered DynamoDB Scan returns few items but consumes high read capacity. Why?",
      "a": "The filter runs after reading. Use a suitable table or index key for Query when the access pattern permits it.",
      "facts": [
        "scan",
        "query"
      ]
    },
    {
      "id": "dynamodb-016",
      "q": "A DynamoDB application needs to query the same items using a different partition key. Which index fits?",
      "a": "Use a global secondary index. It can use different keys, but its reads are eventually consistent.",
      "facts": [
        "gsi"
      ]
    },
    {
      "id": "dynamodb-053",
      "q": "Only orders with an open status should be queryable cheaply in a large DynamoDB table. How can an index hold just those items?",
      "a": "A **sparse index**: set the index key attribute (such as OpenFlag) only on open orders. DynamoDB writes index entries only for items that have the index key attributes.",
      "facts": [
        "sparse-index"
      ]
    },
    {
      "id": "dynamodb-065",
      "q": "An Amazon DynamoDB query on a global secondary index needs an attribute that is not projected into the index. Can the query fetch it from the base table?",
      "a": "No. A GSI query returns only projected attributes.\nProject the attribute into the index, or read the item from the table.",
      "trap": true,
      "facts": [
        "gsi-projected-only"
      ]
    },
    {
      "id": "dynamodb-066",
      "q": "A team wants to remove an Amazon DynamoDB local secondary index but keep the table. Is that possible?",
      "a": "No. An LSI is created with the table and is deleted only with the table.\nA global secondary index can be added or removed later.",
      "trap": true,
      "facts": [
        "lsi-lifecycle"
      ]
    },
    {
      "id": "dynamodb-067",
      "q": "An Amazon DynamoDB global secondary index serves a query that needs only three attributes. Why project only those attributes?",
      "a": "A smaller index costs less to store and less to write.\nThe query still gets every attribute it needs from the index.",
      "facts": [
        "projection-cost",
        "gsi-projected-only"
      ]
    },
    {
      "id": "dynamodb-094",
      "q": "What does a DynamoDB projection expression change when scanning a table?",
      "a": "It selects returned attributes. Scan still charges for the items read.",
      "facts": [
        "read-projection",
        "scan-projection-cost"
      ]
    },
    {
      "id": "dynamodb-095",
      "q": "A DynamoDB table scan competes with interactive reads. How can the client reduce each scan request's impact?",
      "a": "Use smaller scan pages and pace requests. Each page can consume less capacity.",
      "facts": [
        "scan-page-size"
      ]
    },
    {
      "id": "dynamodb-096",
      "q": "How can a DynamoDB client detect that another writer changed an item after it was read?",
      "a": "Use optimistic locking with a version condition. A stale version causes the write to fail.",
      "facts": [
        "optimistic-version"
      ]
    },
    {
      "id": "dynamodb-097",
      "q": "Can an unconditional DynamoDB atomic counter safely be retried after an uncertain write when exact counts matter?",
      "a": "No. A retry can apply the change twice.",
      "facts": [
        "atomic-counter"
      ]
    },
    {
      "id": "dynamodb-098",
      "q": "Why can DynamoDB MREC global tables undermine version-based locking across Regions?",
      "a": "Concurrent writes use last-writer-wins reconciliation across replicas.",
      "facts": [
        "mrec-version-conflict"
      ]
    },
    {
      "id": "dynamodb-104",
      "q": "Which DynamoDB API groups conditional changes to multiple items into an all-or-nothing write?",
      "a": "TransactWriteItems. It supports put, update, delete and condition checks.",
      "facts": [
        "transaction-write"
      ]
    },
    {
      "id": "dynamodb-107",
      "q": "Where do DynamoDB local secondary index reads consume capacity?",
      "a": "From the base table. Global secondary index reads consume index capacity.",
      "facts": [
        "index-capacity"
      ]
    },
    {
      "id": "dynamodb-122",
      "q": "An Amazon DynamoDB Query filters out most of the items it reads. Does that reduce its read capacity charge?",
      "a": "No. Query filters run after the read and do not reduce consumed read capacity.",
      "facts": [
        "query-filter-capacity"
      ]
    },
    {
      "id": "dynamodb-123",
      "q": "What consistency does Amazon DynamoDB Query use when ConsistentRead is omitted, and can a GSI Query request strong consistency?",
      "a": "Eventual consistency by default. ConsistentRead=true requests strong reads on tables and LSIs, but GSIs support eventual reads only.",
      "facts": [
        "consistent-read-param",
        "gsi"
      ]
    },
    {
      "id": "dynamodb-154",
      "q": "A DynamoDB table needs a new query pattern on an alternate sort key. When is a local secondary index the right choice over a global one?",
      "a": "When the queries need strongly consistent reads and the table is still to be created.\nOtherwise prefer a global secondary index: it can be added at any time and has no 10 GB limit per partition key value.",
      "facts": [
        "gsi-preferred",
        "lsi",
        "gsi",
        "collection"
      ]
    }
  ],
  "revised": [
    {
      "date": "2026-12-11",
      "note": "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth.",
      "cards": [
        "dynamodb-054"
      ]
    },
    {
      "date": "2026-12-17",
      "note": "Query notes now state the default consistency and explain why filtering does not reduce read capacity.",
      "cards": []
    },
    {
      "date": "2026-12-18",
      "note": "MRSC write conflicts now explain the error and when the application can retry.",
      "cards": []
    }
  ]
}
---
DynamoDB stores items, or records, in tables. Each item contains attributes, or named values. A primary key identifies an item; a secondary index supplies another key for queries. Non-key attributes can vary between items.

### How it works

1. Choose a partition key to group items. A simple primary key uses it alone; a composite primary key adds a sort key that orders items within a group. Each complete key must be unique.
2. Use `Query` with one partition-key value and an optional sort-key comparison, `BETWEEN` range, or `begins_with` prefix. Results are ascending unless `ScanIndexForward=false`.
3. Choose a local secondary index (LSI) for another sort key under the same partition key. Choose a global secondary index (GSI) when different keys and eventual reads fit.
4. Choose an LSI projection: `KEYS_ONLY` copies table and index keys, `INCLUDE` adds selected attributes, and `ALL` copies all attributes. An LSI query can fetch unprojected attributes from the table at extra latency and read capacity cost.
5. For a global table using multi-Region strong consistency (MRSC), handle `ReplicatedWriteConflictException` when another Region is modifying the same item. Retry after the competing update finishes.

### Exam cues

- If the question says an MRSC global table rejects an overlapping cross-Region write, think `ReplicatedWriteConflictException`, because another Region is modifying the same item; retry after that update finishes.

- If the question says several item changes must succeed together, think TransactWriteItems, because the write actions are atomic as a group.

- If the question says return only selected attributes from a Scan, think projection expression, because it changes the response but not the read capacity charge.
- If the question says speed up a large scan, think parallel segments, because workers read concurrently and can compete for read capacity.
- If the question says detect a stale item update, think optimistic locking, because the saved version must match the client version.
- If the question says retry an uncertain counter update, think duplicate increments, because an atomic counter is not idempotent.

- If the question says alternate sort key and strong reads on a new table, think LSI, because it supports strong reads and must exist at table creation.
- If the question says add an alternate key later, think GSI, because it can be added to an existing table if eventual reads suffice.
- If the question says a known asset key and date range, think Query, because a key condition narrows reads while Scan reads all items.
- If the question says only some items need an index entry, think sparse index, because DynamoDB indexes items that have the index key attributes.

### Remember

- MRSC means multi-Region strong consistency. An overlapping item write in another Region can fail with `ReplicatedWriteConflictException`; the client must handle and retry it.

- Query defaults to eventual consistency. Request strong reads with `ConsistentRead=true` on a table or LSI; GSIs support eventual reads only.
- A Query filter discards items after reading them and does not reduce read capacity.

- Item maximum: 400 KB including attribute names and values.
- LSI item collection maximum: 10 GB per partition key including table and local index entries.
- Query page maximum: 1 MB before filtering. Continue with `LastEvaluatedKey`.
- GetItem defaults to eventual consistency. LSIs support strong reads; GSIs do not.
- A GSI query returns only projected attributes; it cannot fetch others from the table.
- GSI: partition key plus optional sort key, any schema. Fewer projected attributes cost less to store and write.
- A table can have at most five LSIs, a fixed quota. LSIs are created and deleted with the table.
- A table can have 20 GSIs by default, and that quota can be raised.

> **Trap:** A filter does not make Scan cheaper. Reading happens before filtering.

> **Trap:** Adding an LSI to an existing table is unsupported. Create a replacement table and migrate data when that access pattern needs strong reads.
