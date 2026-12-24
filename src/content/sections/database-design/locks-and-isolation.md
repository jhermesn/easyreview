---
{
  "title": "Locks and isolation",
  "level": "associate",
  "order": 20,
  "facts": [
    {
      "id": "row-modes",
      "text": "PostgreSQL FOR UPDATE is the most restrictive row lock; FOR SHARE lets others share the row while blocking certain writes.",
      "source": "https://aws.amazon.com/blogs/database/troubleshooting-row-lock-contention-in-amazon-aurora-postgresql-part-1-understanding-row-lock-contention-in-postgresql/"
    },
    {
      "id": "nowait-skip",
      "text": "On PostgreSQL, FOR UPDATE NOWAIT fails at once on a locked row, while SKIP LOCKED silently leaves locked rows out of the result.",
      "source": "https://aws.amazon.com/blogs/database/resolve-amazon-aurora-postgresql-lock-contention-with-database-insights-part-2/"
    },
    {
      "id": "mvcc",
      "text": "With multi-version concurrency control in PostgreSQL, reads never block writes and writes never block reads.",
      "source": "https://docs.aws.amazon.com/dms/latest/oracle-to-aurora-postgresql-migration-playbook/chap-oracle-aurora-pg.sql.mvcc.html"
    },
    {
      "id": "deadlock-abort",
      "text": "MySQL detects a deadlock and resolves it by aborting one transaction so the other can finish.",
      "source": "https://docs.aws.amazon.com/dms/latest/oracle-to-aurora-mysql-migration-playbook/chap-oracle-aurora-mysql.sql.mvcc.html"
    },
    {
      "id": "deadlock-avoid",
      "text": "In Aurora MySQL, access data in the same order in every transaction to prevent deadlocks, and avoid long-running transactions, active or idle, that hold locks.",
      "source": "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.BestPractices.FeatureRecommendations.html"
    },
    {
      "id": "idle-timeout",
      "text": "Aurora PostgreSQL idle_in_transaction_session_timeout ends sessions that sit idle inside a transaction, which limits held locks and supports VACUUM.",
      "source": "https://aws.amazon.com/blogs/database/resolve-amazon-aurora-postgresql-lock-contention-with-database-insights-part-2/"
    },
    {
      "id": "table-lock",
      "text": "Redshift LOCK takes a table-level ACCESS EXCLUSIVE lock until its transaction ends, and DDL such as DROP TABLE and TRUNCATE also takes exclusive locks that prevent reads.",
      "source": "https://docs.aws.amazon.com/redshift/latest/dg/r_LOCK.html"
    },
    {
      "id": "isolation",
      "text": "Redshift has SNAPSHOT and SERIALIZABLE isolation, with SNAPSHOT the default for new provisioned clusters and serverless workgroups; SERIALIZABLE prevents problems such as write skew, and violations can return error 1023.",
      "source": "https://docs.aws.amazon.com/redshift/latest/dg/c_serial_isolation.html"
    },
    {
      "id": "lock-diagnosis",
      "text": "Redshift locks tables against concurrent updates; STV_LOCKS shows current updates, STL_TR_CONFLICT logs conflicts and SVV_TRANSACTIONS shows open transactions.",
      "source": "https://docs.aws.amazon.com/redshift/latest/dg/r_STV_LOCKS.html"
    },
    {
      "id": "terminate",
      "text": "PG_TERMINATE_BACKEND ends a Redshift session, which makes its running transactions release their locks and roll back.",
      "source": "https://docs.aws.amazon.com/redshift/latest/dg/PG_TERMINATE_BACKEND.html"
    },
    {
      "id": "version-number",
      "text": "Optimistic locking checks a version number with a condition at write time and suits updates that rarely conflict; DynamoDB fails the write when the version changed.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/BestPractices_OptimisticLocking.html"
    },
    {
      "id": "dsql-occ",
      "text": "Aurora DSQL checks conflicts at commit instead of holding locks and reports them as SQLSTATE 40001, so applications should retry safely.",
      "source": "https://docs.aws.amazon.com/aurora-dsql/latest/userguide/working-with-concurrency-control.html"
    },
    {
      "id": "acid",
      "text": "ACID stands for atomicity (every step completes or none does), consistency (data meets its rules), isolation (concurrent transactions do not interfere) and durability (committed data survives a failure).",
      "source": "https://aws.amazon.com/compare/the-difference-between-acid-and-base-database/"
    },
    {
      "id": "shared-exclusive",
      "text": "In MySQL, several sessions can hold a shared (read) lock on a table at the same time and only read it, while one session holds an exclusive (write) lock and other sessions wait.",
      "source": "https://docs.aws.amazon.com/dms/latest/oracle-to-aurora-mysql-migration-playbook/chap-oracle-aurora-mysql.sql.mvcc.html"
    },
    {
      "id": "row-security",
      "text": "PostgreSQL row level security on Amazon RDS and Aurora attaches policies to a table, and the database engine itself limits the rows that each query returns or changes.",
      "source": "https://aws.amazon.com/blogs/database/multi-tenant-data-isolation-with-postgresql-row-level-security/"
    }
  ],
  "cards": [
    {
      "id": "database-design-007",
      "q": "A Redshift session must block both reads and writes to a table for a short time. Which operation fits?",
      "a": "`LOCK` inside a transaction.\nIt takes ACCESS EXCLUSIVE until the transaction ends.",
      "facts": [
        "table-lock"
      ]
    },
    {
      "id": "database-design-009",
      "q": "Which Amazon Redshift isolation level rejects write skew that snapshot isolation allows, and what may the application see?",
      "a": "SERIALIZABLE. A conflicting transaction can be canceled with error 1023.",
      "facts": [
        "isolation"
      ]
    },
    {
      "id": "database-design-010",
      "q": "A statement on a Redshift table hangs behind another session's open transaction. How is the blocker found and removed?",
      "a": "Find it with `STV_LOCKS` or `SVV_TRANSACTIONS`, then run `PG_TERMINATE_BACKEND`.\nIts transaction rolls back and releases the locks.",
      "facts": [
        "lock-diagnosis",
        "terminate"
      ]
    },
    {
      "id": "database-design-011",
      "q": "An Amazon Aurora DSQL transaction fails with SQLSTATE 40001. What should the application do?",
      "a": "Retry it safely.\nDSQL detects conflicts at commit instead of making transactions wait on locks.",
      "facts": [
        "dsql-occ"
      ]
    },
    {
      "id": "database-design-032",
      "q": "On Aurora PostgreSQL, does a plain `SELECT` wait for another transaction that is updating the same row?",
      "a": "No. With multi-version concurrency control, reads and writes do not block each other.",
      "trap": true,
      "facts": [
        "mvcc"
      ]
    },
    {
      "id": "database-design-033",
      "q": "An Aurora PostgreSQL transaction must read a row and stop others from changing or locking it until commit. Which locking read fits?",
      "a": "`SELECT ... FOR UPDATE`, the most restrictive row lock.\n`FOR SHARE` is the choice when other transactions may share the lock.",
      "facts": [
        "row-modes"
      ]
    },
    {
      "id": "database-design-034",
      "q": "Several Aurora PostgreSQL workers take jobs from one table and must not wait on rows another worker holds. Which clause fits?",
      "a": "`FOR UPDATE SKIP LOCKED`.\nLocked rows are left out. `NOWAIT` would raise an error instead.",
      "facts": [
        "nowait-skip"
      ]
    },
    {
      "id": "database-design-035",
      "q": "Aurora MySQL transactions deadlock while updating the same two tables. What design change prevents it?",
      "a": "Access the tables in the same order in every transaction, and keep transactions short.",
      "facts": [
        "deadlock-avoid"
      ]
    },
    {
      "id": "database-design-036",
      "q": "Aurora PostgreSQL sessions sit idle inside open transactions and block others. Which setting ends them?",
      "a": "`idle_in_transaction_session_timeout`.",
      "facts": [
        "idle-timeout"
      ]
    },
    {
      "id": "database-design-037",
      "q": "Two clients rarely update the same Amazon DynamoDB item, but neither change may be lost. Which pattern fits without locks?",
      "a": "Optimistic locking with a version number and a condition expression.\nA stale write fails and can be retried.",
      "facts": [
        "version-number"
      ]
    },
    {
      "id": "database-design-040",
      "q": "A money transfer in Amazon Aurora debits one account, and the server fails before the credit. Which ACID property prevents a half-finished transfer?",
      "a": "Atomicity: all steps complete or none does.\nDurability is about committed changes that survive a failure.",
      "facts": [
        "acid"
      ]
    },
    {
      "id": "database-design-041",
      "q": "In MySQL on Amazon RDS, can two sessions hold a shared lock on the same table? And an exclusive lock?",
      "a": "Shared: yes, both can read and neither can write.\nExclusive: no. One session holds it and the others wait.",
      "facts": [
        "shared-exclusive"
      ]
    },
    {
      "id": "database-design-042",
      "q": "Users of one Amazon RDS for PostgreSQL table must see only their own rows, without a filter in every application query. Which feature fits?",
      "a": "Row level security policies on the table.\nThe engine applies them to each query, like an automatic WHERE clause.",
      "facts": [
        "row-security"
      ]
    }
  ]
}
---
Locks decide who must wait while a transaction runs. Isolation decides which changes a transaction can see and commit. It is one of the four ACID properties, with atomicity, consistency and durability.

