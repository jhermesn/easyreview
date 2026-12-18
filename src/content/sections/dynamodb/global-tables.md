---
{
  "title": "Global tables",
  "level": "associate",
  "order": 50,
  "facts": [
    {
      "id": "global",
      "text": "Global tables provide managed replication across Regions and every replica can serve reads and writes.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html"
    },
    {
      "id": "default",
      "text": "MREC is the default mode; consistency mode cannot change after creation or differ between replicas.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html"
    },
    {
      "id": "mrec",
      "text": "MREC replicates asynchronously and resolves concurrent item updates by latest internal timestamp, called last writer wins.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_HowItWorks.html"
    },
    {
      "id": "local",
      "text": "Strong reads on MREC can miss recent writes in another Region that have not replicated locally.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_HowItWorks.html"
    },
    {
      "id": "mrsc",
      "text": "MRSC synchronously replicates a write to at least one other Region before success; strong reads at any replica return the latest item.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_HowItWorks.html"
    },
    {
      "id": "create",
      "text": "An existing single-Region table can be converted to MRSC even if it contains data; additional replicas cannot be added after conversion.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/global-tables-mrsc.html"
    },
    {
      "id": "accounts",
      "text": "Multi-Region eventual consistency (MREC) supports same-account and multi-account global tables; multi-Region strong consistency (MRSC) supports only same-account tables.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html"
    },
    {
      "id": "failover",
      "text": "Applications can shift traffic to another global table replica if application processing is interrupted in a Region.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html"
    },
    {
      "id": "database-encryption-sdk",
      "text": "The AWS Database Encryption SDK encrypts chosen DynamoDB attributes on the client before they are sent, so the table holds only ciphertext for those fields.",
      "source": "https://docs.aws.amazon.com/database-encryption-sdk/latest/devguide/what-is-database-encryption-sdk.html#what-is-database-encryption-sdk"
    },
    {
      "id": "create-by-replica",
      "text": "In the current global tables version (2019.11.21), which AWS recommends over the legacy 2017.11.29 version, an MREC global table is created by adding a replica to an existing DynamoDB table.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_HowItWorks.html#V2globaltables_HowItWorks.consistency-modes.mrec"
    },
    {
      "id": "mrec-latency",
      "text": "MREC replicates item changes to the other replicas asynchronously, typically within a second or less; its RPO equals the replication delay, usually a few seconds depending on the Regions.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_HowItWorks.html"
    },
    {
      "id": "cli-mrec-example",
      "text": "The DynamoDB CLI MREC tutorial creates a table with Streams enabled, then adds a replica.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables.tutorial.html"
    },
    {
      "id": "dynamodb-encryption-signing",
      "text": "The AWS Database Encryption SDK for DynamoDB encrypts chosen attribute values on the client and computes a signature over selected attributes to protect item integrity.",
      "source": "https://docs.aws.amazon.com/database-encryption-sdk/latest/devguide/dynamodb-encryption-client.html"
    },
    {
      "id": "aws-encryption-sdk-signing",
      "text": "The AWS Encryption SDK provides client-side authenticated encryption and optional digital signatures for encrypted messages.",
      "source": "https://docs.aws.amazon.com/encryption-sdk/latest/developer-guide/concepts.html"
    }
  ],
  "cards": [
    {
      "id": "dynamodb-005",
      "q": "How do DynamoDB global tables MREC and MRSC differ?",
      "a": "MREC is the default, using asynchronous replication and last-writer-wins conflicts. MRSC replicates synchronously before write success and supports strong reads across replicas. Mode is fixed and cannot be mixed.",
      "facts": [
        "default",
        "mrec",
        "mrsc"
      ]
    },
    {
      "id": "dynamodb-028",
      "q": "A DynamoDB application must keep serving reads and writes after a Region becomes impaired. What fits?",
      "a": "Global tables, with application traffic shifted to a healthy regional replica. Every replica can accept reads and writes.",
      "facts": [
        "global",
        "failover"
      ]
    },
    {
      "id": "dynamodb-029",
      "q": "A DynamoDB MREC replica uses strong reads immediately after a remote write. Must the read include that write?",
      "a": "No. A strong read does not remove MREC replication delay. MRSC provides strong reads across replicas.",
      "facts": [
        "local",
        "mrsc"
      ],
      "trap": true
    },
    {
      "id": "dynamodb-048",
      "q": "A DynamoDB global table must provide the latest item on strong reads in each replica Region. Which consistency mode fits?",
      "a": "Use multi-Region strong consistency (MRSC). It replicates a write to at least one other Region before reporting success.",
      "facts": [
        "mrsc"
      ]
    },
    {
      "id": "dynamodb-063",
      "q": "How does an application team turn an existing Amazon DynamoDB table into a multi-Region eventual consistency (MREC) global table with the current version?",
      "a": "Add a replica in another AWS Region to the existing table. DynamoDB manages replication to the new replica.",
      "trap": true,
      "facts": [
        "create-by-replica"
      ]
    },
    {
      "id": "dynamodb-064",
      "q": "How quickly does an Amazon DynamoDB MREC global table usually copy a write to the other Regions, and what does that mean for RPO?",
      "a": "Typically within a second or less.\nThe RPO equals that replication delay, usually a few seconds.",
      "facts": [
        "mrec-latency"
      ]
    },
    {
      "id": "dynamodb-078",
      "q": "How do you create a DynamoDB global table with multi-Region eventual consistency (MREC) from the AWS CLI?",
      "a": "Create a table with DynamoDB Streams enabled, then add a replica with UpdateTable.",
      "facts": [
        "cli-mrec-example"
      ]
    },
    {
      "id": "dynamodb-080",
      "q": "An application must keep sensitive DynamoDB attributes confidential on the client and detect tampering on both encrypted and plaintext attributes. Which SDK fits?",
      "a": "The AWS Database Encryption SDK for DynamoDB.\n- It encrypts selected attribute values on the client and signs selected attributes to verify integrity.",
      "facts": [
        "database-encryption-sdk",
        "dynamodb-encryption-signing"
      ]
    },
    {
      "id": "dynamodb-081",
      "q": "A company wants a DynamoDB global table with replicas in different AWS accounts. Which consistency mode supports a multi-account setup?",
      "a": "Multi-Region eventual consistency (MREC).\nGlobal tables support multi-account configurations, while MRSC supports same-account configurations only.",
      "facts": [
        "accounts"
      ]
    }
  ],
  "diagrams": [
    {
      "id": "dynamodb-mrec-replication",
      "title": "MREC replication between Regions",
      "width": 800,
      "height": 180,
      "nodes": [
        {
          "id": "a",
          "label": "Replica Region A",
          "icon": "dynamodb",
          "x": 30,
          "y": 55,
          "w": 210,
          "h": 86,
          "tone": "database"
        },
        {
          "id": "b",
          "label": "Replica Region B",
          "icon": "dynamodb",
          "x": 295,
          "y": 55,
          "w": 210,
          "h": 86,
          "tone": "database"
        }
      ],
      "edges": [
        {
          "from": "a",
          "to": "b",
          "step": 1
        }
      ],
      "steps": [
        "A write accepted in Region A replicates asynchronously to Region B; both replicas accept application writes."
      ]
    }
  ],
  "revised": [
    {
      "date": "2026-12-17",
      "note": "A single-Region table can be converted to MRSC even when it contains data.",
      "cards": []
    },
    {
      "date": "2026-12-11",
      "note": "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth.",
      "cards": [
        "dynamodb-081"
      ]
    },
    {
      "date": "2026-12-18",
      "note": "The creation card now explicitly describes MREC global tables and adding a replica to an existing table.",
      "cards": []
    }
  ]
}
---
DynamoDB global tables replicate data across Regions so applications can read and write through regional replicas. A replica is a regional table participating in that replication.

