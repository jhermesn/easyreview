---
title: Calculations, SPICE and insights
level: associate
order: 30
facts:
  - id: field-scope
    text: "A Quick Sight calculated field created during dataset preparation is available to all analyses using that dataset; an analysis-level field remains local to that analysis."
    source: https://docs.aws.amazon.com/quick/latest/userguide/adding-a-calculated-field-analysis.html
  - id: lac-aggregate
    text: "LAC-A calculations choose grouping dimensions independently of the visual; their row and column totals are unsupported in tables and pivot tables and appear blank."
    source: https://docs.aws.amazon.com/quick/latest/userguide/level-aware-calculations.html
  - id: lac-window
    text: "Quick Sight LAC-W functions can run before analysis filters with PRE_FILTER or before visual aggregation and top/bottom filters with PRE_AGG."
    source: https://docs.aws.amazon.com/quick/latest/userguide/level-aware-calculations.html
  - id: region-capacity
    text: "Quick Sight SPICE capacity is allocated per Region and shared within the account in that Region; buying capacity in one Region does not allocate it elsewhere."
    source: https://docs.aws.amazon.com/quick/latest/userguide/spice.html
  - id: dataset-quotas
    text: "A Quick Sight SPICE dataset is limited to 25 million rows or 25 GB in Standard, and 2 billion rows or 2 TB in Enterprise; either boundary can be reached first."
    source: https://docs.aws.amazon.com/quick/latest/userguide/data-source-limits.html
  - id: incremental
    text: "Enterprise incremental SPICE refresh for SQL sources replaces the rows in a date-based look-back window; refresh does not detect source schema changes, so edit and save the dataset."
    source: https://docs.aws.amazon.com/quick/latest/userguide/refreshing-imported-data.html
  - id: anomaly
    text: "Enterprise ML insights detect anomalies and their drivers, forecast with trends and seasonality, and write autonarrative summaries, without building your own models."
    source: https://docs.aws.amazon.com/quick/latest/userguide/making-data-driven-decisions-with-ml-in-quicksight.html
  - id: window
    text: "The windowAvg table calculation averages an aggregated measure over a partitioned, sorted window, for example a moving average that smooths a time series."
    source: https://docs.aws.amazon.com/quick/latest/userguide/windowAvg-function.html
  - id: visual-choice
    text: "Heat maps and pivot tables both cross two dimensions: a heat map exposes trends and outliers by color, and a pivot table is for analyzing the values."
    source: https://docs.aws.amazon.com/quick/latest/userguide/pivot-table.html
  - id: alerts-reports
    text: "In Enterprise edition, threshold alerts on KPI, gauge, table or pivot visuals send email when data crosses a set value."
    source: https://docs.aws.amazon.com/quick/latest/userguide/threshold-alerts.html
  - id: topics
    text: "Quick Sight Topics (Enterprise) are a semantic layer over datasets used for natural language questions, prepared with metadata such as column descriptions and synonyms."
    source: https://docs.aws.amazon.com/quick/latest/userguide/topics.html
  - id: email-reports
    text: "Enterprise edition can email a dashboard as a report once or on a daily, weekly, monthly or yearly schedule."
    source: https://docs.aws.amazon.com/quick/latest/userguide/sending-reports.html
  - id: order-total
    text: "sumOver with a partition field and PRE_AGG calculates a total for the partition before the visual aggregates, so each row can show the total of its group next to its own value."
    source: https://docs.aws.amazon.com/quick/latest/userguide/level-aware-calculations.html
  - id: pixel-perfect
    text: "Pixel perfect reports are formatted multipage PDF documents of up to 1,000 pages that show every row and can be scheduled, whereas a PDF of an interactive dashboard shows only the part of a table that fits on the page."
    source: https://docs.aws.amazon.com/quick/latest/userguide/working-with-reports.html
  - id: generate-analysis
    text: "In Enterprise edition, an Author Pro user can describe an analysis in natural language and get sheets with visuals, filters and calculated fields, which can then be edited and published as a dashboard."
    source: https://docs.aws.amazon.com/quick/latest/userguide/generating-an-analysis.html
  - id: q-name
    text: "Natural language Q&A once needed the QuickSight Q add-on; with Amazon Q in QuickSight, generally available since April 2024, all Enterprise edition user roles have it."
    source: https://aws.amazon.com/blogs/business-intelligence/amazon-q-is-now-generally-available-in-amazon-quicksight-bringing-generative-bi-capabilities-to-the-entire-organization/
