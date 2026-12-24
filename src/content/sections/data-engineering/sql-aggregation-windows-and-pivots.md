---
title: SQL aggregation, window functions and pivots
level: associate
order: 60
facts:
  - id: grouping
    text: "Athena WHERE filters rows before GROUP BY and HAVING filters groups; selected expressions must be grouped or aggregated, and GROUPING SETS, CUBE and ROLLUP produce subtotals in one query."
    source: https://docs.aws.amazon.com/athena/latest/ug/select.html
  - id: windows
    text: "Redshift window functions keep every row and add results with OVER and PARTITION BY; when the ORDER BY has ties, results can differ between runs unless more columns make the order unique."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c_Window_functions.html
  - id: rotate
    text: "Redshift PIVOT turns row values into aggregated columns and UNPIVOT turns columns into rows, skipping nulls unless INCLUDE NULLS is set."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_FROM_clause-pivot-unpivot-examples.html
  - id: hash-join
    text: "For Athena equality joins, put the larger table on the left and the smaller, in-memory build table on the right; also select only the columns needed instead of SELECT *."
    source: https://docs.aws.amazon.com/athena/latest/ug/performance-tuning-query-optimization-techniques.html
  - id: approximate
    text: "Athena approx_distinct is faster and lighter than exact distinct counting, and ORDER BY with LIMIT runs as a dedicated top-N operation."
    source: https://docs.aws.amazon.com/athena/latest/ug/performance-tuning-query-optimization-techniques.html
  - id: unnest
    text: "Athena UNNEST expands arrays or maps into a relation; multiple arguments expand in parallel with null padding for shorter inputs."
    source: https://docs.aws.amazon.com/athena/latest/ug/select.html
  - id: frames
    text: "A Redshift ROWS frame counts physical rows, so 6 PRECEDING to CURRENT ROW covers at most seven rows rather than seven dates, and UNBOUNDED PRECEDING gives a running total."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c_Window_functions.html
  - id: count-nulls
    text: "Redshift COUNT(*) counts every row, while COUNT of an expression counts only rows where it is not null."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_COUNT.html
  - id: dense-rank
    text: "Redshift DENSE_RANK gives tied rows the same rank with no gap after them, whereas RANK leaves a gap."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_WF_DENSE_RANK.html
  - id: row-number
    text: "Redshift ROW_NUMBER gives rows with equal ordering values different numbers, nondeterministically when the order is not unique."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_WF_ROW_NUMBER.html
  - id: lag
    text: "Redshift LAG returns a value from a row at a given offset before the current row in the partition."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_WF_LAG.html
  - id: explain
    text: "Athena EXPLAIN shows a query plan without scanning data; EXPLAIN ANALYZE runs the query, reports the cost and rows of each operation and is charged for the scan."
    source: https://docs.aws.amazon.com/athena/latest/ug/athena-explain-statement.html
  - id: case-aggregate
    text: "A Redshift CASE expression gives the result of its first true condition, or null when no condition is true and there is no ELSE."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_CASE_function.html
  - id: case-one-pass
    text: "For complex aggregations in Redshift, AWS recommends a CASE expression over selecting from the same table several times."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c_designing-queries-best-practices.html
  - id: pg-pivot
    text: "Aurora PostgreSQL has no PIVOT or UNPIVOT operator, so such queries are rewritten in traditional SQL, for example with COUNT over a CASE expression for each output column."
    source: https://docs.aws.amazon.com/dms/latest/sql-server-to-aurora-postgresql-migration-playbook/chap-sql-server-aurora-pg.tsql.pivot.html
  - id: qualify
    text: "Redshift QUALIFY filters on the result of a window function without a subquery, for example to keep the last row of each group."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_QUALIFY_clause.html
  - id: nested-types
    text: "Athena table columns can use the nested types ARRAY, MAP and STRUCT."
    source: https://docs.aws.amazon.com/athena/latest/ug/data-types.html
