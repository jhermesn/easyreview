---
title: "Quick Sight basics"
level: foundational
order: 5
facts:
  - id: bi
    text: "AWS Quick Sight, the business intelligence feature of AWS Quick, connects data sources, builds interactive dashboards and embeds analytics in applications."
    source: https://docs.aws.amazon.com/quicksight/latest/user/welcome.html#what-is
  - id: timestream-source
    text: "AWS Quick Sight can connect to Amazon Timestream data for analysis and dashboards."
    source: https://docs.aws.amazon.com/timestream/latest/developerguide/Quicksight.html#Quicksight.create-connection
cards:
  - id: quicksight-011
    q: "A data analytics team needs an AWS business intelligence service to connect data sources, build interactive dashboards, and embed analytics in applications. Which service fits?"
    a: "AWS Quick Sight, the business intelligence feature of AWS Quick."
    facts: [bi]
  - id: quicksight-012
    q: "A team stores time-series metrics in Amazon Timestream and wants interactive dashboards to analyze them. Which AWS analytics service can connect to Timestream for visualization?"
    a: "AWS Quick Sight can connect directly to Amazon Timestream data for analysis and interactive dashboards."
    facts: [timestream-source, bi]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [quicksight-011, quicksight-012]
---
AWS Quick Sight is AWS's business intelligence service for dashboards and visual analysis.

### How it works

1. Connect a data source.
2. Build visuals and dashboards.
3. Share them or embed them in applications.

### Exam cues

- If the question says visualize Amazon Timestream data, think Quick Sight, because it can connect to Timestream for dashboards.
- If the question says dashboards or business intelligence, think Quick Sight.

### Remember

- Dashboards and embedded analytics.

> **Trap:** Quick Sight visualizes data; it does not store the data warehouse itself.
