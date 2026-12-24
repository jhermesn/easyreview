---
title: "Views and materialized views"
level: associate
order: 960
facts:
  - id: standard
    text: "A standard view stores a query definition and evaluates it whenever the view is referenced."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_VIEW.html
  - id: late
    text: "WITH NO SCHEMA BINDING creates a late-binding view that checks dependencies at query time; referenced relations must be schema-qualified and the schema must exist."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_VIEW.html
  - id: external
    text: "Views that reference Redshift Spectrum external tables must use late binding; a view can combine local and archived external data."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_VIEW.html
  - id: recreate
    text: "Late binding lets underlying tables be replaced without recreating the view, but missing objects, missing columns or lost grants can still break queries."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_VIEW.html
  - id: stored
    text: "A materialized view stores precomputed query results and suits repeated expensive joins or aggregations."
    source: https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-overview.html
  - id: freshness
    text: "Stored materialized results can become stale; refresh can be manual, automatic or scheduled."
    source: https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-overview.html
  - id: refresh-mode
    text: "Redshift chooses incremental refresh when supported by the definition; otherwise it recomputes the complete result."
    source: https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-refresh.html
  - id: auto-refresh
    text: "As of December 2026, ordinary auto-refreshable views support AUTO REFRESH YES INTERVAL from 60 to 86,400 seconds, with a default of 300 seconds; streaming views are excluded from custom intervals."
    source: https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-refresh.html
  - id: rewrite
    text: "Automatic query rewriting may use an eligible fresh materialized view even when a query names base tables; explicit queries of the materialized view can return stale stored data."
    source: https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-auto-rewrite.html
  - id: view-grant
    text: "Readers of a standard view need SELECT on the view rather than the underlying tables; the defining user needs access to the source objects."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_VIEW.html
  - id: editor
    text: "Query editor v2 edits and runs Redshift queries, visualizes results and shares work with a team."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/query-editor-v2.html
  - id: stacked
    text: "A materialized view can be defined on other materialized views, so one expensive join is computed once and several aggregations reuse it."
    source: https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-overview.html
  - id: generative-sql
    text: "Amazon Q generative SQL in query editor v2 writes SQL from a natural language prompt and the database schema; an administrator must turn it on, and AWS advises reviewing the SQL before running it."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/query-editor-v2-generative-ai.html
cards:
  - id: redshift-060
    q: "Amazon Redshift dashboards repeatedly execute expensive aggregations. Which view type can reuse computed results?"
    a: "A materialized view. Refresh it to meet the required freshness."
    facts: [stored, freshness]
  - id: redshift-061
    q: "An Amazon Redshift view references a Spectrum external table. Which binding mode is required?"
    a: "WITH NO SCHEMA BINDING, with schema-qualified relations."
    facts: [external, late]
  - id: redshift-062
    q: "Will an Amazon Redshift late-binding view still work after its source table is dropped and not replaced?"
    a: "No. Dependency checks happen when queried, so missing sources still fail."
    facts: [late, recreate]
    trap: true
  - id: redshift-063
    q: "An Amazon Redshift materialized view is queried directly after its base tables change. Are results necessarily current?"
    a: "No. Direct queries read the stored result, which can remain stale until refresh."
    facts: [rewrite, freshness]
    trap: true
  - id: redshift-064
    q: "Must an Amazon Redshift query explicitly name a materialized view to benefit from it?"
    a: "No. Automatic rewriting can use an eligible fresh materialized view for a query against base tables."
    facts: [rewrite]
    trap: true
  - id: redshift-065
    q: "Who chooses incremental versus full refresh for an Amazon Redshift materialized view?"
    a: "Redshift chooses based on the definition and supported constructs; unsupported cases need full recomputation."
    facts: [refresh-mode]
  - id: redshift-066
    q: "An Amazon Redshift report should expose only selected columns without table access. How can a standard view help?"
    a: "Define the selected columns in a view and grant SELECT on that view. Readers do not need SELECT on the base tables."
    facts: [view-grant, standard]
  - id: redshift-067
    q: "Can every Amazon Redshift materialized view use a custom AUTO REFRESH interval?"
    a: "No. Custom intervals apply to supported ordinary auto-refreshable views, excluding streaming views."
    facts: [auto-refresh]
    trap: true
  - id: redshift-198
    q: "Several Amazon Redshift reports group the same expensive join in different ways. How can materialized views avoid repeating the join?"
    a: "Store the join in one materialized view and build the aggregation views **on top of it**."
    facts: [stacked]
  - id: redshift-199
    q: "Analysts who know little SQL want to write Amazon Redshift queries from plain-language questions. Which feature helps, and what must they still do?"
    a: "**Amazon Q generative SQL** in query editor v2, once an administrator turns it on.\nThey should review the SQL before running it."
    facts: [generative-sql]
---
Amazon Redshift views provide a reusable query interface. A standard view runs its definition when queried; a materialized view stores results and introduces a freshness decision.

### How it works

1. Choose standard views for a query interface and materialized views for repeated costly computation.
2. Use late binding for Spectrum tables or replaceable dependencies, qualifying relation names with their schema.
3. Set a refresh method for materialized results. Redshift chooses incremental or full computation based on eligibility.
4. Inspect whether automatic rewriting uses a fresh materialized view when applications keep querying base tables.

| View type | Stored result | Main boundary |
| --- | --- | --- |
| Standard | No | Runs its query on reference |
| Late-binding | No | Source checks happen at query time |
| Materialized | Yes | Requires refresh for freshness |

### Exam cues

- If the question says repeated heavy dashboard aggregation, think a materialized view, because it stores precomputed results.
- If the question says rebuild tables without recreating a view, think late binding, because dependencies are checked at query time.
- If the question says generate Redshift SQL from natural language, think Amazon Q generative SQL in query editor v2, because it uses the prompt and the schema.
- If the question says many aggregations over one costly join, think materialized views on a materialized view, because the join is computed once.

### Remember

- Direct materialized-view reads can be stale.
- Automatic rewriting uses fresh eligible materialized views.
- Ordinary custom refresh intervals range from 60 to 86,400 seconds; default is 300 seconds.
- Generative SQL must be turned on by an administrator.

> **Trap:** Late binding postpones dependency checks. It does not supply missing tables, columns or permissions.
