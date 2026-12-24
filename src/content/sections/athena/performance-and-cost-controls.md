---
title: Performance and cost controls
level: associate
order: 60
facts:
  - id: reuse-match
    text: "Result reuse returns a stored result for a matching query in the same workgroup, without checking source changes, until a maximum age (60 minutes by default, up to seven days) expires; catalog, database, result settings and access must also match."
    source: https://docs.aws.amazon.com/athena/latest/ug/reusing-query-results.html
  - id: reuse-exclusions
    text: Result reuse requires results in S3 and excludes managed query results, federated catalogs, external Hive metastores and tables with fine-grained access controls.
    source: https://docs.aws.amazon.com/athena/latest/ug/reusing-query-results.html
  - id: reserved-capacity
    text: Capacity reservations allocate dedicated Athena DPUs to assigned workgroups, giving workload isolation and predictable costs; their queries do not consume the account's DDL and DML query quotas.
    source: https://docs.aws.amazon.com/athena/latest/ug/capacity-management.html
  - id: capacity-queue
    text: Queries submitted to busy reserved Athena capacity wait until capacity is available; adding capacity controls supported query concurrency.
    source: https://docs.aws.amazon.com/athena/latest/ug/capacity-management.html
  - id: query-cap
    text: "A per-query scan limit cancels a query that exceeds it (still charged), while a workgroup data usage threshold only triggers a CloudWatch and SNS alert."
    source: https://docs.aws.amazon.com/athena/latest/ug/workgroups-setting-control-limits-cloudwatch.html
  - id: optimizer-statistics
    text: Column statistics in the Glue Data Catalog give Athena value-distribution information for choosing query execution plans.
    source: https://docs.aws.amazon.com/glue/latest/dg/column-statistics.html
  - id: hash-join
    text: For equality hash joins, Athena recommends the larger relation on the left and the smaller build relation on the right; excessive build size or skew can exhaust memory.
    source: https://docs.aws.amazon.com/athena/latest/ug/performance-tuning-query-optimization-techniques.html
  - id: top-n
    text: ORDER BY with LIMIT lets Athena use dedicated top-N operations; unnecessary sorting and large window functions increase resource use.
    source: https://docs.aws.amazon.com/athena/latest/ug/performance-tuning-query-optimization-techniques.html
  - id: parameters
    text: Athena parameterized queries help prevent SQL injection; execution parameters are supplied in one step, while workgroup-specific prepared statements use PREPARE then EXECUTE.
    source: https://docs.aws.amazon.com/athena/latest/ug/querying-with-prepared-statements.html
  - id: materialize
    text: Repeated joins and aggregations can be materialized with CTAS or Glue ETL to reduce repeated work, but the derived table must be kept current.
    source: https://docs.aws.amazon.com/athena/latest/ug/performance-tuning-query-optimization-techniques.html
  - id: bucketing
    text: "Bucketing hashes records into files so that a filter on the bucketed value reads only matching files; it suits high-cardinality, evenly distributed columns often queried by value, and Athena cannot INSERT INTO bucketed tables."
    source: https://docs.aws.amazon.com/athena/latest/ug/ctas-partitioning-and-bucketing-what-is-bucketing.html
  - id: account-quota
    text: "Athena query quotas are shared by all workgroups in an account and count running plus queued queries; exceeding the active DML quota returns TooManyRequestsException."
    source: https://docs.aws.amazon.com/athena/latest/ug/service-limits.html
  - id: scan-price
    text: "With per TB scanned pricing, Athena engine version 3 bills the bytes each query scans, rounded up to the next megabyte, with a 10 MB minimum per query."
    source: https://aws.amazon.com/athena/pricing/
  - id: free-statements
    text: "Per TB scanned pricing does not charge for failed queries or for DDL statements such as CREATE, ALTER and DROP TABLE; a canceled query is billed for the data scanned until then."
    source: https://aws.amazon.com/athena/pricing/
  - id: limit-count
    text: "An Athena workgroup has only one per-query limit but can have several workgroup-wide limits, each a threshold on the data scanned per hour or per day."
    source: https://docs.aws.amazon.com/athena/latest/ug/workgroups-setting-control-limits-cloudwatch.html
  - id: cross-region
    text: "Athena can query S3 data in another Region, but S3 data transfer charges apply and one query can transfer more data than the dataset holds."
    source: https://docs.aws.amazon.com/athena/latest/ug/querying-across-regions.html
