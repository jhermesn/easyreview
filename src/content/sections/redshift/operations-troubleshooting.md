---
title: Amazon Redshift operations and troubleshooting
level: associate
order: 900
facts:
  - id: warehouse
    text: "Amazon Redshift is a managed cloud data warehouse."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/welcome.html
  - id: sql-bi
    text: "Amazon Redshift supports SQL tools and business intelligence applications."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/welcome.html
  - id: load-query
    text: "You can load data into Amazon Redshift and query it using the query editor or a business intelligence tool."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/welcome.html
cards:
  - id: redshift-017
    q: "Which AWS service provides a managed cloud data warehouse for SQL analysis?"
    a: "Amazon Redshift provides a managed data warehouse."
    facts: [warehouse, sql-bi]
  - id: redshift-018
    q: "How can a team load and query data in Amazon Redshift?"
    a: "You can load data into Amazon Redshift and query it using the query editor or a business intelligence tool."
    facts: [warehouse, sql-bi, load-query]
---
Amazon Redshift provides a managed data warehouse for analysis.

### How it works

1. Load data into the warehouse.
2. Query it with SQL or a business intelligence tool.

### Exam cues

- If the question says managed data warehouse for SQL analysis, think Amazon Redshift, because it supports warehouse queries and business intelligence tools.

### Remember

- Amazon Redshift supports SQL-based tools.

> **Trap:** A business intelligence tool can query Redshift without being the data warehouse itself.
