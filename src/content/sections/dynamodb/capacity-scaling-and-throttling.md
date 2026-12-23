---
{
  "title": "Capacity scaling and throttling",
  "level": "associate",
  "order": 60,
  "facts": [
    {
      "id": "on-demand",
      "text": "On-demand capacity bills per request and scales without provisioning read or write units.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/on-demand-capacity-mode.html"
    },
    {
      "id": "quotas",
      "text": "On-demand requests can throttle at quotas or configured maximum throughput.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/on-demand-capacity-mode.html"
    },
    {
      "id": "provisioned",
      "text": "Provisioned mode sets capacity units; Application Auto Scaling adjusts table and GSI capacity within minimum/maximum bounds toward target utilization.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/AutoScaling.html"
    },
    {
      "id": "target",
      "text": "Auto scaling target utilization can be from 20 to 90 percent.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/AutoScaling.html"
    },
    {
      "id": "delay",
      "text": "Scale-out triggers after two consecutive minutes above target; alarms and UpdateTable processing add delay during which excess requests can throttle.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/AutoScaling.html"
    },
    {
      "id": "flow",
      "text": "DynamoDB publishes consumed capacity to CloudWatch; an alarm invokes Application Auto Scaling, which issues UpdateTable.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/AutoScaling.html"
    },
    {
      "id": "reads",
      "text": "Item reads round up to 4 KB blocks; a strong read uses 1 unit per block, an eventual read 0.5, and a transactional read 2.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/read-write-operations.html"
    },
    {
      "id": "writes",
      "text": "Item writes round up to 1 KB blocks; standard writes use 1 unit per block and transactional writes use 2.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/read-write-operations.html"
    },
    {
      "id": "gsi",
      "text": "Insufficient GSI write capacity can throttle base table writes through back-pressure, identified by IndexWriteProvisionedThroughputExceeded.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/throttling-provisioned-capacity-exceeded-mitigation.html"
    },
    {
      "id": "metrics",
      "text": "WriteThrottleEvents counts throttled write events; ReadThrottleEvents distinguishes read throttles, and index metrics use TableName with GlobalSecondaryIndexName.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/metrics-dimensions.html"
    },
    {
      "id": "classes",
      "text": "Standard is the default table class; Standard-IA targets infrequently accessed tables where storage dominates costs.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.TableClasses.html"
    },
    {
      "id": "example",
      "text": "An 8 KB item read uses 2 strong, 1 eventual, or 4 transactional read units.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/read-write-operations.html"
    },
    {
      "id": "three-az",
      "text": "DynamoDB automatically replicates table data across three Availability Zones in a Region.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/disaster-recovery-resiliency.html"
    },
    {
      "id": "reserved-capacity",
      "text": "DynamoDB reserved capacity discounts provisioned read and write capacity for a one-year term (three years in some Regions); it is not available for on-demand mode.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/reserved-capacity.html"
    },
    {
      "id": "schemaless",
      "text": "Other than the primary key, a DynamoDB table is schemaless: items can have different attributes and data types.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html"
    },
    {
      "id": "partition-key-uniform",
      "text": "DynamoDB hashes partition key values to determine item placement; many distinct key values support uniform distribution across partitions.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html#HowItWorks.Partitions.SimpleKey"
    },
    {
      "id": "on-demand-default",
      "text": "On-demand is the default and recommended throughput mode for most DynamoDB workloads.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/capacity-mode.html"
    },
    {
      "id": "mode-switch",
      "text": "A table can change from provisioned to on-demand capacity at most four times per rolling 24-hour period; the reverse change is allowed at any time.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/provisioned-capacity-mode.html"
    },
    {
      "id": "burst-capacity",
      "text": "DynamoDB keeps unused read and write capacity for up to five minutes (300 seconds), allowing short bursts to consume it.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/burst-adaptive-capacity.html"
    },
    {
      "id": "encryption-default",
      "text": "DynamoDB encrypts all table data at rest; the default AWS owned key has no extra charge, while AWS managed and customer managed keys incur KMS charges.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/EncryptionAtRest.html"
    },
    {
      "id": "query-scan-size",
      "text": "Each Query adds the sizes of its items and rounds that request total up to 4 KB; separate queries round separately. A Scan counts all items evaluated before filtering.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/read-write-operations.html#read-operation-consumption"
    },
    {
      "id": "cli-scaling",
      "text": "The DynamoDB CLI auto scaling tutorial registers a scalable target and creates a scaling policy after creating the table.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/AutoScaling.CLI.html"
    },
    {
      "id": "adaptive-hot",
      "text": "Adaptive capacity raises throughput for hot partitions within the table capacity and partition limits.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/burst-adaptive-capacity.html#adaptive-capacity"
    },
    {
      "id": "throttle-reason",
      "text": "DynamoDB throttling errors identify the affected resource and the type of limit reached.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/throttling-diagnosing-workflow.html"
    },
    {
      "id": "backoff",
      "text": "AWS recommends exponential backoff for retryable DynamoDB throughput errors.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Programming.Errors.html#Programming.Errors.RetryAndBackoff"
    },
    {
      "id": "unprocessed-keys",
      "text": "BatchGetItem returns UnprocessedKeys for a partial response caused by limits, throttling or internal failure.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_BatchGetItem.html"
    },
    {
      "id": "batch-retry",
      "text": "Retry unprocessed batch items with exponential backoff; low-level clients require the application to handle these retries.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Programming.Errors.html#Programming.Errors.BatchOperations"
    },
    {
      "id": "retry-jitter",
      "text": "Adding random jitter to retry delays reduces synchronized retry traffic.",
      "source": "https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/"
    },
    {
      "id": "capacity-return",
      "text": "ReturnConsumedCapacity accepts INDEXES, TOTAL or NONE; INDEXES includes the total and subtotals for tables and indexes accessed.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_UpdateItem.html"
    },
    {
      "id": "write-sharding",
      "text": "Write sharding distributes writes across derived partition keys; reading all shards requires combining results.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-sharding.html"
    },
    {
      "id": "gsi-write-sizing",
      "text": "AWS recommends provisioned GSI write capacity at least equal to the base table write capacity to reduce potential throttling.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GSI.html#GSI.ThroughputConsiderations"
    },
    {
      "id": "provisioned-overload",
      "text": "Burst capacity can absorb brief DynamoDB traffic spikes, but sustained demand above provisioned table or index capacity causes throttling, even when auto scaling is enabled.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/throttling-provisioned-capacity-exceeded-mitigation.html"
    },
    {
      "id": "unit-per-second",
      "text": "In provisioned mode, one read capacity unit gives one strongly consistent read per second, or two eventually consistent reads, of an item up to 4 KB; one write capacity unit gives one write per second of an item up to 1 KB.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/provisioned-capacity-mode.html"
    }
  ],
  "cards": [
    {
      "id": "dynamodb-007",
      "q": "How should a team choose and scale DynamoDB on-demand or provisioned capacity?",
      "a": "On-demand avoids provisioning units. Provisioned sets read/write capacity and can use Application Auto Scaling within minimum and maximum bounds. Scaling has delay, so spikes can still throttle.",
      "facts": [
        "on-demand",
        "provisioned",
        "delay"
      ]
    },
    {
      "id": "dynamodb-010",
      "q": "DynamoDB base table writes fail with IndexWriteProvisionedThroughputExceeded. What should the team inspect?",
      "a": "GSI write capacity and scaling limits. Index write back-pressure can throttle the base table.",
      "facts": [
        "gsi"
      ],
      "trap": true
    },
    {
      "id": "dynamodb-032",
      "q": "How many read units does a DynamoDB 8 KB item read use for strong, eventual, and transactional reads?",
      "a": "2 strong, 1 eventual, or 4 transactional. Round size in 4 KB blocks, then apply the consistency multiplier.",
      "facts": [
        "reads",
        "example"
      ]
    },
    {
      "id": "dynamodb-033",
      "q": "How does DynamoDB calculate standard and transactional item write units?",
      "a": "Round item size up to 1 KB blocks. A standard write uses 1 unit per block; a transactional write uses 2.",
      "facts": [
        "writes"
      ]
    },
    {
      "id": "dynamodb-036",
      "q": "Does DynamoDB on-demand guarantee that requests can never throttle?",
      "a": "No. Quotas and any configured maximum throughput still apply.",
      "facts": [
        "quotas"
      ],
      "trap": true
    },
    {
      "id": "dynamodb-046",
      "q": "A DynamoDB table throttles writes while most of its provisioned capacity sits unused. What partition key change helps?",
      "a": "Choose a high-cardinality partition key, one with many distinct values, so requests spread evenly across partitions.",
      "facts": [
        "partition-key-uniform"
      ]
    },
    {
      "id": "dynamodb-051",
      "q": "A provisioned DynamoDB table briefly exceeds its write capacity for a few seconds without throttling. Which feature explains it?",
      "a": "**Burst capacity**: DynamoDB keeps up to **300 seconds** of unused capacity for short bursts. It is not guaranteed, because background work can use it.",
      "facts": [
        "burst-capacity"
      ]
    },
    {
      "id": "dynamodb-052",
      "q": "A DynamoDB workload has unpredictable request traffic and the team does not want to provision capacity units. Which capacity mode fits?",
      "a": "Use on-demand capacity. It scales without provisioning read or write units and bills per request.",
      "facts": [
        "on-demand"
      ]
    },
    {
      "id": "dynamodb-068",
      "q": "An Amazon DynamoDB Scan with a filter evaluates 100 KB of items but returns only 10 KB. Which size determines its read capacity?",
      "a": "The 100 KB evaluated.\nScan charges for items evaluated, so a filter does not reduce read capacity.",
      "trap": true,
      "facts": [
        "query-scan-size"
      ]
    },
    {
      "id": "dynamodb-069",
      "q": "An Amazon DynamoDB Query returns ten 1 KB items with strongly consistent reads. How many read capacity units does it consume?",
      "a": "3. Query sums the items (10 KB) and rounds up to 12 KB, three 4 KB units.",
      "facts": [
        "query-scan-size",
        "reads"
      ]
    },
    {
      "id": "dynamodb-079",
      "q": "How do you turn on auto scaling for an existing provisioned-capacity DynamoDB table from the AWS CLI?",
      "a": "After creating the table, register a scalable target and create an Application Auto Scaling policy.",
      "facts": [
        "cli-scaling"
      ]
    },
    {
      "id": "dynamodb-099",
      "q": "A DynamoDB BatchGetItem response contains UnprocessedKeys. What should the client do?",
      "a": "Retry only those keys with exponential backoff. Low-level clients need application retry logic.",
      "facts": [
        "unprocessed-keys",
        "batch-retry"
      ]
    },
    {
      "id": "dynamodb-100",
      "q": "How can a DynamoDB application identify whether a throttle affects a table or an index?",
      "a": "Inspect the throttling reason and affected resource ARN.",
      "facts": [
        "throttle-reason"
      ]
    },
    {
      "id": "dynamodb-108",
      "q": "How does AWS recommend sizing provisioned DynamoDB GSI write capacity to reduce potential throttling?",
      "a": "Set it at least as high as the base table write capacity.",
      "facts": [
        "gsi-write-sizing"
      ]
    },
    {
      "id": "dynamodb-117",
      "q": "Why can sustained Amazon DynamoDB requests throttle even when provisioned-capacity auto scaling is enabled?",
      "a": "Demand can exceed provisioned table or index capacity. Burst capacity handles brief spikes, and auto scaling has response delays and maximum limits.",
      "facts": [
        "provisioned-overload",
        "delay",
        "provisioned"
      ]
    },
    {
      "id": "dynamodb-150",
      "q": "A provisioned DynamoDB table must serve 100 eventually consistent reads per second of 6 KB items. How many read capacity units does it need?",
      "a": "100. Each 6 KB item rounds up to 8 KB, two 4 KB blocks, and an eventually consistent read uses half a unit per block.\nStrongly consistent reads would need 200.",
      "facts": [
        "unit-per-second",
        "reads"
      ]
    }
  ],
  "diagrams": [
    {
      "id": "dynamodb-capacity-control",
      "title": "Provisioned capacity control loop",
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
          "id": "alarm",
          "label": "CloudWatch",
          "icon": "cloudwatch",
          "x": 295,
          "y": 55,
          "w": 210,
          "h": 86,
          "tone": "database"
        },
        {
          "id": "scale",
          "label": "Auto Scaling",
          "icon": "application-auto-scaling",
          "x": 560,
          "y": 55,
          "w": 210,
          "h": 86,
          "tone": "database"
        }
      ],
      "edges": [
        {
          "from": "table",
          "to": "alarm",
          "step": 1
        },
        {
          "from": "alarm",
          "to": "scale",
          "step": 2
        }
      ],
      "steps": [
        "DynamoDB publishes consumed capacity; CloudWatch evaluates the target alarm.",
        "The alarm invokes Application Auto Scaling, which issues UpdateTable to adjust capacity."
      ]
    }
  ],
  "revised": [
    {
      "date": "2026-12-17",
      "note": "Capacity notes now explain per-request Query rounding, partition-key hashing, and sustained provisioned-capacity throttling.",
      "cards": []
    }
  ]
}
---
DynamoDB capacity controls how much read and write work a table can accept. On-demand bills for requests and scales automatically. Provisioned capacity sets read and write units available each second.