### How it works

1. Plain reads in PostgreSQL use row versions, so they do not wait for writers.
2. A locking read holds selected rows until commit. Choose how strong the lock is and whether to wait.
3. Two transactions that wait on each other are a deadlock. MySQL aborts one, so retry that transaction.
4. Redshift locks tables. An explicit LOCK or DDL can also stop readers.
5. Optimistic control takes no early lock. It checks for a conflict at write or commit time and retries.

| Need | Choice |
|---|---|
| Change selected rows safely | FOR UPDATE |
| Share rows but block certain writes | FOR SHARE |
| Many readers, no writer | Shared lock |
| One session only | Exclusive lock |
| Each user sees only some rows | PostgreSQL row level security |
| Fail instead of waiting | NOWAIT |
| Take any free row | SKIP LOCKED |
| Rare conflicts, no held lock | Version number or Aurora DSQL |

### Exam cues

- If the question says a lock error must return at once, think NOWAIT, because it does not wait.
- If the question says several workers take different rows, think SKIP LOCKED, because it passes over locked rows.
- If the question says deadlocks, think one access order and short transactions, because both reduce circular waits.
- If the question says a transaction must fully complete or leave no change, think atomicity, because partial results are reverted.
- If the question says filter rows per user inside PostgreSQL, think row level security, because the engine applies the policy to every query.
- If the question says Redshift write skew, think SERIALIZABLE, because it cancels violating transactions.

### Remember

- Redshift defaults to SNAPSHOT for new clusters and workgroups.
- Redshift SERIALIZABLE prevents problems such as write skew, and violations can return error 1023.
- Aurora DSQL conflicts return SQLSTATE 40001.
- An idle open transaction can hold locks.

> **Trap:** Redshift readers can see a committed snapshot during an update, but an explicit LOCK makes them wait.

> **Trap:** Aurora DSQL does not queue conflicting transactions behind row locks. The application must retry.
