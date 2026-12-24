---
{
  "title": "Backups and point-in-time recovery",
  "level": "associate",
  "order": 40,
  "revised": [
    {
      "date": "2026-12-10",
      "note": "Backup recovery notes now explain retention of the original encryption key and recovery after a table is archived for key inaccessibility.",
      "cards": []
    },
    {
      "date": "2026-12-11",
      "note": "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth.",
      "cards": [
        "dynamodb-083"
      ]
    },
    {
      "date": "2026-12-11",
      "note": "Flashcards that went beyond this section's depth were rewritten to test a different fact.",
      "cards": [
        "dynamodb-083"
      ]
    }
  ],
  "facts": [
    {
      "id": "pitr",
      "text": "PITR keeps per-second continuous recovery points for 1 to 35 days; the default is 35 days.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Point-in-time-recovery.html"
    },
    {
      "id": "restore",
      "text": "PITR restores an earlier table state into a new table rather than rolling back the source in place.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Backup-and-Restore.html"
    },
    {
      "id": "latest",
      "text": "The PITR restore window ends about five minutes before the current time.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Backup-and-Restore.html"
    },
    {
      "id": "reset",
      "text": "Disabling and re-enabling PITR resets the start of the recovery window.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Point-in-time-recovery.html"
    },
    {
      "id": "replica",
      "text": "PITR is enabled per global table replica, and a restore creates an independent table; cross-Region restores are supported.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Point-in-time-recovery.html"
    },
    {
      "id": "writes",
      "text": "Global tables replicate application writes, including unwanted modifications, to other replicas.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_HowItWorks.html"
    },
    {
      "id": "backup",
      "text": "On-demand backups are full table backups for long-term retention and do not affect table performance or availability.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/backuprestore_HowItWorks.html"
    },
    {
      "id": "retention",
      "text": "On-demand DynamoDB backups are retained until explicitly deleted.",
      "source": "https://docs.aws.amazon.com/solutions/latest/spatial-data-management-on-aws/resilience.html"
    },
    {
      "id": "export",
      "text": "S3 export requires PITR, selects a point within its window, and consumes no table read capacity.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/S3DataExport.HowItWorks.html"
    },
    {
      "id": "formats",
      "text": "S3 export supports DynamoDB JSON and Amazon Ion formats.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/S3DataExport.HowItWorks.html"
    },
    {
      "id": "import",
      "text": "S3 import creates a new table without consuming write capacity and does not support import into existing tables.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/S3DataImport.HowItWorks.html"
    },
    {
      "id": "import-options",
      "text": "S3 import accepts CSV, DynamoDB JSON, and Amazon Ion, and supports creating GSIs but not LSIs.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/S3DataImport.HowItWorks.html"
    },
    {
      "id": "deletion-protection",
      "text": "DynamoDB deletion protection, off by default, stops a table from being deleted until an authorized administrator turns the property off.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.Basics.html#WorkingWithTables.Basics.DeletionProtection"
    },
    {
      "id": "pitr-off-default",
      "text": "Point-in-time recovery is off by default and must be enabled for each table before any restore to an earlier second is possible.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/PointInTimeRecovery_Howitworks.html"
    },
    {
      "id": "backup-key-retention",
      "text": "Changing a DynamoDB table to another customer managed key leaves existing on-demand backups under their original key, which must remain usable for restoration.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/encryption.usagenotes.html#encryption.usagenotes.encryptiontypes"
    },
    {
      "id": "inaccessible-key-recovery",
      "text": "After more than seven days without access to a customer managed key, DynamoDB archives the table and creates an on-demand backup for recovery into a new table.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/encryption.howitworks.html#managed-key-customer-managed"
    },
    {
      "id": "cross-account-export",
      "text": "A DynamoDB export to a bucket in another account requires bucket write permissions and the bucket owner account ID in the export request.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/S3DataExport_Requesting.html#S3DataExport_Requesting_Permissions"
    },
    {
      "id": "emr-export",
      "text": "Amazon EMR Hive can export DynamoDB table data to Amazon S3.",
      "source": "https://docs.aws.amazon.com/emr/latest/ReleaseGuide/EMR_Hive_Commands.html#EMR_Hive_Commands_exporting"
    },
    {
      "id": "glue-export",
      "text": "AWS Glue can copy DynamoDB table data to Amazon S3.",
      "source": "https://aws.amazon.com/blogs/big-data/how-to-export-an-amazon-dynamodb-table-to-amazon-s3-using-aws-step-functions-and-aws-glue/"
    },
    {
      "id": "backup-restore-table",
      "text": "Restoring a DynamoDB on-demand backup creates a new table, in the same Region or in another one.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Restore.Tutorial.html"
    },
    {
      "id": "emr-throughput",
      "text": "Hive operations on Amazon EMR that read or write a DynamoDB table use its provisioned throughput.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/EMRforDynamoDB.PerformanceTuning.Throughput.html"
    },
    {
      "id": "aws-backup-extras",
      "text": "With AWS Backup, DynamoDB backups can be copied to another account or Region and moved to cold storage.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/backuprestore_HowItWorksAWS.html"
    }
  ],
  "cards": [
    {
      "id": "dynamodb-004",
      "q": "A bad deployment overwrote DynamoDB items. How should a team recover if PITR was enabled?",
      "a": "Restore a point before the bad writes into a new table. PITR keeps 1 to 35 days, default 35, with per-second recovery points. Cross-Region restore is supported.",
      "facts": [
        "pitr",
        "restore",
        "replica"
      ]
    },
    {
      "id": "dynamodb-006",
      "q": "Does a DynamoDB global table protect from application writes that corrupt data?",
      "a": "No. Those writes replicate. Restore an earlier PITR point or backup into a new table. A restored replica is independent of the original global table.",
      "facts": [
        "writes",
        "restore",
        "replica"
      ],
      "trap": true
    },
    {
      "id": "dynamodb-024",
      "q": "A team needs DynamoDB backup retention beyond the PITR window. Which option fits?",
      "a": "On-demand full table backups, retained until explicitly deleted.",
      "facts": [
        "backup",
        "retention"
      ]
    },
    {
      "id": "dynamodb-025",
      "q": "A DynamoDB table has an accidental overwrite that also reaches its global table replicas. How can the team recover an earlier state?",
      "a": "Restore a point before the overwrite with point-in-time recovery into a new table.",
      "facts": [
        "writes",
        "restore"
      ]
    },
    {
      "id": "dynamodb-026",
      "q": "A team needs a DynamoDB backup retained beyond the point-in-time recovery window. What should it use?",
      "a": "Use an on-demand backup. It is retained until explicitly deleted.",
      "facts": [
        "pitr",
        "backup",
        "retention"
      ]
    },
    {
      "id": "dynamodb-027",
      "q": "Does re-enabling DynamoDB PITR bring back its old recovery window?",
      "a": "No. Disabling and re-enabling PITR resets the beginning of that window.",
      "facts": [
        "reset"
      ],
      "trap": true
    },
    {
      "id": "dynamodb-056",
      "q": "A DynamoDB table was created with default settings. Can it be restored to its state from two hours ago?",
      "a": "No. **PITR is off by default**; enable it first, then restores are possible within its retention window.",
      "trap": true,
      "facts": [
        "pitr-off-default"
      ]
    },
    {
      "id": "dynamodb-082",
      "q": "An Amazon DynamoDB table switches from customer managed key A to key B. Which key must remain available to restore an on-demand backup created before the switch?",
      "a": "Key A. Existing backups keep the key used at creation, so switching the table to key B does not remove their dependency on key A.",
      "facts": [
        "backup-key-retention"
      ]
    },
    {
      "id": "dynamodb-083",
      "q": "A team wants to analyze an Amazon DynamoDB table in Amazon S3 without consuming table read capacity. What can it use?",
      "a": "Export a point within the point-in-time recovery window to Amazon S3. The export consumes no table read capacity.",
      "facts": [
        "export"
      ]
    },
    {
      "id": "dynamodb-093",
      "q": "A DynamoDB table must be recovered to its state before an unwanted change. With point-in-time recovery enabled, how should the operator restore it?",
      "a": "Restore the required point in time into a new table. PITR does not roll back the source table in place.",
      "facts": [
        "restore"
      ]
    },
    {
      "id": "dynamodb-174",
      "q": "Can an on-demand backup of a DynamoDB table be read as files in Amazon S3?",
      "a": "No. A backup can only be restored as a new table.\nAn S3 export writes the table data to a bucket, and it needs point-in-time recovery.",
      "trap": true,
      "facts": [
        "backup-restore-table",
        "export",
        "emr-throughput"
      ]
    },
    {
      "id": "dynamodb-177",
      "q": "A copy of the backups of a DynamoDB table must be kept in another AWS account. Which service does this?",
      "a": "AWS Backup.\nIt copies backups across accounts and Regions, and it can move them to cold storage.",
      "facts": [
        "aws-backup-extras"
      ]
    }
  ],
  "diagrams": [
    {
      "id": "dynamodb-pitr-restore",
      "title": "PITR restores another table",
      "width": 800,
      "height": 180,
      "nodes": [
        {
          "id": "source",
          "label": "Source table",
          "icon": "dynamodb",
          "x": 30,
          "y": 55,
          "w": 210,
          "h": 86,
          "tone": "database"
        },
        {
          "id": "points",
          "label": "Recovery points",
          "icon": "backup",
          "x": 295,
          "y": 55,
          "w": 210,
          "h": 86,
          "tone": "database"
        },
        {
          "id": "target",
          "label": "New table",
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
          "from": "source",
          "to": "points",
          "step": 1
        },
        {
          "from": "points",
          "to": "target",
          "step": 2
        }
      ],
      "steps": [
        "PITR continuously backs up data while enabled.",
        "Choose an earlier point and restore it into a new table."
      ]
    }
  ]
}
---
DynamoDB backups preserve earlier table data for recovery from unwanted writes or deletions. Point-in-time recovery (PITR) keeps continuous recovery points. On-demand backups preserve full table backups for longer retention.