### How it works

1. Choose on-demand to avoid provisioning capacity units. Quotas and any configured maximum throughput still apply.
2. With provisioned capacity, calculate read capacity units (RCUs) and write capacity units (WCUs) from item size and operation type. Round size before applying multipliers.
3. Configure Application Auto Scaling for the table and global secondary indexes (GSIs), which have separate capacity. Set minimum, maximum, and target utilization, the desired consumed share of provisioned capacity.
4. DynamoDB sends capacity measurements to CloudWatch. An alarm invokes Application Auto Scaling to issue `UpdateTable`. Capacity changes take time.
5. Diagnose throttling, rejected work beyond a throughput limit, with exception reasons and metrics. Burst capacity absorbs brief spikes, but sustained requests above provisioned capacity can throttle even with auto scaling. GSI back-pressure means an index cannot keep up and table writes throttle too.

| Item operation | Size rounding | Units per block |
| --- | --- | --- |
| Strong read | 4 KB | 1 |
| Eventual read | 4 KB | 0.5 |
| Transactional read | 4 KB | 2 |
| Standard write | 1 KB | 1 |
| Transactional write | 1 KB | 2 |

### Exam cues

- If the question says provision a GSI for table writes, think at least the table write capacity, because insufficient index capacity can throttle base writes.