cards:
  - id: athena-054
    q: An Athena dashboard repeats the same eligible query in one workgroup and tolerates a short freshness delay. Which feature avoids executing it again?
    a: Query result reuse with a maximum age that matches the report's freshness requirement.
    facts: [reuse-match]
  - id: athena-055
    q: An Athena source changes five minutes after a query, but result reuse allows results up to one hour old. Must the next query reflect the change?
    a: No. Athena can reuse the old result without checking source changes until the configured age expires.
    trap: true
    facts: [reuse-match]
  - id: athena-057
    q: An Athena reporting workload needs dedicated processing capacity separated from other queries. What should be assigned to its workgroup?
    a: A capacity reservation with suitable DPUs. Its queries use reserved capacity and do not consume the account's DDL and DML query quotas.
    facts: [reserved-capacity]
  - id: athena-058
    q: Queries queue in an Athena workgroup whose reserved capacity is busy. Does a reservation guarantee that every new query starts immediately?
    a: No. Queries wait for available capacity. Add capacity or reduce simultaneous submissions to relieve demand.
    trap: true
    facts: [capacity-queue]
  - id: athena-059
    q: An Athena team wants an oversized query canceled and an alert for aggregate daily usage. Which controls serve each purpose?
    a: A per-query scan limit cancels the oversized query; a workgroup usage threshold provides the aggregate alert. Cancellation still incurs query charges.
    facts: [query-cap]
  - id: athena-060
    q: An Athena equality join fails because its right-hand build table is too large or skewed. What should be changed?
    a: Put the smaller relation on the right and reduce its size. If it still cannot fit, join subsets in separate queries.
    facts: [hash-join]
  - id: athena-061
    q: An Athena query needs only the ten highest totals. Which SQL shape avoids requesting a full sorted result?
    a: ORDER BY with LIMIT 10. Athena recognizes this as a top-N operation.
    facts: [top-n]
  - id: athena-062
    q: An Athena application repeats a query with user-provided values. How can it parameterize execution, and where are prepared statements scoped?
    a: Use execution parameters or PREPARE followed by EXECUTE. Prepared statements belong to a workgroup; parameterization helps prevent SQL injection.
    facts: [parameters]
  - id: athena-063
    q: Multiple Athena reports repeatedly run the same expensive joins and aggregates. What reusable data preparation can reduce that work?
    a: Materialize the shared query with CTAS or Glue ETL, then query the derived table and keep it current.
    facts: [materialize]
  - id: athena-076
    q: "Athena queries look up single customers by ID inside daily partitions. The ID has millions of evenly spread values. Which layout reduces files read?"
    a: "Bucket by customer ID. Bucketing suits high-cardinality, evenly spread columns, and Athena reads only the files of the matching bucket."
    facts: [bucketing]
  - id: athena-093
    q: "An Amazon Athena query fails with a syntax error, and another is canceled halfway. Which one is billed under per TB scanned pricing?"
    a: "Only the **canceled** one, for the data scanned until then. Failed queries and DDL statements are free."
    trap: true
    facts: [free-statements]
  - id: athena-094
    q: "A team wants one alert on the data its Amazon Athena queries scan each hour, another on the daily total, and a hard stop for any oversized query. Can one workgroup hold all three limits?"
    a: "Yes. It can have several workgroup-wide limits per hour or day, plus **one** per-query limit."
    facts: [limit-count]
  - id: athena-095
    q: "Amazon Athena in one Region queries a large dataset in a bucket of another Region every day. What drives the cost up, and what fixes it?"
    a: "S3 **data transfer** between Regions, which can exceed the size of the dataset. Run the queries in the Region of the data."
    facts: [cross-region]
---
Athena performance depends on the work each query performs and the capacity available to perform it. Distinguish repeated execution, memory pressure and capacity waits before choosing a control.

### How it works

1. For identical eligible queries, enable result reuse and set an acceptable maximum age. Athena checks the workgroup and execution context before returning the stored result.
2. Match freshness to the report. Reuse does not check for source changes before expiry, and it excludes managed query results and federated catalogs.
3. Assign critical workgroups to reserved Data Processing Units, or DPUs, which represent query processing capacity. Busy reservations still queue new queries.
4. Use per-query scan limits to cancel oversized queries and workgroup usage thresholds for aggregate alerts.
5. Generate Glue column statistics for optimizer planning. Keep equality-join build inputs small, avoid unnecessary sorting and use ORDER BY with LIMIT for top-N results.
6. Inside partitions, bucket a high-cardinality, evenly spread column that queries filter by value. INSERT INTO cannot add to bucketed tables.
7. Materialize common joins or aggregations when many queries repeat them. Keep the derived table current, and parameterize application values rather than constructing query text from them.

| Symptom | Response | Limitation |
|---|---|---|
| Lookups by a high-cardinality key | Bucketing | No INSERT INTO |
| Identical queries repeat | Result reuse | Results can be stale |
| Important workload needs isolation | Capacity reservation | Busy capacity still queues queries |
| One query scans too much | Per-query limit | Canceled queries still incur charges |
| Aggregate scan volume crosses a threshold | Workgroup alert | No automatic cancellation |
| Hash join exhausts memory | Reduce build input or split the join | Skew can overload one node |
| Many reports repeat expensive joins | Materialized derived table | Requires refresh |

### Exam cues

- If the question says repeated dashboard query with tolerated staleness, think result reuse, because it bypasses execution for eligible matches.
- If the question says aggregate scan budget must stop queries, think separate enforcement, because a workgroup usage threshold only alerts automatically.
- If the question says dedicated query compute, think a capacity reservation, because it assigns DPUs to selected workgroups.
- If the question says a large equality join exhausts resources, think smaller right-hand build input, because it must fit across worker memory and can suffer from skew.
- If the question says a full sort returns only a few rows, think ORDER BY with LIMIT, because Athena has dedicated top-N operations.
- If the question says Athena costs include unexpected data transfer, think a bucket in another Region, because cross-Region queries pay S3 transfer.

### Remember

- Result reuse stays within one workgroup.
- Query quotas are account-wide across workgroups and include queued queries; too many raises TooManyRequestsException.
- Reuse age defaults to 60 minutes and can be set up to seven days.
- Prepared statements are workgroup specific.
- Column statistics inform execution plans.
- Large window functions can exhaust memory; reduce their scope.
- Per TB scanned: 10 MB minimum per query. DDL and failed queries are free.
- One per-query limit per workgroup, several workgroup-wide limits.

> **Trap:** Reserving capacity does not remove waits when that capacity is already occupied.

> **Trap:** Reusing query text with different parameters and reusing a stored query result solve different problems. Prepared statements parameterize execution; result reuse bypasses an eligible execution.