cards:
  - id: data-engineering-041
    q: "An Amazon Athena query must remove low-value records before grouping and exclude groups with a small total afterward. Which clauses fit?"
    a: "WHERE for input rows, then HAVING for the computed group totals."
    facts: [grouping]
  - id: data-engineering-042
    q: "An Amazon Redshift report must keep every event row and add a per-category aggregate. Should it use a grouped aggregate or a window function?"
    a: "A window function with OVER and PARTITION BY category. It retains the event rows."
    facts: [windows]
  - id: data-engineering-043
    q: "An Amazon Redshift AVG uses ROWS BETWEEN 6 PRECEDING AND CURRENT ROW over irregular dates. Is it necessarily a seven-day average?"
    a: "No. It covers up to seven physical rows; missing or repeated dates break the one-row-per-day assumption."
    trap: true
    facts: [frames]
  - id: data-engineering-045
    q: "An Amazon Redshift running-total window orders by a non-unique timestamp and returns inconsistent intermediate totals. What should change?"
    a: "Add ordering columns that produce a unique total order. Tied values make window results nondeterministic."
    facts: [windows]
  - id: data-engineering-047
    q: "An Amazon Redshift UNPIVOT report loses null-valued categories. How can those rows be retained?"
    a: "Use INCLUDE NULLS. UNPIVOT skips null inputs by default."
    facts: [rotate]
  - id: data-engineering-048
    q: "An Amazon Athena report needs every grouping combination of several dimensions. Which grouping construct fits?"
    a: "CUBE. Use ROLLUP for hierarchical subtotals or GROUPING SETS for selected combinations."
    facts: [grouping]
  - id: data-engineering-049
    q: "An Amazon Athena equality join puts a large fact table on the right and fails while building lookup data. What placement should be tried?"
    a: "Put the smaller build table on the right and the larger probe table on the left, so the lookup side is smaller."
    facts: [hash-join]
  - id: data-engineering-050
    q: "An Amazon Athena dashboard needs a distinct-value estimate and accepts some error. Which function reduces memory compared with exact distinct counting?"
    a: "approx_distinct. Use exact distinct counting when the result must be exact."
    facts: [approximate]
  - id: data-engineering-076
    q: "In Amazon Redshift, two products tie for first place and the next one must be numbered 2. Which function: RANK, DENSE_RANK or ROW_NUMBER?"
    a: "DENSE_RANK. RANK would skip to 3, and ROW_NUMBER would give the tied products different numbers."
    facts: [dense-rank, row-number]
  - id: data-engineering-077
    q: "An Amazon Redshift report uses COUNT on an email column and gets fewer than COUNT(*). Is the query wrong?"
    a: "No. COUNT of a column skips nulls; COUNT(*) counts every row."
    trap: true
    facts: [count-nulls]
  - id: data-engineering-092
    q: "One Amazon Redshift query must return paid, refunded and pending totals per day side by side, reading the table once. How?"
    a: "One SUM over a CASE expression per status, grouped by day. Each CASE passes only its own rows to the aggregate."
    facts: [case-aggregate, case-one-pass, grouping]
  - id: data-engineering-093
    q: "In Amazon Redshift, `COUNT(CASE WHEN status = 'ok' THEN 1 ELSE 0 END)` returns the same number as COUNT(*). Why?"
    a: "COUNT counts every non-null value, and 0 is not null. Remove the ELSE, so other rows give null, or use SUM."
    trap: true
    facts: [case-aggregate, count-nulls]
  - id: data-engineering-094
    q: "A SQL Server report built with PIVOT moves to Aurora PostgreSQL. How can each category still become its own column?"
    a: "SUM over a CASE expression for each category, with GROUP BY on the row key. Aurora PostgreSQL has no PIVOT operator."
    facts: [pg-pivot, case-aggregate]
  - id: data-engineering-095
    q: "An Amazon Redshift query takes MAX(updated_at) per customer and must also show the status of that latest row. Does adding status to GROUP BY work?"
    a: "No. That returns one row per customer and status. Number the rows by date in each customer and keep row 1, with QUALIFY or a subquery."
    trap: true
    facts: [qualify, row-number, windows]
  - id: data-engineering-096
    q: "JSON files in Amazon S3 hold an array of items per order. Must the array be removed before Amazon Athena can query the data?"
    a: "No. Athena supports ARRAY, MAP and STRUCT columns, and UNNEST turns array elements into rows."
    trap: true
    facts: [nested-types, unnest]
---
SQL aggregation changes the result's granularity. GROUP BY returns group results; a window function preserves rows and adds a calculation over related rows. Pivoting changes how values are arranged for a report.

### How it works

1. Filter input rows with WHERE, form groups with GROUP BY and filter the resulting groups with HAVING.
2. For row-preserving calculations in Amazon Redshift, define OVER with the needed partition, ordering and frame.
3. Use a physical ROWS frame for a moving calculation, or start at UNBOUNDED PRECEDING for a running total. Establish a unique ordering for stable results.
4. Shape reports with Redshift PIVOT or UNPIVOT. Where no such operator exists, write one aggregate over CASE for each column. In Athena, UNNEST expands array or map values into rows.
5. Choose GROUPING SETS, CUBE or ROLLUP when one Athena query needs several aggregation levels.

| Need | Construct | Watch for |
|---|---|---|
| Compare a row with an earlier one | LAG | Row order must be defined |
| Rank with ties | RANK, DENSE_RANK, ROW_NUMBER | RANK leaves gaps, ROW_NUMBER splits ties |
| One result per group | GROUP BY | Every selected expression must be grouped or aggregated |
| Retain rows with calculations | Window function | Row ordering and explicit aggregate frames |
| Several filtered totals, or a pivot without PIVOT | Aggregate over CASE | One expression per output column |
| Selected subtotal combinations | GROUPING SETS | Specify the desired combinations |
| Every grouping combination | CUBE | More combinations than a hierarchy |
| Hierarchical subtotals | ROLLUP | Ordered hierarchy of grouping columns |

### Exam cues

- If the question says find where a query spends time or which join it uses, think EXPLAIN ANALYZE, because it reports each operation and runs the query.
- If the question says retain event detail with a running total, think window function, because GROUP BY collapses detail into group results.
- If the question says seven rows over irregular dates, think physical offsets, because ROWS does not measure elapsed days.
- If the question says Athena needs only the largest results, think ORDER BY with LIMIT, because it enables top-N execution.
- If the question says approximate distinct counts are acceptable, think approx_distinct, because exact distinct counting uses more resources.
- If the question says several filtered totals in one query, think CASE inside SUM or COUNT, because each expression selects its own rows.
- If the question says turn rows into columns and the engine has no PIVOT, think SUM over CASE with GROUP BY, because each expression builds one output column.
- If the question says show the whole latest row per key, think a window function filtered to row 1, because MAX returns only the date.

### Remember

- A seven-row moving AVG uses six preceding rows plus the current row.
- An early frame may contain fewer than seven rows.
- Redshift UNPIVOT excludes nulls unless INCLUDE NULLS is specified.
- Athena equality joins generally place the smaller build side on the right.
- COUNT(column) ignores nulls; COUNT(*) does not.
- EXPLAIN scans nothing; EXPLAIN ANALYZE is charged.
- CASE without ELSE gives null, which COUNT ignores.
- Aurora PostgreSQL has no PIVOT operator; Redshift has one.

> **Trap:** Ordering by a timestamp does not guarantee a unique sequence. Ties can change row-based running totals across Redshift executions.