- If the question says a batch read returns unprocessed keys, think retry those keys with exponential backoff, because the response can be partial.
- If the question says identify a DynamoDB throttle, think reason and resource ARN, because they identify the limit and affected table or index.
- If the question says one partition key receives too many writes, think write sharding, because derived keys spread the load and reads must combine shards.

- If the question says configure provisioned DynamoDB auto scaling with the CLI, think register a scalable target and create a policy, because the table creation step alone does not set up that tutorial policy.

- If the question says avoid provisioning units, think on-demand, because capacity scales with requests.
- If the question says table writes fail because of an index, think GSI write capacity, because index back-pressure can throttle base writes.
- If the question says distinguish write bottlenecks from reads, think WriteThrottleEvents, because it counts write throttles.

### Remember

- Auto scaling utilization target: 20 to 90 percent, within capacity bounds.
- Scale-out triggers after two consecutive minutes above target, followed by alarm and update delay.
- An 8 KB item read uses 2 strong, 1 eventual, or 4 transactional read units.
- One RCU is one strong read per second, or two eventual reads, up to 4 KB. One WCU is one write per second up to 1 KB.
- Index metrics use TableName and GlobalSecondaryIndexName.
- Each Query rounds its total item size up to 4 KB independently. Several small queries can repeat that rounding. Scan counts every item evaluated, filtered or not.
- DynamoDB hashes the partition key to locate an item; many distinct key values help distribute data.

> **Trap:** Auto scaling does not react instantly to spikes. On-demand can also throttle at quotas or configured maximums.
