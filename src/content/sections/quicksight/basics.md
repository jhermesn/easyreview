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
  - id: cloudtrail-audit
    text: "AWS CloudTrail records supported AWS Quick Sight API operations and events such as dashboard views and user management actions."
    source: https://docs.aws.amazon.com/quick/latest/userguide/incident-response-logging-and-monitoring.html
  - id: eventbridge-response
    text: "Amazon EventBridge can match AWS Quick CloudTrail events and route them to targets for automated response."
    source: https://docs.aws.amazon.com/quick/latest/userguide/incident-response-logging-and-monitoring.html
cards:
  - id: quicksight-011
    q: "Which AWS service records supported AWS Quick Sight actions for a security audit?"
    a: "AWS CloudTrail records supported API operations and events such as dashboard views."
    facts: [cloudtrail-audit]
  - id: quicksight-012
    q: "Which AWS service can route AWS Quick Sight CloudTrail events to a target for automated security response?"
    a: "Amazon EventBridge can match the events and route them to a target."
    facts: [eventbridge-response]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [quicksight-011, quicksight-012]
  - date: 2026-12-11
    note: "Flashcards that went beyond this section's depth were rewritten to test a different fact."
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
