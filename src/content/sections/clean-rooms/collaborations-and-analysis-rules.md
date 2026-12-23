---
title: Collaborations and analysis rules
level: professional
order: 10
facts:
  - id: in-place
    text: AWS Clean Rooms analyzes data at its original location and applies analysis rules without exposing unrestricted underlying datasets to collaborators.
    source: https://docs.aws.amazon.com/clean-rooms/latest/userguide/what-is.html
  - id: roles
    text: A collaboration assigns query, result-receiving and payment responsibilities; the query runner and compute payer can differ.
    source: https://docs.aws.amazon.com/clean-rooms/latest/userguide/what-is.html
  - id: configured
    text: A configured table can be associated with a collaboration before it has an analysis rule, but cannot be queried until a rule is configured.
    source: https://docs.aws.amazon.com/clean-rooms/latest/userguide/analysis-rules.html
  - id: combined
    text: A query can reference configured tables only when their analysis rule types match, and the most restrictive controls across those tables apply.
    source: https://docs.aws.amazon.com/clean-rooms/latest/userguide/analysis-rules.html
  - id: aggregation
    text: Aggregation rules allow COUNT, SUM and AVG over allowed columns and require output constraints based on minimum distinct values.
    source: https://docs.aws.amazon.com/clean-rooms/latest/userguide/analysis-rules-aggregation.html
  - id: list
    text: List rules return permitted row-level attributes for overlapping records and require an INNER JOIN to a table owned by the query runner, directly or transitively.
    source: https://docs.aws.amazon.com/clean-rooms/latest/userguide/analysis-rules-list.html
  - id: custom
    text: Custom rules can allow reviewed analysis templates or trust specified query-provider accounts to create queries without individual review.
    source: https://docs.aws.amazon.com/clean-rooms/latest/userguide/analysis-rules-custom.html
  - id: privacy
    text: Differential privacy is enabled with a custom rule and a collaboration policy; it adds noise to aggregate results, with query availability limited by privacy budget and noise settings.
    source: https://docs.aws.amazon.com/clean-rooms/latest/userguide/differential-privacy.html
  - id: encrypted
    text: "Cryptographic Computing for Clean Rooms keeps protected columns encrypted during queries but supports only limited SQL: JOIN and SELECT on protected columns, with no WHERE clauses or SUM and average functions on encrypted data."
    source: https://docs.aws.amazon.com/clean-rooms/latest/userguide/crypto-computing.html
  - id: ml
    text: Clean Rooms ML uses training data and seed data to create a lookalike segment without the parties sharing their underlying datasets.
    source: https://docs.aws.amazon.com/clean-rooms/latest/userguide/what-is.html
  - id: mapping
    text: An ID mapping workflow maps identifiers between sources and produces an ID mapping table for joining disparate identity data.
    source: https://docs.aws.amazon.com/clean-rooms/latest/userguide/glossary.html
  - id: comparisons
    text: For custom rules, AWS recommends minimum aggregation thresholds together with comparison controls, because a threshold alone does not restrict comparisons on quasi-identifying columns.
    source: https://docs.aws.amazon.com/clean-rooms/latest/userguide/analysis-rules-custom.html
  - id: aggregation-columns
    text: "A Clean Rooms aggregation rule lists the columns that the query runner may use in joins, and each output constraint names a column and the minimum number of its distinct values an output row must have, at least 2."
    source: https://docs.aws.amazon.com/clean-rooms/latest/userguide/analysis-rules-aggregation.html
  - id: aggregation-enforced
    text: "Clean Rooms enforces the aggregation constraint even when the query does not use the constrained column."
    source: https://docs.aws.amazon.com/clean-rooms/latest/userguide/analysis-rules-aggregation.html
