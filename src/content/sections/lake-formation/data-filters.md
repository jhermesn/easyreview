---
title: Row, column and cell filters
level: associate
order: 40
facts:
  - id: structure
    text: "A Lake Formation data filter belongs to one catalog table and specifies columns to include or exclude and a row expression; a table can have many filters, selected per SELECT grant."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering.html
  - id: rows
    text: Row filtering exposes rows matching a PartiQL expression; an all-columns wildcard makes the filter row-only.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering.html
  - id: columns
    text: Column filtering selects visible columns; an all-rows wildcard makes the filter column-only.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering.html
  - id: cells
    text: Combining a row expression with column restrictions provides cell-level access control.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering.html
  - id: select
    text: Data filters apply to SELECT reads; fine-grained security takes effect only when SELECT is the principal's only data access permission on the table.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering.html
  - id: schema
    text: With a column-restricted SELECT grant, Glue GetTable returns only columns the caller may view; a grant can directly include or exclude columns.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/lf-permissions-reference.html
  - id: creation
    text: Creating data filters requires SELECT with grant option on the table; data lake administrators can create filters for all tables in their account.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering.html
  - id: engines
    text: Athena SQL, Redshift Spectrum, supported EMR Spark deployments and Glue ETL support fine-grained reads; Glue column, row and cell filtering requires Glue 5.0 or later.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/working-with-services.html
  - id: bypass
    text: Direct S3 access permitted by IAM or bucket policies remains outside Lake Formation filtering.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/access-control-underlying-data.html
  - id: union
    text: "Row permissions granted to a principal and to its group add up as a union, and an all-rows filter applied with other expressions prevails."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering-notes.html
  - id: ways
    text: "Column access can be limited with a data filter, a simple column list in the grant, or LF-Tags."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering-notes.html
  - id: masking
    text: "Redshift dynamic data masking changes how sensitive values appear to chosen users or roles at query time without changing the stored data."
    source: https://docs.aws.amazon.com/redshift/latest/dg/t_ddm.html
cards:
  - id: lake-formation-021
    q: A Lake Formation reader should see all columns but only rows for a permitted region. Which filter fits?
    a: A row filter with an all-columns wildcard and a region expression.
    facts:
      - rows
  - id: lake-formation-022
    q: A Lake Formation reader should see only selected columns and only permitted regional records. Which security level fits?
    a: Cell-level security, combining column restrictions with a row expression.
    facts:
      - cells
  - id: lake-formation-023
    q: Does excluding a column with Lake Formation replace its values with masked text in the reader's schema?
    a: No. The reader sees only permitted columns; excluded columns are not returned by GetTable.
    facts:
      - schema
    trap: true
  - id: lake-formation-024
    q: Can Lake Formation data filters restrict INSERT operations?
    a: No. Filters apply to SELECT reads.
    facts:
      - select
    trap: true
  - id: lake-formation-025
    q: A Lake Formation grant needs column restrictions but no row restrictions. Is a named data filter mandatory?
    a: No. SELECT can directly specify an inclusion or exclusion list of columns.
    facts:
      - schema
  - id: lake-formation-026
    q: What Lake Formation permission normally lets a delegated user create data filters on a table?
    a: SELECT with the grant option. Data lake administrators also have filter creation authority.
    facts:
      - creation
  - id: lake-formation-027
    q: Can an older Glue ETL job be assumed to enforce Lake Formation row and cell filters?
    a: No. Glue fine-grained read support requires Glue 5.0 or later.
    facts:
      - engines
    trap: true
  - id: lake-formation-028
    q: Can a Lake Formation principal with both SELECT and INSERT rely on cell filters to restrict its table access?
    a: No. Fine-grained security takes effect only when SELECT is its only data access permission on the table.
    facts:
      - select
    trap: true
  - id: lake-formation-057
    q: "A user gets rows for one region through a direct Lake Formation grant and rows for another through a group. Which rows are visible?"
    a: "Rows from both regions.\nThe row permissions of the principal and the group are combined as a union."
    facts: [union]
  - id: lake-formation-058
    q: "Redshift users must see a column but with its values obfuscated by role. Is excluding the column in a Lake Formation filter enough?"
    a: "No. Use Redshift dynamic data masking.\nIt masks values at query time and keeps the stored data."
    facts: [masking, schema]
    trap: true
---
AWS Lake Formation data filters restrict which parts of a table a reader can query. Each reader can receive access to different parts of the same table through SELECT grants.

### How it works

1. Choose the table and define its permitted columns and row expression.
2. Select the filter when granting SELECT to the principal.
3. Use an integrated engine that supports the required filtering level.
4. Keep direct S3 permissions from providing a path around the restrictions.

| Required visibility | Filter definition |
| --- | --- |
| Selected rows, every column | Row expression and all columns |
| Selected columns, every row | Column list and all rows |
| Selected rows and columns | Row expression and column list |

### Exam cues

- If the question says restrict records by region on a shared table, think row filtering, because the expression selects visible records.
- If the question says restrict regional records and sensitive columns together, think cell-level security, because both dimensions are constrained.
- If the question says only a few columns are readable, think a column-restricted SELECT grant, because a named data filter is not mandatory for column-only limits.
- If the question says show a column with hidden characters, think Redshift dynamic data masking, because column filtering removes the column.
- If the question says one table instead of a copy per department, think data filters, because each grant can select its own filter.

### Remember

- Filters authorize SELECT reads.
- Fine-grained security requires SELECT to be the only data access permission on the table.
- Glue fine-grained reads require Glue 5.0 or later.
- Row permissions from a principal and its group add up.

> **Trap:** Column exclusion removes visibility of the column. It does not return the column with replacement values.

> **Trap:** A direct S3 read can bypass the table filter.
