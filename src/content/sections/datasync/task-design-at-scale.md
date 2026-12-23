---
title: Task design for large transfers
level: professional
order: 20
facts:
  - id: modes
    text: "Enhanced mode tasks handle virtually unlimited objects and list, prepare, transfer and verify in parallel; Basic mode is sequential with item quotas, and a task's mode cannot change after creation."
    source: https://docs.aws.amazon.com/datasync/latest/userguide/choosing-task-mode.html
  - id: basic-quota
    text: "A Basic mode task execution is limited to 50 million items between AWS and on-premises or other storage, and 25 million between AWS services; include and exclude filters can split a dataset across tasks."
    source: https://docs.aws.amazon.com/datasync/latest/userguide/datasync-limits.html
  - id: agent-memory
    text: "A Basic mode agent needs 64 GB of RAM for more than 20 million files, objects or directories."
    source: https://docs.aws.amazon.com/datasync/latest/userguide/agent-requirements.html
  - id: agents-no-ha
    text: "Several agents on one location can raise speed but give no high availability: all of them must be online to start the task."
    source: https://docs.aws.amazon.com/datasync/latest/userguide/do-i-need-datasync-agent.html
  - id: verify
    text: "Verifying only transferred data is recommended, including for Glacier Flexible Retrieval and Deep Archive; verifying all data is not available in Enhanced mode or with those classes."
    source: https://docs.aws.amazon.com/datasync/latest/userguide/configure-data-verification-options.html
  - id: bandwidth
    text: "A bandwidth limit can be changed while a task execution is running or queued, and takes effect within 60 seconds."
    source: https://docs.aws.amazon.com/datasync/latest/userguide/configure-bandwidth.html
  - id: schedule
    text: "A scheduled DataSync task cannot run more often than once an hour."
    source: https://docs.aws.amazon.com/datasync/latest/userguide/task-scheduling.html
  - id: deleted-files
    text: "The keep deleted files option decides whether destination files that no longer exist in the source are kept or deleted."
    source: https://docs.aws.amazon.com/datasync/latest/userguide/configure-metadata.html
  - id: cross-account
    text: "For an S3 transfer into another account, a DataSync role in the source account is allowed by the destination bucket policy, and ACLs are turned off on the destination bucket."
    source: https://docs.aws.amazon.com/datasync/latest/userguide/tutorial_s3-s3-cross-account-transfer.html
  - id: kms
    text: "With a customer managed KMS key on the bucket, the key policy must include the IAM role that DataSync uses."
    source: https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html
  - id: cold-charges
    text: "Objects in cold S3 storage classes can incur extra charges when DataSync overwrites or deletes them."
    source: https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html
  - id: metadata
    text: "Which metadata DataSync can preserve depends on the storage systems involved and whether they use a similar metadata structure."
    source: https://docs.aws.amazon.com/datasync/latest/userguide/configure-metadata.html
cards:
  - id: datasync-009
    q: "An AWS DataSync task must copy a file tree far beyond the Basic mode item quota. Which task mode avoids splitting it?"
    a: "**Enhanced mode**.\nIt handles virtually unlimited objects and works in parallel."
    facts: [modes]
  - id: datasync-010
    q: "A team wants to switch an existing AWS DataSync Basic mode task to Enhanced mode. Can it edit the task?"
    a: "No. The mode is fixed at creation.\nCreate a new task."
    trap: true
    facts: [modes]
  - id: datasync-011
    q: "An AWS DataSync Basic mode task exceeds its item quota on a large NFS tree. Without a quota increase, how can the copy be organized?"
    a: "Split it into several tasks by folder with **include filters**, each listing fewer items."
    facts: [basic-quota]
  - id: datasync-012
    q: "A team assigns two DataSync agents to one NFS location so the task keeps running if one fails. Does that work?"
    a: "No. All assigned agents must be online to start the task.\nExtra agents help speed, not availability."
    trap: true
    facts: [agents-no-ha]
  - id: datasync-013
    q: "A DataSync task writes straight into S3 Glacier Deep Archive. Which verification setting fits?"
    a: "**Verify only transferred data**.\nVerifying all data is not available for that class."
    facts: [verify]
  - id: datasync-014
    q: "A running AWS DataSync transfer saturates the office link during working hours. Must the task be stopped to slow it?"
    a: "No. Change the bandwidth limit on the running execution.\nIt applies within 60 seconds."
    facts: [bandwidth]
  - id: datasync-015
    q: "Files must reach Amazon S3 within five minutes of being written on premises. Is a scheduled DataSync task enough?"
    a: "No. The shortest schedule is one hour.\nLook for a design that writes through, not a periodic copy."
    trap: true
    facts: [schedule]
  - id: datasync-016
    q: "After repeated AWS DataSync runs, the destination must be an exact mirror, including removals. Which setting matters?"
    a: "Turn **keep deleted files** off.\nThe task then removes destination files missing from the source."
    facts: [deleted-files]
  - id: datasync-017
    q: "An AWS DataSync task copies objects into an S3 bucket owned by another account. What must the destination account configure?"
    a: "A bucket policy allowing the source account's DataSync role, with ACLs disabled.\nA customer managed KMS key also needs that role in its key policy."
    facts: [cross-account, kms]
  - id: datasync-018
    q: "A recurring DataSync task overwrites many changing files that it stores in an S3 cold storage class. What cost can surprise the team?"
    a: "Extra charges for overwriting and deleting objects in that class.\nKeep changing data in a warmer class."
    facts: [cold-charges]
---
A small DataSync job is one task with default options. A large migration needs decisions on mode, partitioning, verification, bandwidth and what happens to deletions, before the first run.

### How it works

1. Pick the task mode, which cannot change later.
2. Split very large trees into several tasks with filters.
3. Run a first full copy, then repeat to carry over changes.
4. Stop writes at the source, run a last time, check the result and move users.

| Decision | Choice |
|---|---|
| Huge object counts | Enhanced mode, or several Basic mode tasks |
| Archive destination | Verify only transferred data |
| Final Basic mode check of a whole dataset | Verify all data |
| Busy link in office hours | Bandwidth limit |
| Exact mirror | Delete files removed at the source |

Which owners, permissions and times survive depends on the two storage systems. Check the pair before the first run.

### Exam cues

- If the question says tens of millions of files, think Enhanced mode or filtered tasks, because Basic mode has item quotas.
- If the question says more speed from on premises, think more agents or tasks split by folder, because one dataset can be worked in parts.
- If the question says copy to another account's bucket, think source role, destination bucket policy and key policy, because both sides must allow it.

### Remember

- Basic quotas: 50 million items hybrid, 25 million between AWS services.
- Basic agent over 20 million files: 64 GB of RAM.
- Schedule: at least one hour apart.
- Bandwidth changes apply within 60 seconds.

> **Trap:** More agents are not a failover pair. One offline agent stops the task from starting.
