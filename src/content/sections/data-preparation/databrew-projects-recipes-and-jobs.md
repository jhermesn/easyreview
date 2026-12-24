---
title: DataBrew projects, recipes and jobs
level: associate
order: 10
facts:
  - id: dataset
    text: "A DataBrew dataset can read Amazon S3, the Data Catalog, JDBC sources such as Redshift and Snowflake, Amazon AppFlow flows that land in S3, or AWS Data Exchange products."
    source: https://docs.aws.amazon.com/databrew/latest/dg/supported-data-connection-sources.html
  - id: project
    text: "A DataBrew project develops a recipe interactively on a sample of a dataset; publishing the recipe makes it available to jobs that process the entire dataset."
    source: https://docs.aws.amazon.com/databrew/latest/dg/projects.html
  - id: sample
    text: The default DataBrew project preview uses the first 500 rows, rather than the entire dataset.
    source: https://docs.aws.amazon.com/databrew/latest/dg/projects.html
  - id: ordered-steps
    text: "A DataBrew recipe runs its steps in the listed order; a recipe job needs a published version, and the steps can be downloaded for reuse."
    source: https://docs.aws.amazon.com/databrew/latest/dg/recipes.html
  - id: separate-output
    text: "A DataBrew recipe job reads the source without changing it, writes to outputs such as S3, Redshift, Snowflake or a JDBC database, and runs on demand or on a schedule, including cron."
    source: https://docs.aws.amazon.com/databrew/latest/dg/jobs.recipe.html
  - id: structure
    text: DataBrew structure actions include nesting and unnesting, grouping, joining, pivoting, unpivoting and union.
    source: https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.data-structure.html
  - id: dynamic-paths
    text: "DataBrew parameterized S3 paths use regular expressions or path parameters to span files and folders, such as date-named ones, in one dataset."
    source: https://docs.aws.amazon.com/databrew/latest/dg/datasets.multiple-files.html
  - id: step-functions
    text: "Step Functions can start a DataBrew job run, and its .sync pattern waits for the job."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-databrew.html
  - id: no-code
    text: "DataBrew is a visual tool with over 250 prebuilt transformations that analysts and data scientists can apply without writing code."
    source: https://aws.amazon.com/glue/features/databrew/
  - id: billing
    text: "DataBrew bills interactive sessions per 30-minute session and jobs for the time the nodes run."
    source: https://aws.amazon.com/glue/pricing/
  - id: state-events
    text: "DataBrew sends job state change events to EventBridge on a best-effort basis."
    source: https://docs.aws.amazon.com/eventbridge/latest/ref/events-ref-databrew.html
cards:
  - id: data-preparation-001
    q: An AWS Glue DataBrew preview looks correct. What runs those transformations against the entire dataset?
    a: A recipe job using a published recipe version. The interactive project works on a sample.
    facts: ["project", "ordered-steps"]
  - id: data-preparation-002
    q: In AWS Glue DataBrew, which object stores source connection details and which stores ordered transformations?
    a: The dataset stores access details; the recipe stores the transformation sequence.
    facts: ["dataset", "ordered-steps"]
  - id: data-preparation-003
    q: An AWS Glue DataBrew user saves recipe edits but has not published them. Are those edits ready for a recipe job?
    a: No. Publish a recipe version before using it in a recipe job.
    trap: true
    facts: ["ordered-steps"]
  - id: data-preparation-004
    q: Does a clean AWS Glue DataBrew default preview prove that later rows have no unusual values?
    a: No. The preview contains the first 500 rows by default, so it does not establish what later rows contain.
    trap: true
    facts: ["sample"]
  - id: data-preparation-005
    q: An AWS Glue DataBrew job writes cleaned records to S3. Does it overwrite the source records as part of reading them?
    a: No. It reads the source without modifying it and writes to the configured output destination.
    trap: true
    facts: ["separate-output"]
  - id: data-preparation-007
    q: An AWS Glue DataBrew recipe job must run repeatedly at a specified time. Which built-in feature fits?
    a: A DataBrew job schedule. It supports recurring execution and cron expressions.
    facts: ["separate-output"]
  - id: data-preparation-065
    q: "A pipeline must run an AWS Glue DataBrew job and continue only after it ends. Which orchestration fits?"
    a: "A Step Functions task with the DataBrew .sync pattern, which waits for the job run."
    facts: ["step-functions"]
  - id: data-preparation-066
    q: "Each day lands in its own date-named S3 folder. How can one AWS Glue DataBrew dataset cover them?"
    a: "Use a parameterized S3 path, with a regular expression or path parameter for the changing part."
    facts: ["dynamic-paths"]
  - id: data-preparation-068
    q: "An AWS Glue DataBrew user edits a project but runs no job. Is that free of charge beyond any trial?"
    a: "No. Interactive sessions are billed per 30-minute session, separately from job run time."
    facts: ["billing"]
    trap: true
---
AWS Glue DataBrew separates interactive recipe development from job execution. A dataset describes access, a project previews transformations, and a published recipe drives a full dataset job.

### How it works

1. Define the dataset connection, using a parameterized S3 path when files arrive in date folders, and open it in a project.
2. Apply transformations to the sample. Their order becomes the recipe's execution order.
3. Publish a recipe version, then configure a recipe job and its output destination.
4. Run the job immediately, on a schedule or from a Step Functions task. State changes reach EventBridge. The job reads the source and writes transformed results separately.

Choose DataBrew when people prepare data visually without code. Interactive sessions and job runs are billed separately.

| Object | Purpose |
|---|---|
| Dataset | Describe access to source records |
| Project | Develop transformations interactively on a sample |
| Recipe | Store the ordered transformations and published versions |
| Recipe job | Apply a published recipe to the entire dataset |

### Exam cues

- If the question says preview changes before processing all records, think project, because its interactive view uses a sample.
- If the question says reuse a stable transformation sequence, think published recipe version, because jobs consume published recipes.
- If the question says repeat the same job at a chosen time, think DataBrew schedule, because it supports recurring execution.

### Remember

- The default project preview contains the first 500 rows.
- Recipe steps execute in order.
- A recipe job reads the source without changing it.

> **Trap:** Saving interactive work does not make every edit available to recipe jobs. Publish the version that the job should use.
