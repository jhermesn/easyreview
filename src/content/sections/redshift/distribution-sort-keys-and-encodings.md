---
title: "Distribution, sort keys and encodings"
level: associate
order: 910
facts:
  - id: styles
    text: "AUTO is the default distribution style; EVEN assigns rows round robin, KEY places equal key values on the same slice, and ALL copies the table to each node."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c_choosing_dist_sort.html
  - id: collocate
    text: "Choose a common distribution key for a fact table and an important joined dimension, considering join frequency and dimension size after filters."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-best-dist-key.html
  - id: skew
    text: "A distribution key should have many distinct values in filtered results; narrow date filters can concentrate work on a few slices."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-best-dist-key.html
  - id: all-cost
    text: "ALL distribution increases storage, load and update work; it suits slowly changing tables, but very small dimensions may gain little because redistributing them is cheap."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c_choosing_dist_sort.html
  - id: block-skip
    text: "Sort keys help range filters skip blocks using stored minimum and maximum values."
    source: https://docs.aws.amazon.com/redshift/latest/dg/t_Sorting_data.html
  - id: sort-types
    text: "Compound sort keys favor filters on leading columns; interleaved keys weight columns equally and VACUUM REINDEX adds a pass to analyze them."
    source: https://docs.aws.amazon.com/redshift/latest/dg/t_Sorting_data.html
  - id: auto-sort
    text: "SORTKEY AUTO is recommended for automatic sort-key selection."
    source: https://docs.aws.amazon.com/redshift/latest/dg/t_Sorting_data.html
  - id: encoding
    text: "ENCODE AUTO is the table default; specifying a column encoding disables automatic encoding management for the table, and ANALYZE COMPRESSION recommends manual encodings."
    source: https://docs.aws.amazon.com/redshift/latest/dg/t_Compressing_data_on_disk.html
  - id: constraints
    text: "Primary, foreign and unique keys are planner hints rather than enforced checks; invalid declarations can cause incorrect query results, while NOT NULL is enforced."
    source: https://docs.aws.amazon.com/redshift/latest/dg/t_Defining_constraints.html
  - id: table-health
    text: "SVV_TABLE_INFO reports skew_rows as a slice row-count ratio, unsorted as a percentage, and stats_off as statistics staleness; empty tables are excluded."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_SVV_TABLE_INFO.html
  - id: super
    text: "SUPER holds nested arrays and structures such as JSON; PartiQL accesses these values alongside ordinary SQL columns."
    source: https://docs.aws.amazon.com/redshift/latest/dg/super-overview.html
  - id: alter
    text: "ALTER TABLE changes the distribution style, distribution key or sort key of an existing table, including to AUTO; ALTER DISTKEY is not supported on tables with interleaved sort keys."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_ALTER_TABLE.html
  - id: aggregation
    text: "Redshift redistributes rows for aggregations as well as joins, so the layout should already put rows where a frequent join or grouping needs them."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-best-dist-key.html
  - id: even-fit
    text: "EVEN distribution suits a table that does not take part in joins, or one with no clear choice between KEY and ALL."
    source: https://docs.aws.amazon.com/redshift/latest/dg/c_choosing_dist_sort.html
  - id: spatial
    text: "Redshift stores spatial data in the GEOMETRY and GEOGRAPHY types and queries it with SQL functions; GEOMETRY works on a flat plane and GEOGRAPHY on a sphere-like surface."
    source: https://docs.aws.amazon.com/redshift/latest/dg/geospatial-overview.html
