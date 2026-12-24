---
title: "Upserts, procedures and table maintenance"
level: associate
order: 930
facts:
  - id: source-unique
    text: "MERGE updates or deletes matching target rows and inserts the others; a target row cannot match several source rows, so deduplicate the source, and distribution keys on the join columns can help a large merge."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_MERGE.html
  - id: remove-duplicates
    text: "MERGE REMOVE DUPLICATES needs matching column count and order with compatible types; it removes matching target duplicates but leaves unmatched target duplicates."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_MERGE.html
  - id: replace
    text: "When replacing whole rows from a compatible staging table, deleting matching rows and inserting replacements is an alternative merge method."
    source: https://docs.aws.amazon.com/redshift/latest/dg/t_updating-inserting-using-staging-tables-.html
  - id: procedure
    text: "Redshift stored procedures use PL/pgSQL to combine SQL queries and procedural logic in a reusable database routine."
    source: https://docs.aws.amazon.com/redshift/latest/dg/stored-procedure-overview.html
  - id: udf
    text: "Scalar SQL UDFs reuse SQL expressions; Lambda UDFs invoke functions outside the database and can use languages supported by Lambda."
    source: https://docs.aws.amazon.com/redshift/latest/dg/user-defined-functions.html
  - id: python-end
    text: "As of December 2026, the documented end of support for Redshift Python UDFs is June 30, 2026, with enforcement phased in; Lambda UDFs support Python 3."
    source: https://docs.aws.amazon.com/redshift/latest/dg/udf-python-language-support.html
  - id: vacuum-modes
    text: "Redshift sorts and runs VACUUM DELETE in the background; by hand, FULL sorts and reclaims space, SORT ONLY sorts, DELETE ONLY reclaims, REINDEX analyzes interleaved keys first, and the default sort threshold is 95 percent."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_VACUUM_command.html
  - id: analyze
    text: "ANALYZE refreshes planner statistics; automatic analyze is on by default and runs in the background."
    source: https://docs.aws.amazon.com/redshift/latest/dg/t_Analyzing_tables.html
  - id: truncate
    text: "TRUNCATE removes all rows efficiently without subsequent VACUUM or ANALYZE, commits its transaction and cannot be rolled back."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_TRUNCATE.html
  - id: proc-security
    text: "A stored procedure runs with the invoking user's privileges by default (SECURITY INVOKER); SECURITY DEFINER runs it with the owner's privileges, and EXECUTE on such procedures should go to specific users, not PUBLIC."
    source: https://docs.aws.amazon.com/redshift/latest/dg/stored-procedure-security-and-privileges.html
  - id: deep-copy
    text: "A deep copy recreates a table and repopulates it with a bulk insert that sorts it, and is much faster than VACUUM when a large region is unsorted; concurrent updates need separate tracking."
    source: https://docs.aws.amazon.com/redshift/latest/dg/performing-a-deep-copy.html
  - id: time-series
    text: "With a fixed retention period, one table per time range lets old data be removed with DROP TABLE, much faster than a large DELETE and with no later VACUUM; a UNION ALL view can hide the split."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-time-series-tables.html
  - id: lambda-reach
    text: "A Lambda UDF lets a Redshift query reach network resources and third-party components outside the warehouse."
    source: https://docs.aws.amazon.com/redshift/latest/dg/user-defined-functions.html
  - id: lambda-charges
    text: "Lambda UDFs add no charge in Redshift itself but can add charges from the Lambda service, based on requests and run time."
    source: https://docs.aws.amazon.com/redshift/latest/dg/udf-creating-a-lambda-sql-udf.html
  - id: external-function
    text: "CREATE EXTERNAL FUNCTION registers a Lambda UDF with the name of the Lambda function and an IAM role that Redshift assumes; the role needs permission to invoke the function."
    source: https://docs.aws.amazon.com/redshift/latest/dg/udf-creating-a-lambda-sql-udf.html
