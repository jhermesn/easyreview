---
title: "DynamicFrame transforms and matching"
level: associate
order: 50
facts:
  - id: records
    text: "DynamicFrames use self-describing records and represent inconsistent field types explicitly as choice types instead of requiring an initial fixed schema."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-crawler-pyspark-extensions-dynamic-frame.html
  - id: resolve
    text: "resolveChoice can cast values, retain types in separate columns with make_cols, retain types in a struct with make_struct, or select a target type with project."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-crawler-pyspark-extensions-dynamic-frame.html
  - id: mapping
    text: "apply_mapping renames and converts the listed fields and leaves unlisted fields out; the filter method returns only the records that satisfy a supplied function."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-crawler-pyspark-extensions-dynamic-frame.html
  - id: relationalize
    text: "relationalize unnests columns and pivots arrays into multiple frames with generated join keys, preparing nested data for relational storage."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-crawler-pyspark-extensions-dynamic-frame.html
  - id: unnest
    text: "unnest promotes nested objects to top-level fields in a new DynamicFrame."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-crawler-pyspark-extensions-dynamic-frame.html
  - id: conversion
    text: "toDF converts a DynamicFrame to a Spark DataFrame and can resolve choices during conversion; fromDF converts back and expects duplicate column names to be resolved."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-crawler-pyspark-extensions-dynamic-frame.html
  - id: matching
    text: "FindMatches learns from labeled source records to find matching entities even without a common unique ID or exactly matching fields."
    source: https://docs.aws.amazon.com/glue/latest/dg/machine-learning.html
  - id: catalog-update
    text: "enableUpdateCatalog allows jobs to add catalog partitions; UPDATE_IN_DATABASE overwrites schema by default, while LOG preserves schema and adds partitions only for equivalent or subset schemas."
    source: https://docs.aws.amazon.com/glue/latest/dg/update-from-job.html
  - id: recipes
    text: "Glue Studio supports a Data Preparation Recipe node from Glue 4.0 with Python; it can import DataBrew recipes, but recipe JOIN and UNION operations must use separate Studio transform nodes."
    source: https://docs.aws.amazon.com/glue/latest/dg/glue-studio-data-preparation.html
  - id: drop-nulls
    text: "DropNullFields drops fields of NullType, meaning fields that are null or missing in every record of the DynamicFrame."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-crawler-pyspark-transforms-DropNullFields.html
  - id: precision-recall
    text: "FindMatches has a precision-recall setting: a higher value favors precision, needing more evidence to call two records a match; a lower value favors recall; more labeled data improves both."
    source: https://docs.aws.amazon.com/glue/latest/dg/machine-learning-precision-recall-tradeoff.html
  - id: accuracy-cost
    text: "FindMatches has an accuracy-cost setting: a higher value searches more thoroughly for matches and takes more time; a lower value uses fewer resources and finds fewer matches."
    source: https://docs.aws.amazon.com/glue/latest/dg/machine-learning-accuracy-cost-tradeoff.html
  - id: join-map
    text: "The join method does an equality join of two DynamicFrames on the keys you name; the map method applies a function to every record and returns a new DynamicFrame."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-crawler-pyspark-extensions-dynamic-frame.html
  - id: create-table
    text: "A job can create a new catalog table with its partitions while it writes to S3: call getSink with enableUpdateCatalog and name the database and table in setCatalogInfo."
    source: https://docs.aws.amazon.com/glue/latest/dg/update-from-job.html#update-from-job-creating-new-tables
  - id: update-limits
    text: "Catalog updates from a job work only for S3 targets in JSON, CSV, Avro or Parquet, and Parquet needs the Glue optimized Parquet writer."
    source: https://docs.aws.amazon.com/glue/latest/dg/update-from-job.html
