---
title: "Refresh limits, timeouts and decimals"
level: associate
order: 35
facts:
  - id: full-refresh
    text: "A scheduled full refresh of a SPICE dataset can run every hour at most, and the hourly option needs Enterprise edition."
    source: https://docs.aws.amazon.com/quick/latest/userguide/refreshing-imported-data.html
  - id: incremental-refresh
    text: "A scheduled incremental refresh can run as often as every 15 minutes, for SQL sources in Enterprise edition."
    source: https://docs.aws.amazon.com/quick/latest/userguide/refreshing-imported-data.html
  - id: direct-current
    text: "A dataset that uses direct query gets current data when someone opens or refreshes the analysis or dashboard."
    source: https://docs.aws.amazon.com/quick/latest/userguide/refreshing-imported-data.html
  - id: visual-timeout
    text: "Quick Sight stops generating a visual after two minutes."
    source: https://docs.aws.amazon.com/quick/latest/userguide/troubleshoot-athena-query-timeout.html
  - id: athena-timeout
    text: "Importing the data into SPICE can avoid the visual timeout for a slow Athena query, but the import fails when the query passes the Athena limit of 30 minutes."
    source: https://docs.aws.amazon.com/quick/latest/userguide/troubleshoot-athena-query-timeout.html
  - id: row-materialized
    text: "A row-level calculated field in a SPICE dataset is computed and stored in SPICE; a field with an aggregation function is calculated when the analysis is shown."
    source: https://docs.aws.amazon.com/quick/latest/userguide/adding-a-calculated-field-analysis.html
  - id: decimal-fixed
    text: "In SPICE, Decimal-fixed holds 18 digits with at most 4 after the decimal point; it suits exact arithmetic, but longer values are rounded at import."
    source: https://docs.aws.amazon.com/quick/latest/userguide/supported-data-types-and-values.html
  - id: decimal-float
    text: "Decimal-float keeps about 16 significant digits, with up to 15 after the decimal point for values near zero, but some values are stored as approximations."
    source: https://docs.aws.amazon.com/quick/latest/userguide/supported-data-types-and-values.html
  - id: decimal-source
    text: "SPICE gives Decimal-float to every decimal that comes from Amazon S3, while data from a database keeps the decimal type that the database assigns."
    source: https://docs.aws.amazon.com/quick/latest/userguide/supported-data-types-and-values.html
cards:
  - id: quicksight-050
    q: "An operations screen must show events within seconds. Does an AWS Quick Sight dashboard on a SPICE dataset fit?"
    a: "No. SPICE is refreshed on a schedule, **every 15 minutes at best**.\nUse a tool that reads a live index, such as OpenSearch Dashboards, or a direct query to a fast source."
    trap: true
    facts: [incremental-refresh, full-refresh, direct-current]
  - id: quicksight-051
    q: "How often can AWS Quick Sight refresh a SPICE dataset on a schedule in Enterprise edition?"
    a: "A **full** refresh: every hour at most.\nAn **incremental** refresh of a SQL source: every 15 minutes at most."
    facts: [full-refresh, incremental-refresh]
  - id: quicksight-052
    q: "An AWS Quick Sight visual on a slow Athena query always fails after two minutes. What do you try first?"
    a: "**Import the data into SPICE**, or simplify the query.\nThe import has its own limit: the Athena query must finish within 30 minutes."
    facts: [visual-timeout, athena-timeout]
  - id: quicksight-053
    q: "A price with six decimal places loses digits after an import from a database into AWS Quick Sight SPICE. Why, and what avoids it?"
    a: "The field is **Decimal-fixed**, which keeps only 4 digits after the decimal point.\nUse Decimal-float when you need more digits and can accept approximate values."
    facts: [decimal-fixed, decimal-float, decimal-source]
  - id: quicksight-054
    q: "Exact money amounts with two decimals go into AWS Quick Sight SPICE. Decimal-fixed or Decimal-float?"
    a: "**Decimal-fixed**.\nIt suits exact arithmetic. Decimal-float stores some values as approximations."
    facts: [decimal-fixed, decimal-float]
  - id: quicksight-055
    q: "Where does AWS Quick Sight compute a row-level calculated field that belongs to a SPICE dataset?"
    a: "**In SPICE, at import**. The result is stored with the data, so visuals load it ready.\nA field that uses an aggregation is calculated when the analysis is shown."
    facts: [row-materialized]
---
SPICE makes dashboards fast because it holds a copy of the data. That copy has limits: how fresh it is, how long the import may take, and how many digits a number keeps.

### How it works

1. An import runs the source query and stores the result in SPICE. Row-level calculated fields are computed and stored at the same time.
2. Each decimal column gets a type, fixed or float.
3. A schedule repeats the import in full, or only for recent rows.
4. With direct query there is no copy. Each visual queries the source and has two minutes to finish.

| Need | Choice |
|---|---|
| Fast dashboard, data can be an hour old | SPICE with a full refresh |
| Data up to 15 minutes old, SQL source | SPICE with an incremental refresh |
| Current data from a fast source | Direct query |
| Log events within seconds | OpenSearch Dashboards |

### Exam cues

- If the question says a dashboard must show data within seconds, rule out SPICE, because its shortest refresh interval is 15 minutes.
- If the question says a visual times out on an Athena query, think SPICE, because the import does not have the two-minute limit of a visual.
- If the question says small rounding errors after an import, think Decimal-fixed, because it keeps four digits after the decimal point.

### Remember

- Refresh: 60 minutes full, 15 minutes incremental.
- Visual timeout: 2 minutes. Athena query limit: 30 minutes.
- Decimal-fixed: 18 digits, 4 of them after the decimal point. Decimal-float: about 16 significant digits.

> **Trap:** Decimal-float has more decimal places but is not exact. For exact amounts with up to four decimals, use Decimal-fixed.