cards:
  - id: clean-rooms-001
    q: Two AWS Clean Rooms members want joint counts while suppressing groups with too few distinct identifiers. Which analysis rule fits?
    a: Aggregation, with a minimum distinct-value output constraint.
    facts:
      - aggregation
  - id: clean-rooms-002
    q: AWS Clean Rooms must return approved attributes only for records overlapping the query runner's data. Which analysis rule fits?
    a: List. It returns permitted row-level attributes from the overlap and requires an INNER JOIN.
    facts:
      - list
  - id: clean-rooms-003
    q: Can associating a configured table with AWS Clean Rooms make it queryable without an analysis rule?
    a: No. Association is allowed, but queries require an analysis rule.
    facts:
      - configured
    trap: true
  - id: clean-rooms-004
    q: Can an AWS Clean Rooms query combine a table using an aggregation rule with one using a list rule?
    a: No. Referenced configured tables must have the same rule type.
    facts:
      - combined
    trap: true
  - id: clean-rooms-006
    q: Must every query under an AWS Clean Rooms custom rule have an individually reviewed template?
    a: No. A custom rule may trust specified query-provider accounts to create queries without individual review.
    facts:
      - custom
    trap: true
  - id: clean-rooms-007
    q: AWS Clean Rooms aggregate results need protection against attempts to infer an individual from query differences. Which capability fits?
    a: Differential privacy. Configure a custom rule and privacy policy to add noise and limit queries through the privacy budget.
    facts:
      - privacy
  - id: clean-rooms-008
    q: Does the AWS Clean Rooms member running a query have to pay its compute charge?
    a: No. The query runner and designated payer can differ.
    facts:
      - roles
    trap: true
  - id: clean-rooms-009
    q: AWS Clean Rooms datasets use different identifier systems. What can prepare them for identity-based joins?
    a: An ID mapping workflow and its resulting ID mapping table.
    facts:
      - mapping
  - id: clean-rooms-010
    q: Why should AWS Clean Rooms custom rules combine aggregation thresholds with comparison controls?
    a: Thresholds limit group size, while comparison controls restrict comparisons that could narrow results through quasi-identifying columns.
    facts:
      - comparisons
  - id: clean-rooms-011
    q: "Collaborators in AWS Clean Rooms encrypt a sales column with Cryptographic Computing and then want to SUM it. Does this work?"
    a: "No. Aggregate functions are not supported on encrypted data.\nC3R offers only a limited set of SQL on protected columns, built around JOIN and SELECT."
    facts: [encrypted]
    trap: true
  - id: clean-rooms-012
    q: "A table owner in AWS Clean Rooms must limit which column partners join on and return only groups of at least 50 distinct customers. Where are both set?"
    a: "In the **aggregation** analysis rule of the configured table. Join columns limit the joins, and an output constraint on the customer identifier sets the minimum of 50.\nThe threshold applies even if the query never uses that column."
    facts: [aggregation-columns, aggregation-enforced]
---
AWS Clean Rooms lets members analyze joint datasets under controls set by each data owner. The analysis rule determines whether results are aggregates, permitted overlapping attributes or outputs from approved custom analyses.

### How it works

1. Create a collaboration and assign who can query, receive results and pay for compute.
2. Configure tables and associate them with the collaboration. Add an analysis rule before querying.
   An aggregation rule names the allowed join columns and the column whose distinct values each output row must reach.
3. Use the same analysis rule type across the tables in a query. Each owner's restrictions apply, with the stricter controls limiting the result.
4. For custom analyses, choose reviewed templates or trusted query-provider accounts. Add appropriate output and comparison controls.
5. Where identifiers differ, use an ID mapping workflow to prepare identity joins.

| Rule | Fits | Boundary |
| --- | --- | --- |
| Aggregation | Counts, totals and averages | Minimum distinct-value output constraints |
| List | Approved attributes of overlapping records | Required INNER JOIN to query-runner data |
| Custom | Reviewed templates or trusted query providers | Owner-defined allowed analyses and privacy controls |

Differential privacy adds noise to aggregate results and limits query availability through a privacy budget. Cryptographic Computing for Clean Rooms keeps protected columns encrypted during queries, which limits the SQL: no WHERE clauses or aggregate functions on encrypted data. Clean Rooms ML creates lookalike segments from training and seed data without sharing the underlying datasets between parties.

### Exam cues

- If the question says only totals above a minimum group size may leave the collaboration, think aggregation, because output constraints suppress smaller groups.
- If the question says enrich matching records with approved attributes, think list, because it can return row-level overlap results.
- If the question says repeated aggregate comparisons could expose an individual, think differential privacy, because noise obscures individual contributions and the budget limits queries.
- If the question says data must stay encrypted even during the join, think Cryptographic Computing for Clean Rooms, because protected columns stay encrypted in the query. Its SQL support is limited.

### Remember

- A table association alone does not authorize queries.
- Referenced table rule types must match.
- A custom rule can trust query providers as an alternative to reviewing individual templates.

> **Trap:** Clean Rooms does not mean every result is an aggregate. A list rule can return permitted row-level attributes of overlapping records.

> **Trap:** A minimum group size alone does not restrict all comparisons on quasi-identifying columns. Pair custom-rule thresholds with comparison controls.
