---
title: "Writing DQDL rules"
level: associate
order: 35
facts:
  - id: ratio
    text: "Rules such as Completeness, Uniqueness and ReferentialIntegrity compare a ratio from 0 to 1, so a full match is = 1.0 and more than 95 percent is > 0.95."
    source: https://docs.aws.amazon.com/glue/latest/dg/dqdl.html
  - id: completeness
    text: "Completeness checks the share of values in a column that are not null."
    source: https://docs.aws.amazon.com/glue/latest/dg/dqdl-rule-types-Completeness.html
  - id: uniqueness
    text: "Uniqueness checks the share of values in a column that occur exactly once."
    source: https://docs.aws.amazon.com/glue/latest/dg/dqdl-rule-types-Uniqueness.html
  - id: column-values
    text: "ColumnValues checks the values of a column against an expression, such as a list, a range, a date or a regular expression with matches."
    source: https://docs.aws.amazon.com/glue/latest/dg/dqdl-rule-types-ColumnValues.html
  - id: threshold
    text: "By default every value must meet a ColumnValues rule; with threshold > 0.9 lets the rule pass when more than 90 percent of the values match."
    source: https://docs.aws.amazon.com/glue/latest/dg/dqdl.html
  - id: nulls
    text: "Null rows fail a ColumnValues rule, except when the rule uses != or not in."
    source: https://docs.aws.amazon.com/glue/latest/dg/dqdl-rule-types-ColumnValues.html
  - id: referential-syntax
    text: "ReferentialIntegrity takes the columns of the primary dataset, then the alias of the reference dataset with its columns, then the expression, such as ReferentialIntegrity \"city,state\" \"reference.{ref_city,ref_state}\" = 1.0."
    source: https://docs.aws.amazon.com/glue/latest/dg/dqdl-rule-types-ReferentialIntegrity.html
  - id: statistics
    text: "Mean, Sum and StandardDeviation check a statistic of a whole column, and ColumnLength checks the length of each string."
    source: https://docs.aws.amazon.com/glue/latest/dg/dqdl.html
  - id: composite
    text: "DQDL joins rules in parentheses with and or or; by default it evaluates each rule over the whole dataset and then combines the results."
    source: https://docs.aws.amazon.com/glue/latest/dg/dqdl.html
  - id: composite-row
    text: "A row option makes a composite rule work like SQL, so that each row is tested against the whole condition."
    source: https://docs.aws.amazon.com/glue/latest/dg/dqdl.html
  - id: where
    text: "A where clause with a Spark SQL condition limits a rule to the matching rows."
    source: https://docs.aws.amazon.com/glue/latest/dg/dqdl.html
  - id: labels
    text: "Labels such as team=finance group rule results by team or importance; they need Glue ETL on Glue 5.0 or later and do not work in Data Catalog evaluations."
    source: https://docs.aws.amazon.com/glue/latest/dg/dqdl.html
  - id: dimensions
    text: "Quality has several facets: completeness (no missing values), consistency (uniform values), accuracy (values match the real world), validity (values follow the rules) and timeliness (values are current)."
    source: https://docs.aws.amazon.com/wellarchitected/latest/devops-guidance/metrics-for-data-testing.html
cards:
  - id: data-preparation-081
    q: "An AWS Glue Data Quality rule must pass when more than 90 percent of the values in a column match a pattern. Which DQDL rule fits?"
    a: "`ColumnValues \"col\" matches \"<regex>\" with threshold > 0.9`.\nNull rows count as failures. `Completeness` would only check for nulls, not the pattern."
    facts: [column-values, threshold, nulls, completeness]
  - id: data-preparation-082
    q: "A `ReferentialIntegrity` rule in AWS Glue Data Quality ends with `= 100` and never passes. What is wrong?"
    a: "The rule compares a **ratio from 0 to 1**. A complete match is `= 1.0`."
    trap: true
    facts: [ratio, referential-syntax]
  - id: data-preparation-083
    q: "In what order does a DQDL `ReferentialIntegrity` rule in AWS Glue Data Quality name its columns?"
    a: "First the columns of the **primary** dataset, then the **alias of the reference dataset with its columns** in braces.\nThe expression comes last."
    facts: [referential-syntax]
  - id: data-preparation-084
    q: "A column in AWS Glue has no nulls, but many values have the wrong format. Does a `Completeness` rule find them?"
    a: "No. `Completeness` counts only values that are not null.\nUse `ColumnValues` with `matches`."
    trap: true
    facts: [completeness, column-values]
  - id: data-preparation-085
    q: "Two DQDL rules joined with `or` fail in AWS Glue Data Quality, although every row meets one of them. Why?"
    a: "By default each rule is evaluated over the **whole dataset**, and only then are the results combined.\nTurn on row evaluation to test each row against both."
    trap: true
    facts: [composite, composite-row]
  - id: data-preparation-086
    q: "A check in AWS Glue Data Quality must apply only to orders with the status shipped. Which DQDL feature limits the rule?"
    a: "A **`where` clause** with a Spark SQL condition on the status column."
    facts: [where]
  - id: data-preparation-087
    q: "Several teams share one ruleset in an AWS Glue job, and each wants a report of its own rule results. Which DQDL feature helps?"
    a: "**Labels**, such as `team=finance`, on the rules.\nThey need Glue ETL on Glue 5.0 or later."
    facts: [labels]
  - id: data-preparation-088
    q: "A pipeline on AWS loads yesterday's correct prices as if they were current. Which facet of data quality fails?"
    a: "**Timeliness**.\nThe values are present and follow the rules, but they are not current."
    facts: [dimensions]
---
Data Quality Definition Language (DQDL) turns a quality requirement into a rule that AWS Glue can test. The hard part is to pick the rule type that measures the right thing and to write the limit in the right unit.

### How it works

1. Name the facet that matters: completeness, consistency, accuracy, validity or timeliness.
2. Pick a rule type and, if it returns a number, add an expression such as `> 0.95`.
3. Narrow the rule with a `where` clause or allow some failures with a threshold.
4. Join rules with `and` or `or`, and label them so that each team can find its results.

| Question | Rule type |
|---|---|
| Are values present? | `IsComplete`, `Completeness` |
| Are values unique? | `IsUnique`, `Uniqueness` |
| Do values have the right format or range? | `ColumnValues` |
| Do values exist in another dataset? | `ReferentialIntegrity` |
| Is the average or total plausible? | `Mean`, `Sum`, `StandardDeviation` |
| Do strings have the right length? | `ColumnLength` |

### Exam cues

- If the question says a share of the values must match a pattern, think `ColumnValues` with a threshold, because it tests each value and counts the matches.
- If the question says keys must exist in a lookup table, think `ReferentialIntegrity`, because it compares the columns with a reference dataset.
- If the question says each row must meet one of two conditions, think a composite rule with row evaluation, because the default combines results of the whole dataset.
- If the question says the rule holds only for some records, think a `where` clause, because it filters the rows before the check.

### Remember

- Ratios run from 0 to 1. A full match is `= 1.0`.
- Null rows fail `ColumnValues`, except with `!=` and `not in`.
- Labels: Glue 5.0 or later, ETL only.

> **Trap:** `Completeness` and `Uniqueness` say nothing about the format of a value. A column can be complete, unique and still wrong.
