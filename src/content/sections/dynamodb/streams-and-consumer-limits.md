---
{
  "title": "Streams and consumer limits",
  "level": "associate",
  "order": 20,
  "facts": [
    {
      "id": "transaction-propagation",
      "text": "After a DynamoDB transaction completes, its stream records propagate gradually and can be interleaved with records from other transactions.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html#transaction-apis-txwriteitems"
    },
    {
      "id": "transaction-read-snapshot",
      "text": "TransactGetItems can provide an atomic snapshot of items changed by a transaction.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html#transaction-apis-txwriteitems"
    },
    {
      "id": "transaction-stream-guarantees",
      "text": "DynamoDB stream consumers cannot assume transaction-level atomicity or ordering for those records.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html#transaction-apis-txwriteitems"
    },
    {
      "id": "stream",
      "text": "DynamoDB Streams records item modifications in near real time for 24 hours.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html"
    },
    {
      "id": "order",
      "text": "A stream contains each change once and orders changes per item; readers process parent shards before child shards.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html"
    },
    {
      "id": "views",
      "text": "StreamViewType accepts KEYS_ONLY, NEW_IMAGE, OLD_IMAGE, and NEW_AND_OLD_IMAGES for keys, after image, before image, or both.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html"
    },
    {
      "id": "change",
      "text": "Changing StreamViewType requires disabling the current stream and creating another stream.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html"
    },
    {
      "id": "retry",
      "text": "Lambda event source mappings process events at least once and can repeat records; handlers should be idempotent.",
      "source": "https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html"
    },
    {
      "id": "kinesis",
      "text": "Kinesis Data Streams for DynamoDB is a separate change-capture option with retention up to one year and enhanced fan-out.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/streamsmain.html"
    },
    {
      "id": "cloudtrail-events",
      "text": "CloudTrail delivers DynamoDB API events to EventBridge on a best-effort basis.",
      "source": "https://docs.aws.amazon.com/eventbridge/latest/ref/events-ref-dynamodb.html"
    },
    {
      "id": "kcl-adapter",
      "text": "The DynamoDB Streams Kinesis Adapter lets Kinesis Client Library applications process DynamoDB Streams records.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.KCLAdapter.html"
    },
    {
      "id": "cdc-choice",
      "text": "DynamoDB Streams and Kinesis Data Streams for DynamoDB are two separate change capture options, and one table can have both enabled.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/streamsmain.html"
    },
    {
      "id": "cdc-consumers",
      "text": "DynamoDB Streams records are processed with Lambda or the DynamoDB Streams Kinesis Adapter; records captured in a Kinesis data stream can also go to Data Firehose, Managed Service for Apache Flink or AWS Glue streaming ETL.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/streamsmain.html"
    },
    {
      "id": "keys-always",
      "text": "A DynamoDB stream record has a Keys field with the primary key of the modified item, separate from the NewImage and OldImage fields.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_streams_StreamRecord.html"
    },
    {
      "id": "stream-reads-separate",
      "text": "Read requests to a DynamoDB stream are different from read requests to its table, whatever the capacity mode of the table.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/CostOptimization_StreamsUsage.html"
    },
    {
      "id": "two-readers",
      "text": "At most two processes should read from the same shard of a DynamoDB stream at the same time; more readers can cause throttling.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html"
    }
  ],
  "cards": [
    {
      "id": "dynamodb-002",
      "q": "How can an application react to DynamoDB item changes, and how long are records kept?",
      "a": "Enable DynamoDB Streams and connect Lambda. Retention is 24 hours. For replay up to one year, choose Kinesis Data Streams for DynamoDB. Make processing safe to repeat.",
      "facts": [
        "stream",
        "kinesis",
        "retry"
      ]
    },
    {
      "id": "dynamodb-017",
      "q": "A DynamoDB consumer must compare an item before and after each change. Which setting fits?",
      "a": "NEW_AND_OLD_IMAGES. KEYS_ONLY does not include item values.",
      "facts": [
        "views"
      ]
    },
    {
      "id": "dynamodb-019",
      "q": "Does one change record in DynamoDB Streams mean Lambda processes it exactly once?",
      "a": "No. Lambda can process a record again. Use an idempotent handler so repeating it does not repeat its business effect.",
      "facts": [
        "order",
        "retry"
      ],
      "trap": true
    },
    {
      "id": "dynamodb-143",
      "q": "A team wants Amazon Data Firehose to deliver every DynamoDB item change to a destination without custom code. Which change capture option does it enable on the table?",
      "a": "**Kinesis Data Streams for DynamoDB**. The table writes changes to a Kinesis data stream, which Firehose can read.\nDynamoDB Streams is read by Lambda or the Kinesis Adapter, not by Firehose.",
      "facts": [
        "cdc-choice",
        "cdc-consumers"
      ],
      "trap": true
    },
    {
      "id": "dynamodb-173",
      "q": "A DynamoDB stream uses `NEW_IMAGE`. Can the consumer still find the key of a deleted item?",
      "a": "Yes. The `Keys` field of the record holds the primary key.\n`NEW_IMAGE` controls the item image only.",
      "facts": [
        "keys-always",
        "views"
      ]
    },
    {
      "id": "dynamodb-179",
      "q": "Consumers of a DynamoDB stream are throttled. Does more read capacity on the table help?",
      "a": "No. Stream reads are separate from table reads.\nKeep at most two readers for each shard.",
      "trap": true,
      "facts": [
        "stream-reads-separate",
        "two-readers"
      ]
    }
  ],
  "diagrams": [
    {
      "id": "dynamodb-stream-consumption",
      "title": "From table change to handler",
      "width": 800,
      "height": 180,
      "nodes": [
        {
          "id": "table",
          "label": "DynamoDB table",
          "icon": "dynamodb",
          "x": 30,
          "y": 55,
          "w": 210,
          "h": 86,
          "tone": "database"
        },
        {
          "id": "stream",
          "label": "Item change log",
          "icon": "dynamodb",
          "x": 295,
          "y": 55,
          "w": 210,
          "h": 86,
          "tone": "database"
        },
        {
          "id": "handler",
          "label": "Lambda handler",
          "icon": "lambda",
          "x": 560,
          "y": 55,
          "w": 210,
          "h": 86,
          "tone": "compute"
        }
      ],
      "edges": [
        {
          "from": "table",
          "to": "stream",
          "step": 1
        },
        {
          "from": "stream",
          "to": "handler",
          "step": 2
        }
      ],
      "steps": [
        "Table changes create stream records with the selected images.",
        "An event source mapping reads records and invokes Lambda; processing can repeat."
      ]
    }
  ]
}
---
DynamoDB Streams is a log of item changes for reacting to inserts, updates, and deletes. A consumer reads the log. A shard is a group of stream records.