cards:
  - id: redshift-020
    q: "An Amazon Redshift join repeatedly moves a large filtered dimension. How should its distribution align with the fact table?"
    a: "Use the shared join column as DISTKEY on both tables to collocate matching rows."
    facts: [collocate, styles]
  - id: redshift-021
    q: "An Amazon Redshift date distribution key has many values, but each report filters one day. Why can work still be skewed?"
    a: "Filtered rows can fall on very few slices. Evaluate key cardinality after filtering."
    facts: [skew]
    trap: true
  - id: redshift-022
    q: "Should every tiny Amazon Redshift dimension use ALL distribution?"
    a: "No. ALL duplicates storage and write work, while redistributing a very small dimension can already be cheap."
    facts: [all-cost]
    trap: true
  - id: redshift-023
    q: "Amazon Redshift reports filter a leading timestamp range. What can a sort key improve?"
    a: "Block skipping through stored minimum and maximum values, reducing the blocks scanned."
    facts: [block-skip]
  - id: redshift-024
    q: "How do Amazon Redshift compound and interleaved sort keys differ?"
    a: "Compound favors leading columns; interleaved weights columns equally and has more expensive reindex maintenance."
    facts: [sort-types]
  - id: redshift-025
    q: "What happens when an explicit column encoding is set on an Amazon Redshift ENCODE AUTO table?"
    a: "Automatic encoding management stops for the table. ANALYZE COMPRESSION can guide manual choices."
    facts: [encoding]
    trap: true
  - id: redshift-026
    q: "An Amazon Redshift table declares a primary key. Will duplicate keys necessarily fail to load?"
    a: "No. The key is informational; enforce integrity before loading because the planner assumes valid keys."
    facts: [constraints]
    trap: true
  - id: redshift-027
    q: "Which Amazon Redshift view distinguishes uneven distribution, unsorted rows and stale statistics?"
    a: "SVV_TABLE_INFO: inspect skew_rows, unsorted and stats_off respectively."
    facts: [table-health]
  - id: redshift-116
    q: "An existing Amazon Redshift table has the wrong distribution key and no interleaved sort key. Must it be recreated by hand?"
    a: "No. Change it with `ALTER TABLE ... ALTER DISTKEY`.\nSort keys and distribution style can be altered the same way."
    facts: [alter]
    trap: true
  - id: redshift-179
    q: "A large Amazon Redshift table is never joined. Which explicit distribution style fits, and why?"
    a: "**EVEN**. It spreads rows round robin, so work stays balanced, and there is no join that needs matching rows together."
    facts: [even-fit, styles]
  - id: redshift-180
    q: "An Amazon Redshift query has no join, only a GROUP BY on one column, and still redistributes rows. How can the distribution key help?"
    a: "Aggregations redistribute rows too. A key on the grouping column keeps equal values on one slice.\nCheck skew first: a column with few values loads few slices."
    facts: [aggregation, styles, skew]
---
Amazon Redshift table layout controls where rows live and which blocks a query reads. Distribution reduces row movement; sorting reduces scanning.

### How it works

1. Choose AUTO for distribution and sort keys when automatic table optimization should choose the layout.
2. For explicit distribution, compare joins after filtering and check how evenly key values spread across slices, the processing subdivisions of a node.
3. Choose sorting for filter patterns and compression for column values. Inspect table health before changing either.
4. Change the distribution key, style or sort key of an existing table with ALTER TABLE.
5. Enforce declared key integrity in the load process. Use SUPER and PartiQL for nested data.

| Style | Useful pattern | Cost or limitation |
| --- | --- | --- |
| AUTO | Delegate layout choices | Redshift selects the layout |
| KEY | Collocate a frequent join | Poor filtered cardinality causes skew |
| EVEN | Table without joins, or no clear choice of KEY or ALL | Joins may move rows |
| ALL | Slowly changing dimension | Copies and writes on every node |

### Exam cues

- If the question says a large join redistributes rows, think matching DISTKEY values, because matching rows can reside together.
- If the question says time-range scans read too much data, think sort keys, because block minimum and maximum values enable skipping.
- If the question says a large table that is not joined, think EVEN distribution, because it balances rows without a key.
- If the question says the main cost is a GROUP BY that moves rows, think a distribution key on the grouping column, because equal values then share a slice.

### Remember

- AUTO is the default distribution; ENCODE AUTO is the default encoding management.
- Compound uses leading columns; interleaved weights columns equally.
- SVV_TABLE_INFO excludes empty tables.
- ALTER DISTKEY is not supported with interleaved sort keys.
- Spatial types: GEOMETRY and GEOGRAPHY.

> **Trap:** A declared primary key does not reject duplicates. Invalid keys can also mislead the optimizer.
