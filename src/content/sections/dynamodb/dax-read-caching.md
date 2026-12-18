---
{
  "title": "DAX read caching",
  "level": "associate",
  "order": 70,
  "facts": [
    {
      "id": "dax",
      "text": "DAX serves repeated eventually consistent reads from memory with microsecond response times; DynamoDB table response times are typically single-digit milliseconds.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.html"
    },
    {
      "id": "item",
      "text": "The item cache stores GetItem and BatchGetItem results by primary key with a default TTL of five minutes.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.concepts.html"
    },
    {
      "id": "query",
      "text": "The DAX query cache stores Query and Scan result sets by request parameter values, separately from the primary-key item cache.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.concepts.html#DAX.concepts.query-cache"
    },
    {
      "id": "freshness",
      "text": "Item or table writes do not invalidate cached query results; new query results are read after the cached result TTL expires.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.consistency.html"
    },
    {
      "id": "write",
      "text": "Standard writes through DAX reach DynamoDB before updating its item cache and returning success; direct table writes do not update that cache.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.consistency.html"
    },
    {
      "id": "strong",
      "text": "DAX forwards strong reads and TransactGetItems to DynamoDB without caching their results.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.consistency.html"
    },
    {
      "id": "vpc",
      "text": "DAX runs in a VPC and security groups control cluster access.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.concepts.html"
    },
    {
      "id": "table-ttl",
      "text": "DynamoDB table TTL expires stored items for background deletion, rather than expiring cached copies.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TTL.html"
    },
    {
      "id": "dax-not-ideal",
      "text": "DAX is not a fit for applications that need strongly consistent reads or that are write-intensive.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.html#DAX.use-cases"
    },
    {
      "id": "dax-nodes",
      "text": "A DAX cluster has one primary node and up to 10 read replicas; if the primary fails, DAX promotes a read replica.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.concepts.cluster.html"
    },
    {
      "id": "dax-three-azs",
      "text": "AWS recommends at least three DAX nodes in different Availability Zones for production; three nodes are required for a fault-tolerant cluster.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.concepts.cluster.html"
    },
    {
      "id": "dax-read-scaling",
      "text": "DAX read throughput can grow by adding read replicas; using a larger node type requires a new cluster.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.concepts.cluster.html#DAX.concepts.nodes"
    },
    {
      "id": "dax-cache-propagation",
      "text": "An eventual-read cache miss fetches the item from DynamoDB and fills the primary cache; DAX synchronizes read replicas with that primary.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.concepts.html#DAX.concepts.request-processing-read"
    },
    {
      "id": "dax-read-capacity",
      "text": "Offloading repeated reads to DAX can reduce the DynamoDB read capacity needed and may lower costs for read-heavy workloads.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.html#DAX.use-cases"
    }
  ],
  "cards": [
    {
      "id": "dynamodb-037",
      "q": "An application updates a DynamoDB item through DAX but an identical Query still returns an old result. Why?",
      "a": "The query cache is separate. Item writes do not invalidate Query or Scan results; the cached query must expire.",
      "trap": true,
      "facts": [
        "query",
        "freshness"
      ]
    },
    {
      "id": "dynamodb-039",
      "q": "A write-intensive DynamoDB application needs microsecond latency for strongly consistent reads. Should the team add DAX?",
      "a": "No. DAX is not a fit for write-intensive workloads or applications that require strongly consistent reads.",
      "trap": true,
      "facts": [
        "dax-not-ideal"
      ]
    },
    {
      "id": "dynamodb-038",
      "q": "A DynamoDB application requires every read to be strongly consistent. Will DAX serve those reads from memory?",
      "a": "No. DAX forwards strong reads and TransactGetItems to DynamoDB without caching results.",
      "facts": [
        "strong"
      ],
      "trap": true
    },
    {
      "id": "dynamodb-040",
      "q": "An application writes directly to DynamoDB while reading through DAX. Why can a cached item remain stale?",
      "a": "Direct writes bypass the item-cache update. Standard writes through DAX update that cache after DynamoDB succeeds.",
      "facts": [
        "write"
      ]
    },
    {
      "id": "dynamodb-047",
      "q": "An app on DynamoDB needs a cache of computed leaderboard aggregates, not of individual items or queries. DAX or ElastiCache?",
      "a": "ElastiCache. DAX caches DynamoDB item and query results; computed values from application logic belong in a general-purpose cache.",
      "facts": [
        "dax"
      ]
    },
    {
      "id": "dynamodb-055",
      "q": "How should a production DAX cluster be sized for fault tolerance?",
      "a": "At least **three nodes in different AZs**. A cluster has one primary and up to 10 read replicas, and DAX promotes a replica if the primary fails.",
      "facts": [
        "dax-three-azs",
        "dax-nodes"
      ]
    },
    {
      "id": "dynamodb-111",
      "q": "An Amazon DynamoDB application has more concurrent DAX reads. How can its DAX cluster gain read throughput?",
      "a": "Add read replicas. A larger node type is another option, but requires creating a new cluster.",
      "facts": [
        "dax-read-scaling"
      ]
    },
    {
      "id": "dynamodb-114",
      "q": "Why can DAX reduce DynamoDB read capacity costs for an application that repeatedly reads the same keys?",
      "a": "Cached reads offload table reads, reducing the read capacity the table needs. Savings depend on the workload.",
      "facts": [
        "dax-read-capacity"
      ]
    },
    {
      "id": "dynamodb-115",
      "q": "Does an Amazon DynamoDB DAX cache miss have the same microsecond latency benefit as a cache hit?",
      "a": "No. A miss must read DynamoDB; microsecond cached reads avoid that table access. DynamoDB response times are typically single-digit milliseconds.",
      "facts": [
        "dax",
        "dax-cache-propagation"
      ]
    }
  ],
  "diagrams": [
    {
      "id": "dynamodb-dax-miss",
      "title": "An eventual read through DAX",
      "width": 800,
      "height": 180,
      "nodes": [
        {
          "id": "app",
          "label": "DAX client",
          "icon": "res-client",
          "x": 30,
          "y": 55,
          "w": 210,
          "h": 86,
          "tone": "database"
        },
        {
          "id": "cache",
          "label": "DAX cache",
          "icon": "dynamodb",
          "x": 295,
          "y": 55,
          "w": 210,
          "h": 86,
          "tone": "database"
        },
        {
          "id": "table",
          "label": "DynamoDB table",
          "icon": "dynamodb",
          "x": 560,
          "y": 55,
          "w": 210,
          "h": 86,
          "tone": "database"
        }
      ],
      "edges": [
        {
          "from": "app",
          "to": "cache",
          "step": 1
        },
        {
          "from": "cache",
          "to": "table",
          "step": 2
        }
      ],
      "steps": [
        "The client asks DAX for an item; a cache hit can return it directly.",
        "On a miss, DAX reads DynamoDB and caches the result."
      ]
    }
  ],
  "revised": [
    {
      "date": "2026-12-11",
      "note": "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth.",
      "cards": [
        "dynamodb-039"
      ]
    },
    {
      "date": "2026-12-17",
      "note": "DAX notes now distinguish client integration, parameter-based cache matching, miss processing, and read scaling.",
      "cards": []
    }
  ]
}
---
DynamoDB Accelerator (DAX) caches frequently read DynamoDB data in memory. A cache is a temporary data copy. DAX helps repeated reads when the application tolerates eventual consistency, meaning recent writes may not yet appear.