### How it works

1. Enable the stream and select the item values to capture. An image is a copy of an item before or after a change.
2. DynamoDB records each change once and preserves order for the same item. Readers process parent shards before child shards after a split.
3. A Lambda event source mapping, the connection that polls the stream and invokes a function, delivers records. Make the handler idempotent, meaning repeated processing has no additional business effect.
4. For longer replay or independent readers, consider Kinesis Data Streams for DynamoDB. Enhanced fan-out provides dedicated consumer read throughput.
5. To feed Data Firehose, Managed Service for Apache Flink or AWS Glue streaming, enable Kinesis Data Streams for DynamoDB on the table. It is its own capture path, not a reader of DynamoDB Streams.

| StreamViewType | Recorded values |
| --- | --- |
| `KEYS_ONLY` | Item keys |
| `NEW_IMAGE` | Item after the change |
| `OLD_IMAGE` | Item before the change |
| `NEW_AND_OLD_IMAGES` | Both images |

### Exam cues

- If the question says a stream consumer needs an atomic view of a transaction, think a transactional read, because stream records can arrive separately and interleaved.

- If the question says route DynamoDB API events through EventBridge, think CloudTrail, because service events reach CloudTrail on a best-effort basis.

- If the question says react to each table modification, think Streams and Lambda, because the log captures item changes.
- If the question says compare old and new values, think NEW_AND_OLD_IMAGES, because keys alone lack those values.
- If the question says longer replay or independent stream readers, think Kinesis Data Streams for DynamoDB, because its retention and fan-out differ.
- If the question says deliver table changes through Firehose, think Kinesis Data Streams for DynamoDB, because DynamoDB Streams is processed with Lambda or the Kinesis Adapter.

### Remember

- DynamoDB Streams: at most two readers for each shard.
- Streams retention: 24 hours. Kinesis Data Streams for DynamoDB: up to one year.
- Changing StreamViewType requires disabling the old stream and creating a new one.
- Stream records carry the item key in `Keys`.

> **Trap:** One record per change in Streams does not guarantee one Lambda execution. Consumer processing can repeat.