cards:
  - id: quicksight-027
    q: "Several AWS Quick Sight analyses need the same calculated business field. Where should it be created?"
    a: "During dataset preparation. Every analysis using the dataset inherits that calculated field."
    facts: [field-scope]
  - id: quicksight-028
    q: "An AWS Quick Sight visual groups by region, but a calculation must first aggregate by country. Which function family fits?"
    a: "LAC-A. It specifies grouping dimensions independently of the visual's dimensions."
    facts: [lac-aggregate]
  - id: quicksight-029
    q: "An AWS Quick Sight calculation needs a company-wide baseline before analysis filters remove categories. Which LAC-W level fits?"
    a: "PRE_FILTER. It computes before analysis filters are applied."
    facts: [lac-window]
  - id: quicksight-030
    q: "An AWS Quick Sight pivot table has blank totals for a LAC-A measure. Does that necessarily indicate missing source records?"
    a: "No. Row and column totals are unsupported for LAC-A calculations and appear blank."
    trap: true
    facts: [lac-aggregate]
  - id: quicksight-031
    q: "An AWS Quick Sight account has spare SPICE capacity in one Region but an ingestion in another Region lacks capacity. Does the spare capacity apply automatically?"
    a: "No. SPICE capacity is allocated separately per Region."
    trap: true
    facts: [region-capacity]
  - id: quicksight-032
    q: "An AWS Quick Sight Enterprise SQL dataset changes mostly in recent days. How can SPICE refresh avoid reloading the entire history?"
    a: "Use incremental refresh with a suitable date-based look-back window. It replaces that window's rows from the source, including changed or deleted records."
    facts: [incremental]
  - id: quicksight-033
    q: "An AWS Quick Sight SPICE ingestion starts failing after the source database schema changes. What dataset action addresses the schema mismatch?"
    a: "Edit and save the dataset to update its schema. Refresh does not automatically detect the database schema change."
    facts: [incremental]
  - id: quicksight-034
    q: "An AWS Quick Sight Enterprise dashboard needs unexpected-change detection, future metric estimates and written summaries without custom models. Which capabilities fit?"
    a: "ML insights: anomaly detection, forecasting and autonarratives."
    facts: [anomaly]
  - id: quicksight-042
    q: "An AWS Quick Sight Enterprise user wants an email only when a KPI on a dashboard rises above a limit. Which feature fits?"
    a: "A threshold alert on the KPI visual. A scheduled report sends the dashboard on a timetable, whatever the value."
    facts: [alerts-reports, email-reports]
  - id: quicksight-043
    q: "An AWS Quick Sight line chart of daily values is noisy and needs a moving average. Which calculation fits?"
    a: "A windowAvg table calculation, partitioned and sorted over the visual's time series."
    facts: [window]
  - id: quicksight-056
    q: "An AWS Quick Sight table lists order lines, and each line must also show the total of its whole order. Which calculation fits?"
    a: "**`sumOver`** on the unaggregated amount, partitioned by order ID, with `PRE_AGG`.\nIt adds the total without changing the grouping of the visual."
    facts: [order-total, lac-window]
  - id: quicksight-057
    q: "Managers want a printed monthly report with every row of a long table, laid out on fixed pages. Which AWS Quick Sight feature fits?"
    a: "A **pixel perfect report**, sent on a schedule as a PDF.\nA dashboard sent by email shows only the part of the table that fits on the page."
    trap: true
    facts: [pixel-perfect, email-reports]
  - id: quicksight-058
    q: "An AWS Quick Sight author wants to build a full dashboard from a written description of it. What is needed?"
    a: "**Enterprise edition and an Author Pro user**, who generates an analysis from a prompt and one to three datasets.\nThe result is a normal analysis to edit and publish."
    facts: [generate-analysis]
  - id: quicksight-067
    q: "What replaced the QuickSight Q add-on for business users who type questions about their data in AWS Quick Sight?"
    a: "**Natural language Q&A** over Topics, through Amazon Q in QuickSight.\nAll Enterprise edition user roles have it, with no separate add-on."
    facts: [q-name, topics]
---
Quick Sight calculations define what a metric means, while SPICE capacity and refresh determine the imported data available to it. Level-aware calculations specify the grouping or evaluation stage explicitly. ML insights add anomaly detection, forecasts and written explanations.

### How it works

1. Put shared calculated fields in dataset preparation. Keep a calculation in an analysis when it belongs only to that analysis.
2. Choose a level-aware calculation (LAC) when the required grouping or filtering stage differs from the visual. LAC-A controls grouping; LAC-W controls window calculations and their stage.
3. Size SPICE, the imported-data engine, in the Region that hosts the dataset. Check both row and size quotas.
4. For an Enterprise SQL source, set an incremental look-back window that covers the source changes you need to reload.
5. After a source schema change, edit and save the dataset. Inspect ingestion failures rather than assuming another refresh will discover the schema.
6. Use a windowAvg table calculation for moving averages. Pick a heat map to spot patterns across two dimensions and a pivot table to analyze the values.
7. Prepare a Topic for natural language questions. Use threshold alerts or scheduled reports for email.
8. Add ML insights for unusual metrics, forecasts and written narratives.

| Calculation requirement | Choice |
| --- | --- |
| Reuse a field across analyses | Dataset calculated field |
| Group independently of the visual | LAC-A |
| Compute before analysis filters | LAC-W with PRE_FILTER |
| Compute before visual aggregation | LAC-W with PRE_AGG |
| Moving average | windowAvg |
| Email when a value crosses a limit | Threshold alert |
| Email a dashboard on a timetable | Scheduled report |
| Group total on each row | sumOver with a partition and PRE_AGG |
| Formatted pages with every row | Pixel perfect report |

### Exam cues

- If the question says a country-level calculation must appear in a regional chart, think LAC-A, because its grouping need not match the visual.
- If the question says refresh only recent source changes, think incremental refresh, because it replaces a configured time window.
- If the question says a pivot total is blank for LAC-A, think feature limitation, because those totals are unsupported.
- If the question says formatted documents with all rows on fixed pages, think pixel perfect reports, because a dashboard is built for the screen.
- If the question says build dashboards from natural language prompts, think generative authoring with an Author Pro role, because it creates the sheets and visuals for the author.

### Remember

- SPICE capacity is shared within one account and Region.
- Standard dataset limit is 25 million rows or 25 GB; Enterprise is 2 billion rows or 2 TB. Both boundaries apply.
- Incremental refresh supports SQL sources in Enterprise edition.
- ML insights include anomaly detection, forecasting and autonarratives.
- QuickSight Q is an older name for natural language questions over Topics.
- Pixel perfect report: PDF of up to 1,000 pages.

> **Trap:** An incremental refresh revisits only its look-back window. Changes to older records require a refresh that includes those records.
