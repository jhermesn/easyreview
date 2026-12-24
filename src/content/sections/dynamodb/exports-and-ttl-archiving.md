---
{
  "title": "Exports, analytics and TTL archiving",
  "level": "associate",
  "order": 130,
  "facts": [
    {
      "id": "export-pitr",
      "text": "Export to S3 requires PITR and can export a time within its recovery window without using read capacity or affecting table availability or performance.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/S3DataExport.HowItWorks.html"
    },
    {
      "id": "export-modes",
      "text": "DynamoDB supports full exports and incremental exports; output formats are DynamoDB JSON and Amazon Ion.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/S3DataExport.HowItWorks.html"
    },
    {
      "id": "incremental-window",
      "text": "Incremental exports process continuous-backup data for the selected time period.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/S3DataExport.HowItWorks.html"
    },
    {
      "id": "glue-reads",
      "text": "The Glue ETL connector consumes table read capacity, controlled with dynamodb.throughput.read.percent; the export connector reads exported data from S3.",
      "source": "https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-connect-dynamodb-home.html"
    },
    {
      "id": "glue-reuse",
      "text": "The Glue export connector can reuse an existing S3 export with dynamodb.export set to s3.",
      "source": "https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-connect-dynamodb-home.html"
    },
    {
      "id": "columnar",
      "text": "Converting JSON to Parquet or ORC with Athena CTAS or Glue supports column compression and skipping unnecessary blocks in Athena queries.",
      "source": "https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html"
    },
    {
      "id": "redshift-refresh",
      "text": "DynamoDB zero-ETL integration with Redshift requires PITR and replicates updates through incremental exports every 15 to 30 minutes.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/RedshiftforDynamoDB-zero-etl.html"
    },
    {
      "id": "athena-live",
      "text": "The Athena DynamoDB connector reads tables through Query or Scan; partition-key predicates can use Query, while other predicate cases use scans.",
      "source": "https://docs.aws.amazon.com/athena/latest/ug/connectors-dynamodb.html"
    },
    {
      "id": "ttl-identity",
      "text": "A TTL deletion stream record identifies the service with userIdentity.type set to Service and userIdentity.principalId set to dynamodb.amazonaws.com.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/time-to-live-ttl-streams.html"
    },
    {
      "id": "ttl-filter",
      "text": "A Lambda event source mapping can filter DynamoDB stream records by TTL service identity so only expiry deletions invoke the archive function.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/time-to-live-ttl-streams.html"
    },
    {
      "id": "ttl-region",
      "text": "For a global table, the TTL service userIdentity appears in the Region performing expiry and is absent from replicated deletions in other Regions.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/time-to-live-ttl-streams.html"
    },
    {
      "id": "before-image",
      "text": "OLD_IMAGE and NEW_AND_OLD_IMAGES include the item before modification, allowing a stream consumer to retain the values of a removed item.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html"
    },
    {
      "id": "scan-cost",
      "text": "A Scan reads the entire table or index, slows down as it grows, and can use up the provisioned throughput of a large table.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-query-scan.html"
    },
    {
      "id": "boto3",
      "text": "Python code can access DynamoDB tables directly with Boto3, the AWS SDK for Python.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/programming-with-python.html"
    },
    {
      "id": "notebook-role",
      "text": "The execution role of a SageMaker AI notebook instance needs DynamoDB permissions before code in the notebook can access a table.",
      "source": "https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-roles.html#sagemaker-roles-createnotebookinstance-perms"
    }
  ],
  "cards": [
    {
      "id": "dynamodb-133",
      "q": "An analytics job must copy a DynamoDB table without spending its read capacity. Which mechanism fits?",
      "a": "Export to S3 using PITR. The export does not consume table read units.",
      "facts": [
        "export-pitr"
      ]
    },
    {
      "id": "dynamodb-134",
      "q": "An existing DynamoDB export should feed another Glue run without creating another export. Which option fits?",
      "a": "Set dynamodb.export to s3 and read the existing export location.",
      "facts": [
        "glue-reuse"
      ]
    },
    {
      "id": "dynamodb-135",
      "q": "A Glue job directly reads a busy DynamoDB table. How can it reduce read pressure without changing to exports?",
      "a": "Lower dynamodb.throughput.read.percent for the ETL connector.",
      "facts": [
        "glue-reads"
      ]
    },
    {
      "id": "dynamodb-136",
      "q": "Frequent Athena queries read DynamoDB exports as JSON. Which format change can reduce I/O?",
      "a": "Convert to Parquet or ORC with CTAS or Glue, enabling column compression and block skipping.",
      "facts": [
        "columnar"
      ]
    },
    {
      "id": "dynamodb-138",
      "q": "A DynamoDB archive Lambda must run only for expiry deletions. What should its event source filter match?",
      "a": "Match userIdentity.type Service and userIdentity.principalId dynamodb.amazonaws.com.",
      "facts": [
        "ttl-identity",
        "ttl-filter"
      ]
    },
    {
      "id": "dynamodb-139",
      "q": "A DynamoDB global-table archive filter works in the expiry Region but misses replicated TTL removals elsewhere. Why?",
      "a": "Replicated deletions lack the TTL service userIdentity marker. Consume the marked records in the Region that performed expiry.",
      "facts": [
        "ttl-region"
      ],
      "trap": true
    },
    {
      "id": "dynamodb-140",
      "q": "An Athena SQL query against live DynamoDB data has no partition-key predicate. Does it avoid table reads by using an S3 export?",
      "a": "No. The connector uses scans in that case; it reads the live table.",
      "facts": [
        "athena-live"
      ],
      "trap": true
    },
    {
      "id": "dynamodb-164",
      "q": "A data scientist needs a few items from a DynamoDB table in a SageMaker AI notebook. Must the table first be exported to S3?",
      "a": "No. Query the table with Boto3, and give the notebook execution role DynamoDB permissions.",
      "facts": [
        "boto3",
        "notebook-role"
      ],
      "trap": true
    },
    {
      "id": "dynamodb-165",
      "q": "A model training job needs every item of a large, busy DynamoDB table. Should it use Scan or an export to S3?",
      "a": "Export to S3. It uses no read capacity.\nA Scan reads the whole live table and can use up its throughput.",
      "facts": [
        "scan-cost",
        "export-pitr"
      ]
    }
  ],
  "diagrams": [
    {
      "id": "ttl-archive-filter",
      "title": "Select expired item images",
      "width": 800,
      "height": 180,
      "nodes": [
        {
          "id": "table",
          "label": "DynamoDB",
          "sub": "TTL removes item",
          "icon": "dynamodb",
          "x": 25,
          "y": 50,
          "w": 210,
          "h": 86,
          "tone": "database"
        },
        {
          "id": "stream",
          "label": "Stream",
          "sub": "Include old image",
          "icon": "dynamodb",
          "x": 295,
          "y": 50,
          "w": 210,
          "h": 86,
          "tone": "database"
        },
        {
          "id": "archive",
          "label": "Archive Lambda",
          "sub": "TTL identity filter",
          "icon": "lambda",
          "x": 565,
          "y": 50,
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
          "to": "archive",
          "step": 2
        }
      ],
      "steps": [
        "Include the before image so removed item values remain available.",
        "Filter by the TTL service identity in the Lambda event source mapping."
      ],
      "facts": [
        "before-image",
        "ttl-identity",
        "ttl-filter"
      ]
    }
  ]
}
---
DynamoDB exports move analytical reads away from the operational table. TTL archiving solves a different problem: retain the contents of expired items by consuming their deletion records.

