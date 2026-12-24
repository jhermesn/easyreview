---
title: Preparing data in Unified Studio
level: associate
order: 40
facts:
  - id: query
    text: The query editor runs SQL on Amazon Athena and Amazon Redshift inside a project and can schedule queries.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/sql-query.html
  - id: etl
    text: Visual ETL builds flows by drag and drop and runs them on AWS Glue interactive sessions.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/visual-etl.html
  - id: script
    text: In Identity Center-based domains, you can view the code a Visual ETL flow generates and convert the flow to a notebook.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/visual-etl-identity-center-domains.html
  - id: permission-mode
    text: A Visual ETL job uses a fine-grained compute mode for row and column access, such as SageMaker Catalog subscriptions, or a compatibility mode for full-table access.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/identity-center-getting-started-visual-etl.html
  - id: notebooks
    text: Notebooks run SQL and Python cells, with Athena for Apache Spark as the default Spark runtime and EMR Serverless or Glue as other choices.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/notebooks.html
  - id: lakehouse
    text: The lakehouse architecture gives one Apache Iceberg compatible catalog over Amazon S3 data lakes and Redshift warehouses, with permissions checked by Lake Formation.
    source: https://docs.aws.amazon.com/sagemaker-lakehouse-architecture/latest/userguide/what-is-smlh.html
  - id: workflows
    text: Workflows use Apache Airflow, as MWAA serverless or provisioned, and IAM-based domains support only serverless.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/workflow-orchestration.html
  - id: visual-workflows
    text: Visual workflows order tasks in a directed acyclic graph that can run on a schedule.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/serverless-visual-workflows.html
  - id: git
    text: Projects can add Git repositories on GitHub, GitLab or Bitbucket to version artifacts such as queries and Visual ETL flows.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/working-with-repositories.html
  - id: dq-transform
    text: The Evaluate data quality transform checks data against DQDL rules while it flows through a Visual ETL job.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/evaluate-data-quality-transform.html
  - id: databrew
    text: AWS Glue DataBrew is a visual tool to clean and normalize data without writing code.
    source: https://docs.aws.amazon.com/databrew/latest/dg/what-is.html
  - id: wrangler
    text: SageMaker Data Wrangler, which prepares data and features for ML, is integrated into SageMaker Canvas.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler.html
cards:
  - id: sagemaker-unified-studio-025
    q: A team wants a repeatable Spark ETL pipeline in SageMaker Unified Studio, drawn visually rather than written by hand. What fits?
    a: "**Visual ETL**.\nIt builds the flow by drag and drop and runs it on Glue."
    facts: [etl]
  - id: sagemaker-unified-studio-026
    q: A Visual ETL job in SageMaker Unified Studio must read a table that was subscribed with column filters. Which compute permission mode is needed?
    a: "The **fine-grained** mode.\nCompatibility mode is for full-table access."
    trap: true
    facts: [permission-mode]
  - id: sagemaker-unified-studio-027
    q: An analyst wants to explore data with SQL and Python in the same SageMaker Unified Studio document. What fits?
    a: "A **notebook**.\nThe query editor is for SQL."
    facts: [notebooks, query]
  - id: sagemaker-unified-studio-028
    q: A SageMaker Unified Studio project must run a query, then an ETL job, then a notebook every night in order. What should be used?
    a: "A **workflow**.\nIt orders tasks as a graph on a schedule, using Airflow."
    facts: [workflows, visual-workflows]
  - id: sagemaker-unified-studio-029
    q: Analysts must query Amazon S3 data lake tables and Redshift warehouse data through one catalog without copying. What provides this?
    a: "The **lakehouse architecture** of SageMaker.\nBoth are reached as Iceberg tables."
    facts: [lakehouse]
  - id: sagemaker-unified-studio-031
    q: A SageMaker Unified Studio Visual ETL job should check each batch of records against rules while loading. What is added?
    a: "The **Evaluate data quality** transform with DQDL rules."
    facts: [dq-transform]
  - id: sagemaker-unified-studio-032
    q: A team needs history and branches for its SageMaker Unified Studio queries and ETL flows. What should it add to the project?
    a: "A **Git repository** on GitHub, GitLab or Bitbucket."
    facts: [git]
---
Unified Studio puts several preparation tools in one project. Pick the tool by who does the work and whether it must repeat.

### How it works

1. Find the data through the lakehouse catalog.
2. Explore it in the query editor or a notebook.
3. Turn the steps you keep into a Visual ETL flow or a scheduled query.
4. Order several steps in a workflow, and version the artifacts with Git.

| Need | Tool |
|---|---|
| SQL on Athena or Redshift | Query editor |
| Repeatable pipeline drawn visually | Visual ETL |
| Free exploration with code | Notebook |
| Several steps on a schedule | Workflow |
| Clean data without code | Glue DataBrew |
| Features for ML without much code | Data Wrangler in Canvas |

### Exam cues

- If the question says drag and drop pipeline that runs on Glue, think Visual ETL.
- If the question says mix SQL and Python for exploration, think notebooks.
- If the question says orchestrate queries, jobs and notebooks, think workflows.
- If the question says subscribed data with row or column restrictions in an ETL job, think fine-grained mode.

### Remember

- Workflows are Apache Airflow.
- IAM-based domains have only serverless workflows.
- Data Wrangler is part of SageMaker Canvas.

> **Trap:** Compatibility mode gives full-table access only, so a job on subscribed data with filters needs fine-grained mode.