cards:
  - id: redshift-036
    q: "An Amazon Redshift MERGE fails because several staged rows match one target row. What should change?"
    a: "Deduplicate the staging source by the match key before merging."
    facts: [source-unique]
  - id: redshift-037
    q: "Will Amazon Redshift MERGE REMOVE DUPLICATES clean every duplicate in the target table?"
    a: "No. It removes matching target duplicates; unmatched duplicates remain. Source and target must also have compatible columns in the same order."
    facts: [remove-duplicates]
    trap: true
  - id: redshift-038
    q: "A large Amazon Redshift staging table feeds MERGE. Which layout choice can reduce join movement?"
    a: "Use the join columns as distribution keys on source and target."
    facts: [source-unique]
  - id: redshift-039
    q: "Which Amazon Redshift feature packages several SQL queries with procedural logic?"
    a: "A PL/pgSQL stored procedure. A scalar SQL UDF is for reusable expressions."
    facts: [procedure, udf]
  - id: redshift-040
    q: "In December 2026, which Amazon Redshift UDF option supports Python 3?"
    a: "A Lambda UDF. Redshift Python UDF support ended June 30, 2026, with phased enforcement documented."
    facts: [python-end]
  - id: redshift-041
    q: "Which Amazon Redshift maintenance operation reclaims space from deleted rows without sorting?"
    a: "VACUUM DELETE ONLY. Background deletion cleanup normally reduces the need to run it manually."
    facts: [vacuum-modes]
  - id: redshift-042
    q: "An Amazon Redshift planner needs updated table statistics after data changes. Should VACUUM replace ANALYZE?"
    a: "No. Run ANALYZE to refresh planner statistics; VACUUM handles physical sorting and deleted-row cleanup."
    facts: [analyze, vacuum-modes]
    trap: true
  - id: redshift-043
    q: "Can an Amazon Redshift TRUNCATE inside a transaction be undone by ROLLBACK?"
    a: "No. TRUNCATE commits the transaction, including other work in it."
    facts: [truncate]
    trap: true
  - id: redshift-119
    q: "An Amazon Redshift user must run a procedure that changes a table the user cannot access directly. What setting allows this?"
    a: "`SECURITY DEFINER`, which runs with the owner's privileges. The default is `SECURITY INVOKER`.\nGrant EXECUTE only to the users who need it."
    facts: [proc-security]
  - id: redshift-120
    q: "A large Amazon Redshift table is badly unsorted and writes to it can be paused. What can be much faster than VACUUM?"
    a: "A deep copy: build a new table with a bulk insert, which sorts the rows."
    facts: [deep-copy]
  - id: redshift-196
    q: "An Amazon Redshift query must call an external tokenization service for each value. Which kind of UDF can do it?"
    a: "A **Lambda UDF**. It runs outside the database and can reach network resources, which a SQL UDF cannot.\nLambda charges may apply."
    facts: [lambda-reach, lambda-charges, udf]
  - id: redshift-197
    q: "What does Amazon Redshift need to run an AWS Lambda function from SQL?"
    a: "`CREATE EXTERNAL FUNCTION`, with the function name and an IAM role that Redshift can assume.\nThe role must allow invoking the function."
    facts: [external-function]
---
Amazon Redshift upserts combine staged changes with existing rows. Maintenance then addresses physical cleanup and planner statistics, which are separate tasks.

### How it works

1. Load changes into a staging table, make the source unambiguous by match key, and MERGE into the target.
2. Use REMOVE DUPLICATES only when column layouts fit and its handling of target duplicates is intended.
3. Package multi-statement logic in a stored procedure or reusable scalar expressions in UDFs. Choose whose privileges a procedure uses.
4. Rebuild a badly unsorted table with a deep copy, and expire time-ranged data by dropping whole tables.
5. Inspect cleanup and statistics needs after large changes. Choose a VACUUM mode for physical work and ANALYZE for planner statistics.

| Operation | Purpose | Does not replace |
| --- | --- | --- |
| VACUUM | Physical sorting and cleanup | Planner statistics refresh |
| ANALYZE | Planner statistics refresh | Deleted-row cleanup |
| TRUNCATE | Remove all rows and commit | A reversible row delete |

### Exam cues

- If the question says several source rows match one target row, think source deduplication, because MERGE cannot update that target ambiguously.
- If the question says delete every row quickly, think TRUNCATE, because it avoids row scanning and commits immediately.
- If the question says SQL in Redshift must call an external service or custom code, think a Lambda UDF, because it runs outside the database.

### Remember

- VACUUM normally skips sorting at its 95 percent sorted threshold.
- Procedures default to SECURITY INVOKER.
- Automatic analyze is on by default.
- Dropping a time-series table avoids a large DELETE and VACUUM.
- Python UDF support ended June 30, 2026; enforcement is phased.
- TRUNCATE cannot be rolled back.
- CREATE EXTERNAL FUNCTION needs a role that can invoke the Lambda function.

> **Trap:** REMOVE DUPLICATES describes target duplicate handling; it is not a general source deduplication step.