### How it works

1. Enable point-in-time recovery (PITR) for exports. Choose a full export or an incremental export for a time period.
2. Read the S3 output with Glue. The export connector avoids direct table reads and can reuse an existing export.
3. Convert JSON to Parquet or ORC for repeated Athena analytics. Column compression and block skipping reduce I/O.
4. For managed replication into Amazon Redshift, configure zero-ETL integration with PITR. Updates arrive through incremental exports.
5. For TTL archiving, include old images in DynamoDB Streams. Filter the Lambda event source mapping by the TTL service identity to invoke the archive handler only for expiry removals.

| Read path | Data source | Operational consideration |
|---|---|---|
| DynamoDB export | PITR data exported to S3 | No table read units consumed |
| Boto3 from a notebook | Live Query or Scan calls | Fits a few items; the execution role needs DynamoDB permissions |
| Glue ETL connector | DynamoDB table | Set the read-capacity percentage |
| Athena DynamoDB connector | Live Query or Scan calls | Partition-key predicates avoid the scan path |

### Exam cues

- If the question says analytics without affecting DynamoDB table performance, think export to S3, because it reads PITR data without consuming read units.
- If the question says read the whole table for machine learning, think export to S3 and not Scan, because a Scan spends read capacity and slows as the table grows.
- If the question says a few items in a SageMaker AI notebook, think Boto3 with permissions on the notebook role.
- If the question says fewer archive invocations, think Lambda event filtering, because only TTL-marked removals need invoke the handler.
- If the question says query the latest operational items with Athena, think the DynamoDB connector, because it issues live Query or Scan calls.

### Remember

- Native export formats are DynamoDB JSON and Amazon Ion.
- Redshift zero-ETL updates arrive every 15 to 30 minutes.
- The TTL marker is `Service` plus `dynamodb.amazonaws.com` in `userIdentity`.
- Capture an old image to preserve deleted values.

> **Trap:** A replicated global-table TTL deletion lacks the service identity marker outside the Region that performed expiry.

> **Trap:** Live SQL through Athena does not turn DynamoDB reads into a capacity-free S3 export.
