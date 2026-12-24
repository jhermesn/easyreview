---
{
  "title": "Data modeling patterns",
  "level": "associate",
  "order": 120,
  "facts": [
    {
      "id": "access-first",
      "text": "Design DynamoDB keys around known queries; queries outside the planned access patterns can be slow and expensive.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-general-nosql-design.html"
    },
    {
      "id": "sort-hierarchy",
      "text": "A composite primary key groups related items by partition key; hierarchical sort keys support range and prefix queries at different levels.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-sort-keys.html"
    },
    {
      "id": "single-table",
      "text": "Single-table design puts different entity types in one table so related entities can be retrieved together by a query.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/data-modeling-foundations.html"
    },
    {
      "id": "overload",
      "text": "A global secondary index can serve several query patterns by indexing attributes whose meanings differ between entity types.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-gsi-overloading.html"
    },
    {
      "id": "adjacency",
      "text": "An adjacency list stores each relationship under its source entity key; a GSI on the target identifier supports reverse lookups.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-adjacency-graphs.html"
    },
    {
      "id": "partition-limits",
      "text": "A physical partition supports at most 3,000 read units and 1,000 write units per second; item size affects how many operations fit.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html"
    },
    {
      "id": "sharding",
      "text": "Random suffixes spread writes across partition keys, and suffixes calculated from an item identifier also let a reader find one item; reading everything under the original key means querying every suffix.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-sharding.html"
    },
    {
      "id": "large-items",
      "text": "Above the 400 KB item limit, compress, split or store large values in Amazon S3 with an identifier in DynamoDB; no transaction spans both services, so handle failures and orphaned objects.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-use-s3-too.html"
    },
    {
      "id": "separate-tables",
      "text": "Separate tables allow independent backup, encryption, storage-class and stream requirements; cross-table access needs separate reads.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/data-modeling-foundations.html"
    },
    {
      "id": "graph-depth",
      "text": "AWS recommends Neptune for complex real-time graph traversals involving multiple nodes or relationship levels.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-adjacency-graphs.html"
    },
    {
      "id": "sparse",
      "text": "A global secondary index has an entry only for items that carry its index key attributes, so a sparse index suits queries over a small subset.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-indexes-general-sparse-indexes.html"
    },
    {
      "id": "low-cardinality",
      "text": "A status code or a creation date rounded to a time period makes a poor partition key, because activity concentrates on few values.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-uniform-load.html"
    },
    {
      "id": "time-series-tables",
      "text": "For time series data, AWS describes one DynamoDB table per period: give the current table the needed capacity and reduce the capacity of older tables, then archive or delete the ones rarely needed.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-time-series.html"
    },
    {
      "id": "delete-capacity",
      "text": "DeleteItem consumes write throughput based on the size of the deleted item.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/read-write-operations.html"
    },
    {
      "id": "qldb-shutdown",
      "text": "Amazon Quantum Ledger Database (Amazon QLDB) was fully shut down on July 31, 2025 and is no longer available.",
      "source": "https://docs.aws.amazon.com/general/latest/gr/full_shutdown_services.html"
    },
    {
      "id": "ledger-alternative",
      "text": "AWS published guidance on using Amazon Aurora PostgreSQL as the alternative to Amazon QLDB for audit use cases.",
      "source": "https://aws.amazon.com/blogs/database/category/database/amazon-quantum-ledger-database/"
    },
    {
      "id": "no-joins",
      "text": "AWS describes DynamoDB as a fit for applications that look up items by key and do not need joins, and relational databases as the fit for complex queries through joins.",
      "source": "https://docs.aws.amazon.com/decision-guides/latest/databases-on-aws-how-to-choose/databases-on-aws-how-to-choose.html"
    },
    {
      "id": "blob-in-s3",
      "text": "For large items, AWS guidance is to store only metadata in the DynamoDB table, save the blob in Amazon S3 and keep a reference to it in DynamoDB.",
      "source": "https://docs.aws.amazon.com/prescriptive-guidance/latest/dynamodb-data-modeling/best-practices.html"
    }
  ],
  "cards": [
    {
      "id": "dynamodb-125",
      "q": "A DynamoDB location collection must support queries for a whole country and for one city. How should its sort keys be structured?",
      "a": "Use a hierarchy such as COUNTRY#STATE#CITY and query the required prefix within the partition key.",
      "facts": [
        "sort-hierarchy"
      ]
    },
    {
      "id": "dynamodb-126",
      "q": "A DynamoDB query must return an account record with its related records. Which table design fits?",
      "a": "Single-table design with related entity types under the same partition key.",
      "facts": [
        "single-table"
      ]
    },
    {
      "id": "dynamodb-127",
      "q": "Several DynamoDB entity types need different alternate lookups. Must each pattern have its own GSI?",
      "a": "No. GSI overloading lets generic index attributes represent different lookup patterns for different entity types.",
      "facts": [
        "overload"
      ],
      "trap": true
    },
    {
      "id": "dynamodb-128",
      "q": "A DynamoDB membership table must find both members of a group and groups for a member. Which pattern fits?",
      "a": "An adjacency list plus a reverse-lookup GSI on the target identifier.",
      "facts": [
        "adjacency"
      ]
    },
    {
      "id": "dynamodb-129",
      "q": "DynamoDB writes use a random suffix. How can a reader retrieve all items for the original key?",
      "a": "Query every suffix and combine the results.",
      "facts": [
        "sharding"
      ]
    },
    {
      "id": "dynamodb-130",
      "q": "A DynamoDB sharded workload needs direct retrieval by item identifier. Which suffix strategy fits?",
      "a": "A calculated suffix derived from that identifier, so the reader can reconstruct the partition key.",
      "facts": [
        "sharding"
      ]
    },
    {
      "id": "dynamodb-131",
      "q": "A DynamoDB application moves large payloads into S3. Does its DynamoDB transaction also commit the S3 object?",
      "a": "No. Handle failures across both services and clean up orphaned S3 objects.",
      "facts": [
        "large-items"
      ],
      "trap": true
    },
    {
      "id": "dynamodb-132",
      "q": "Two DynamoDB entity types require independent backups and change streams. Should they necessarily share one table?",
      "a": "No. Separate tables support independent requirements, at the cost of separate reads for cross-table access.",
      "facts": [
        "separate-tables"
      ],
      "trap": true
    },
    {
      "id": "dynamodb-141",
      "q": "A DynamoDB table holds many orders, and an application lists only the few that are still open. Which index design fits?",
      "a": "A sparse GSI keyed on an attribute that only open orders carry. Remove the attribute when the order closes.\nOnly items with the index key appear in the index.",
      "facts": [
        "sparse"
      ]
    },
    {
      "id": "dynamodb-142",
      "q": "Is order status a good DynamoDB partition key when writes must scale?",
      "a": "No. There are only a few status values, so activity concentrates on them.\nChoose a key with many evenly used values.",
      "trap": true,
      "facts": [
        "low-cardinality"
      ]
    },
    {
      "id": "dynamodb-148",
      "q": "A DynamoDB application writes a high volume of events for the current month and rarely reads older months, which are eventually discarded. Which table design lowers cost?",
      "a": "One table per period. Keep high capacity only on the current table, reduce it on older ones, and delete a whole table when its data is no longer needed.\nDeleting old items one by one consumes write capacity.",
      "facts": [
        "time-series-tables",
        "delete-capacity"
      ]
    },
    {
      "id": "dynamodb-149",
      "q": "An architecture option proposes Amazon QLDB as the immutable ledger for audit records. Is it still valid?",
      "a": "No. Amazon QLDB was fully shut down on July 31, 2025.\nAWS guidance points to Amazon Aurora PostgreSQL for audit use cases.",
      "facts": [
        "qldb-shutdown",
        "ledger-alternative"
      ],
      "trap": true
    },
    {
      "id": "dynamodb-162",
      "q": "A reporting application needs changing SQL queries that join many tables. Is DynamoDB a good primary store?",
      "a": "No. DynamoDB fits lookups by known keys without joins. Use a relational database such as Amazon RDS or Amazon Aurora.",
      "trap": true,
      "facts": [
        "no-joins",
        "access-first"
      ]
    },
    {
      "id": "dynamodb-163",
      "q": "An application keeps large documents that are rarely opened and small status records that are read all the time. Where does each belong?",
      "a": "Documents in Amazon S3, status records and the S3 reference in DynamoDB.\nThe table then holds small items with fast key lookups.",
      "facts": [
        "blob-in-s3"
      ]
    }
  ]
}
---
DynamoDB data modeling starts with the queries an application must answer. Arrange related items and alternate keys so those queries retrieve the needed data directly.