### How it works

1. Choose the consistency mode at creation; it is fixed across the global table. To create an MREC global table, add a replica in another Region to an existing DynamoDB table.
2. Multi-Region eventual consistency (MREC) accepts a local write and copies it asynchronously. Simultaneous changes to an item resolve to the version with the latest internal timestamp.
3. Multi-Region strong consistency (MRSC) copies a write synchronously to another Region before success. Strong reads at any replica return the latest item.
4. If application processing is impaired in a Region, shift traffic to another replica that can serve reads and writes.

| Property | MREC | MRSC |
| --- | --- | --- |
| Replication | Asynchronous | Synchronous before success |
| Strong read | May miss remote writes in transit | Latest item across replicas |

### Exam cues

- If the question says create an MREC global table with the documented CLI sequence, think enable Streams and add a replica, because the example starts with a Streams-enabled table.

- If the question says regional writes with eventual convergence, think MREC, because replication is asynchronous.
- If the question says strong reads must include remote writes, think MRSC, because write success requires synchronous replication.
- If the question says encrypt and sign selected DynamoDB attributes on the client, think AWS Database Encryption SDK, because it encrypts chosen fields and signs selected attributes before writing.
- If the question says client-side authenticated encryption with message signing, think AWS Encryption SDK, because it supports authenticated encryption and optional digital signatures.

### Remember

- Default: MREC. The mode cannot change or differ between replicas.
- MRSC conversion supports a table with data; additional replicas cannot be added afterward.
- MRSC supports same-account configurations only. MREC also supports multi-account configurations.
- Current version (2019.11.21): create an MREC global table by adding a replica to an existing table.
- MREC replication: typically a second or less; RPO equals that delay, usually a few seconds.

> **Trap:** Strong reads on an MREC replica do not make cross-Region replication synchronous. A remote write can still be missing.