### How it works

1. Enable PITR before an incident and choose the recovery period. Create on-demand backups for long-term retention.
2. After unwanted writes, choose a recovery point before the damage. Global table replication also copies those writes.
3. Restore into a new table, in the source Region or another Region. A restored global table replica is independent of the original global table.
4. For analysis in S3, export a point within the PITR window. To load data from S3, import into a new DynamoDB table.

| Option | Purpose | Capacity or retention |
| --- | --- | --- |
| PITR | Restore an earlier second | 1 to 35 days, default 35 |
| On-demand backup | Long-term full backup | Retained until deleted |
| Export to S3 | Send a PITR point to S3 | No table read capacity |
| Import from S3 | Load a new table | No table write capacity |

Keep the encryption keys needed by retained backups available. If a customer managed key stays inaccessible for more than seven days, DynamoDB archives the table and creates an on-demand backup; recovery creates a new table.

### Exam cues

- If the question says export a DynamoDB table to another account’s S3 bucket, think bucket policy and bucket owner ID, because the export principal needs access to the destination.

- If the question says recover before an accidental overwrite, think PITR into a new table, because replication does not preserve the earlier state.
- If the question says retain a backup beyond 35 days, think on-demand backup, because PITR has a bounded window.
- If the question says analyze data without table read capacity, think PITR-backed S3 export, because export does not consume RCUs, the table's read capacity units.
- If the question says load S3 data without write capacity, think import into a new table, because existing-table import is unsupported.

### Remember

- Changing the table key does not re-encrypt existing on-demand backups. Keep their original keys usable.
- PITR window: 1 to 35 days, default 35, with one-second recovery points.
- The latest restorable point is about five minutes behind the current time.
- Disabling and re-enabling PITR resets its recovery window.
- Export: DynamoDB JSON or Amazon Ion. Import also accepts CSV.
- S3 import supports GSIs, or global secondary indexes, but not LSIs, or local secondary indexes.
- An on-demand backup restores as a new table; it is not a file you can read.

> **Trap:** Restore creates another table. It does not undo writes in place or automatically rejoin a restored replica to its global table.
