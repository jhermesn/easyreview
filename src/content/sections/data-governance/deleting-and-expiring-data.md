---
title: Deleting and expiring data
level: associate
order: 40
facts:
  - id: lifecycle-scope
    text: S3 Lifecycle expiration rules delete eligible objects and apply to matching existing objects as well as later uploads.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html
  - id: version-delete
    text: Deleting a key without a version ID in a versioned S3 bucket adds a delete marker; permanently deleting a particular stored version requires its version ID.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjects.html
  - id: expiration-events
    text: S3 Lifecycle notifications distinguish permanent object or version deletion from creation of a delete marker.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjects.html
  - id: replica-retention
    text: S3 does not replicate a version-specific deletion to destination buckets, and source Lifecycle actions do not apply the same cleanup to replicas.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-what-is-isnot-replicated.html
  - id: iceberg-deletes
    text: Athena Iceberg DELETE creates a new snapshot and uses positional delete files through merge-on-read; older snapshots remain available for time travel.
    source: https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg-updating-iceberg-table-data.html
  - id: snapshot-retention
    text: Glue's Iceberg retention optimizer expires old snapshots and deletes files unique to them that no retained snapshot references.
    source: https://docs.aws.amazon.com/glue/latest/dg/snapshot-retention-management.html
  - id: iceberg-maintenance
    text: Athena OPTIMIZE compacts Iceberg data and delete files; VACUUM expires snapshots and removes orphan files according to retention settings.
    source: https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg-data-optimization.html
  - id: warehouse-cleanup
    text: Redshift marks deleted rows and automatically performs VACUUM DELETE in the background, scheduling it for lighter load and pausing during heavier load.
    source: https://docs.aws.amazon.com/redshift/latest/dg/t_Reclaiming_storage_space202.html
  - id: ttl-streams
    text: DynamoDB Streams can feed an archive of TTL-deleted items; for global tables the TTL service identity appears in the deletion Region's stream but not in replicated deletes elsewhere.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/time-to-live-ttl-streams.html
  - id: batch-handler
    text: S3 Batch Operations invokes Lambda for objects listed in a manifest, including version information; its functions must accept tasks and return results rather than use an ordinary S3 event handler unchanged.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/batch-ops-invoke-lambda.html
  - id: key-deletion
    text: Customer managed KMS key deletion has a scheduled waiting period of 7 to 30 days, defaulting to 30; pending deletion blocks KMS cryptographic operations but may not immediately affect existing data keys.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/deleting-keys.html
  - id: locked-versions
    text: S3 Object Lock compliance retention prevents deletion of a protected version during retention, and an independent legal hold continues until explicitly removed.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html
cards:
  - id: data-governance-025
    q: An Athena Iceberg DELETE removes a person's row from current queries, but time-travel queries still return it. What remains to be addressed?
    a: Retained snapshots. Apply snapshot expiration and eligible file cleanup according to the retention policy.
    facts: [iceberg-deletes, snapshot-retention, iceberg-maintenance]
  - id: data-governance-026
    q: A Glue Iceberg retention optimizer expires an old snapshot. Can it delete a data file still referenced by a retained snapshot?
    a: No. Cleanup deletes files that are no longer referenced and are unique to expired snapshots.
    trap: true
    facts: [snapshot-retention]
  - id: data-governance-028
    q: An Amazon Redshift DELETE has completed during heavy cluster load, but deleted rows still occupy space. Must every DELETE be followed by a manual vacuum?
    a: No. Redshift runs background VACUUM DELETE and schedules it around load; manual vacuum can be used when needed.
    trap: true
    facts: [warehouse-cleanup]
  - id: data-governance-030
    q: An S3 Batch Operations cleanup job needs a Lambda function. Can it use an ordinary S3 object-event handler without adapting its contract?
    a: No. Batch Operations requires the function to accept batch tasks and return task results.
    trap: true
    facts: [batch-handler]
  - id: data-governance-031
    q: An S3 Lifecycle cleanup audit must distinguish permanent removal from hiding an object's current version. Which notifications separate those outcomes?
    a: LifecycleExpiration Delete reports object or version deletion; LifecycleExpiration DeleteMarkerCreated reports creation of a delete marker.
    facts: [expiration-events, version-delete]
  - id: data-governance-032
    q: An S3 erasure job permanently deletes source versions and finishes successfully. Why should its scope still include replica buckets?
    a: Version-specific deletions are not replicated. Replicas need their own cleanup, and source Lifecycle actions do not clean them up automatically.
    facts: [replica-retention]
---
Deletion has different meanings across analytics stores. A row can disappear from current queries while snapshots still retain it, and a file can disappear from a listing while a version or replica remains. Define completion against the retained copies as well as the active dataset.

### How it works

1. Match cleanup to the storage model. S3 Lifecycle handles object expiration; Athena Iceberg DELETE handles selected rows; Redshift separates row deletion from vacuum cleanup.
2. For versioned S3 data, identify the stored versions that must be removed. A key-only delete adds a marker. Inspect replica destinations separately.
3. For Iceberg, account for snapshots after the row delete. Use Glue retention optimization or Athena VACUUM for eligible historical files. Use OPTIMIZE for compaction.
4. Check downstream retention paths. A DynamoDB Streams consumer can archive an item after TTL deletes it from the table.
5. Respect Object Lock retention and legal holds before declaring a protected version deleted. Use Lifecycle notifications or batch task results to inspect what the cleanup actually did.

| Store or retained copy | Action | Remaining check |
|---|---|---|
| S3 objects | Lifecycle expiration or explicit deletion | Stored versions and replica destinations |
| Iceberg rows | Athena DELETE | Retained snapshots and their referenced files |
| Iceberg file layout | OPTIMIZE | Compaction is separate from history expiration |
| Redshift rows | DELETE and vacuum cleanup | Background cleanup depends on cluster load |
| TTL-deleted DynamoDB items | Table deletion with stream processing | An archive consumer can preserve another copy |

Deleting a shared KMS key has a different scope from deleting a selected row. Its scheduled waiting period is 7 to 30 days, with a default of 30. Pending deletion prevents KMS cryptographic operations, but existing data keys can delay the effect on applications. Treat key lifecycle separately from evidence that particular records were removed.

### Exam cues

- If the question says an Iceberg row remains visible through time travel, think retained snapshots, because DELETE produces a new snapshot without expiring old ones.
- If the question says remove Iceberg history, think snapshot retention or VACUUM, because OPTIMIZE addresses file compaction.
- If the question says source S3 versions were deleted but replicas remain, think destination cleanup, because permanent version deletions are not replicated.
- If the question says TTL removed an item but an archive still has it, think Streams consumers, because TTL deletion can feed an archive workflow.

### Remember

- Lifecycle rules can affect matching objects that already exist.
- A delete marker does not prove permanent version deletion.
- Iceberg cleanup preserves files still referenced by retained snapshots.
- Redshift can run VACUUM DELETE automatically.
- A legal hold continues independently of the retention period.

> **Trap:** A successful current-state deletion does not establish that historical snapshots, archived items or replicas are gone.

> **Trap:** Scheduling KMS key deletion does not prove that every consumer immediately lost access to data it already decrypted.