### How it works

1. List access patterns before choosing keys. Flexible, unplanned queries and joins across tables fit a relational database such as Amazon RDS or Amazon Aurora better.
2. Group related entities with a partition key. A sort key such as `COUNTRY#STATE#CITY` supports queries for different hierarchy prefixes.
3. Use single-table design for entities queried together. Overload a global secondary index (GSI) by giving its generic attributes different meanings for different entity types.
4. Represent a many-to-many relationship as an adjacency list: one item per edge under the source entity. Index the target identifier for reverse lookups.
5. Avoid a status or a rounded date as the partition key. For queries on a small subset, use a sparse index on an attribute only those items carry.
6. Spread concentrated writes with suffixes. Choose a calculated suffix when a reader must derive the key for one item. Fetching the whole original collection still requires all suffixes.
7. Split large items or move large values into Amazon S3. Choose separate tables when entity types need independent backup, encryption or stream handling.
8. For time series data, use one table per period. Give the current table the capacity it needs, reduce it on older tables, and archive or delete tables nobody needs.

### Exam cues

- If the question says retrieve several related entity types together, think single-table design, because one query can retrieve the collection.
- If the question says query only a few flagged items in a large table, think sparse index, because other items have no entry in it.
- If the question says reverse a many-to-many lookup, think an adjacency list with an inverted GSI, because the target becomes the lookup key.
- If the question says complex real-time traversals across relationship levels, think Amazon Neptune, because AWS recommends it for those graph workflows.
- If the question says high write volume for the current period and rarely used old data, think one table per period, because old tables can be scaled down or deleted as a whole.
- If the question says immutable ledger, do not think Amazon QLDB, because the service was shut down on July 31, 2025. AWS guidance points to Aurora PostgreSQL for audit use cases.

- If the question says join several tables in ad hoc SQL, rule out DynamoDB, because it serves lookups by key.
- If the question says large files plus fast lookups of their details, think S3 for the files and DynamoDB for the metadata, because that keeps items small.

### Remember

- A physical partition supports up to 3,000 read units and 1,000 write units per second; these are units, not fixed item counts.
- Random and calculated sharding both require querying every suffix to retrieve the full collection.
- An item cannot exceed 400 KB. Compression also makes the compressed values unsuitable for filtering.
- Deleting items one by one consumes write capacity.

> **Trap:** A calculated suffix helps locate one item; it does not remove the need to merge all shards for a collection query.

> **Trap:** An S3 object and its DynamoDB pointer cannot be committed in one cross-service transaction.