cards:
  - id: glue-038
    q: "An AWS Glue source has both text and numeric values in one field. How can it retain both types without an initial fixed schema?"
    a: "Use a DynamicFrame. It represents the mixed field as a choice type."
    facts: ["records"]
  - id: glue-039
    q: "An AWS Glue DynamicFrame must retain each observed type in a separate column. Which resolveChoice action fits?"
    a: "make_cols. Use make_struct when the types should remain inside one structured field."
    facts: ["resolve"]
  - id: glue-040
    q: "An AWS Glue apply_mapping operation names only three input fields. What happens to the others?"
    a: "They are omitted from the new DynamicFrame."
    facts: ["mapping"]
    trap: true
  - id: glue-041
    q: "An AWS Glue job must turn nested arrays into relational tables linked to a root table. Which transform fits?"
    a: "relationalize. It pivots arrays into frames with generated join keys."
    facts: ["relationalize"]
  - id: glue-042
    q: "An AWS Glue job only needs nested objects promoted to top-level fields. Which transform fits?"
    a: "unnest. It returns a flattened DynamicFrame."
    facts: ["unnest"]
  - id: glue-043
    q: "An AWS Glue job finds approximate matches despite spelling differences and no shared identifier. What feature and training input fit?"
    a: "FindMatches with labeled source examples that identify matches and nonmatches."
    facts: ["matching"]
  - id: glue-044
    q: "An AWS Glue job must register partitions without overwriting the catalog schema. Which settings fit?"
    a: "enableUpdateCatalog=true and updateBehavior=LOG. The output schema must match or be a subset of the catalog schema."
    facts: ["catalog-update"]
  - id: glue-045
    q: "Can AWS Glue Studio import a DataBrew recipe containing JOIN and UNION steps directly into a recipe node?"
    a: "No. Use the separate Glue Studio Join and Union nodes around the recipe node."
    facts: ["recipes"]
    trap: true
  - id: glue-104
    q: "AWS Glue FindMatches must rarely merge two different customers. Which way should the precision-recall setting move?"
    a: "Higher, toward precision. It then needs more evidence before calling two records a match."
    facts: ["precision-recall"]
  - id: glue-105
    q: "AWS Glue FindMatches is too expensive and some missed matches are acceptable. Which setting changes?"
    a: "Lower the accuracy-cost value. It uses fewer resources and finds fewer matches."
    facts: ["accuracy-cost"]
  - id: glue-138
    q: "An AWS Glue job must add customer attributes from a second dataset, then compute a new field in each record. Which DynamicFrame methods fit?"
    a: "`join` on the shared key, then `map` with a function that changes each record."
    facts: [join-map]
  - id: glue-139
    q: "An AWS Glue job writes a new dataset to Amazon S3 and the table does not exist in the Data Catalog. Is a crawler needed to create it?"
    a: "No. Use `getSink` with `enableUpdateCatalog`, and name the new table in `setCatalogInfo`."
    trap: true
    facts: [create-table]
  - id: glue-140
    q: "An AWS Glue job writes ORC files to Amazon S3 and uses enableUpdateCatalog. Why is the catalog not updated?"
    a: "Catalog updates support only JSON, CSV, Avro and Parquet on S3 targets. Run a crawler for ORC, or write Parquet."
    trap: true
    facts: [update-limits]
---
AWS Glue DynamicFrames keep inconsistent source types visible until a transformation resolves them. Choose transforms according to the target shape, then convert to a Spark DataFrame when its API is needed.

### How it works

1. Read self-describing records and inspect choice types. Resolve each mixed field by casting or retaining its alternatives.
2. Map fields, filter records and drop all-null fields with DropNullFields before writing. A field with even one value stays. Use `unnest` for top-level fields or `relationalize` for linked frames.
3. Convert with `toDF` when using Spark DataFrame operations; use `fromDF` to return after resolving duplicate names.
4. For supported catalog writes, enable catalog updates and choose whether schema replacement is intended. The same options can create a table that does not exist yet.

| Transform | Result | Distinction |
|---|---|---|
| apply_mapping | Selected names and types | Unspecified fields disappear |
| unnest | Top-level fields | Returns one DynamicFrame |
| relationalize | Linked frames | Pivots arrays with join keys |
| join | One frame from two | Equality match on named keys |
| map | Changed records | Your function runs on every record |
| FindMatches | Learned entity matches | Does not depend on exact equality |

Tune FindMatches by the costlier mistake. Favor precision when a false match hurts and recall when a missed match hurts; the accuracy-cost setting trades search effort for money.

Glue Studio can reuse supported DataBrew recipes in a Data Preparation Recipe node. Put Join and Union operations in their separate visual nodes.

### Exam cues

- If the question says one field contains several types, think choice resolution, because a DynamicFrame preserves that inconsistency explicitly.
- If the question says nested arrays must become linked relational tables, think relationalize, because it generates frames and join keys.
- If the question says entities differ in spelling and lack a shared ID, think FindMatches, because labeled examples teach approximate matching.

- If the question says make new job output queryable without a crawler, think `enableUpdateCatalog`, because the job itself creates the table and partitions.

### Remember

- Catalog updates from a job: S3 targets in JSON, CSV, Avro or Parquet.
- `make_cols` separates types; `make_struct` keeps them in a struct.
- Catalog updates default to `UPDATE_IN_DATABASE` when enabled.
- `LOG` preserves schema but requires an equivalent or subset output schema for new partitions.
- Recipe nodes require Python and Glue 4.0 or later.

> **Trap:** Enabling catalog updates without explicitly choosing a behavior can overwrite the table schema. `LOG` is the schema-preserving choice.