### How it works

1. Integrate the DAX client for the application language with small code changes. Connect through the cluster endpoint so the client discovers nodes as replicas change. DAX runs within a VPC, a private virtual network, with access controlled by security groups.
2. For an eventual read, check the cache. A hit avoids a table read and can return in microseconds. A miss reads DynamoDB, whose response times are typically single-digit milliseconds, then fills the primary cache and synchronizes replicas.
3. Store individual reads by primary key in the item cache, which has a default time to live (TTL) of five minutes. Store Query or Scan results by their request parameter values in the separate query cache. Writes do not invalidate cached query results; those results are read again after the query-cache TTL expires.
4. Standard writes through DAX reach DynamoDB first, then update the item cache before success. Direct table writes bypass this cache update.
5. Forward strong reads, which require the latest successful value, and transactional `TransactGetItems` reads to DynamoDB without caching their results.

| Read | Behavior |
| --- | --- |
| Eventual GetItem or BatchGetItem | Item cache by primary key |
| Eventual Query or Scan | Separate query-result cache |
| Strong read or TransactGetItems | Forwarded without caching |

### Exam cues

- If the question says repeated eventual reads need microsecond latency, think DAX, because cache hits avoid table reads.
- If the question says a query stays stale after an item update, think query-cache TTL, because writes do not invalidate cached query results.
- If the question says a direct table write leaves an item stale in DAX, think item-cache bypass, because direct writes do not update that cache.
- If the question says every read requires the latest value, think strong DynamoDB reads, because DAX forwards those requests.

### Remember

- Add read replicas for more read throughput; a larger node type requires a new cluster.
- Serving repeated reads from DAX can reduce table read capacity needs and costs.

- A production cluster needs at least three nodes in different Availability Zones for fault tolerance.
- A cluster has one primary and up to 10 read replicas; a replica is promoted if the primary fails.

> **Trap:** DAX does not serve strongly consistent reads from its cache. It forwards them to DynamoDB.
