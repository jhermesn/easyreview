---
title: Choosing an orchestrator
level: associate
order: 10
facts:
  - id: scheduled-invocation
    text: EventBridge Scheduler invokes a target API once or on a recurring schedule; AWS recommends it over scheduled EventBridge rules.
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/using-eventbridge-scheduler.html
  - id: glue-dependencies
    text: AWS Glue workflows record the progress of Glue jobs and crawlers, with triggers expressing dependencies between them.
    source: https://docs.aws.amazon.com/glue/latest/dg/workflows_overview.html
  - id: cross-service-control
    text: Step Functions coordinates AWS service tasks with conditional choices, parallel processing and Retry or Catch error handling.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html
  - id: workflow-billing
    text: Step Functions Standard charges for state transitions, while Express charges for execution count and duration.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html
  - id: airflow-fit
    text: Provisioned Amazon MWAA runs Python Airflow workflows and supports AWS integrations and operators for other platforms.
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/what-is-mwaa.html
  - id: mwaa-options
    text: As of December 2026, MWAA Serverless accepts YAML workflow definitions and charges for task compute time; provisioned MWAA has hourly environment charges and supports Python DAGs directly.
    source: https://docs.aws.amazon.com/mwaa/latest/mwaa-serverless-userguide/what-is-mwaa-serverless.html
  - id: scheduled-sql
    text: "Redshift query editor v2 schedules SQL statements; Amazon EventBridge starts each scheduled run, which uses the Redshift Data API."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/query-editor-v2-schedule-query-create.html
  - id: athena-job-wait
    text: Step Functions Standard supports the Run a Job integration pattern for Athena, waiting for a query to finish before continuing.
    source: https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html
  - id: arrival-trigger
    text: An EventBridge event can start a Glue workflow when an S3 object arrives, allowing processing to follow irregular arrival times.
    source: https://docs.aws.amazon.com/glue/latest/dg/starting-workflow-eventbridge.html
  - id: glue-workflow-scope
    text: "A Glue workflow shows several crawlers, jobs and triggers as one graph, runs and monitors them together, and its triggers can start a job or crawler when another completes."
    source: https://docs.aws.amazon.com/glue/latest/dg/workflows_overview.html
  - id: athena-states
    text: "Athena GetQueryExecution takes a query execution ID and reports the state of that query as QUEUED, RUNNING, SUCCEEDED, FAILED or CANCELLED."
    source: https://docs.aws.amazon.com/cli/latest/reference/athena/get-query-execution.html
  - id: athena-start
    text: "Athena StartQueryExecution returns only a QueryExecutionId, the unique ID of the query it started."
    source: https://docs.aws.amazon.com/athena/latest/APIReference/API_StartQueryExecution.html
  - id: lambda-payload
    text: "The Step Functions Lambda integration returns the output of the function in the Payload field of the task result, so later states can use it."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-lambda.html
  - id: glue-run-result
    text: "A Glue job run is described by details such as its arguments, state, error message and execution time."
    source: https://docs.aws.amazon.com/glue/latest/webapi/API_JobRun.html
cards:
  - id: data-pipelines-001
    q: A pipeline must run AWS Glue, wait for an Athena query, then choose a publish step based on the result. Which orchestrator fits?
    a: Step Functions Standard. It coordinates AWS service tasks, waits for Athena completion and supports conditional choices.
    facts: [cross-service-control, athena-job-wait]
  - id: data-pipelines-002
    q: A pipeline contains only dependent AWS Glue jobs and crawlers. Which orchestration feature can track those components together?
    a: An AWS Glue workflow. Its triggers express dependencies and its run view records component progress.
    facts: [glue-dependencies]
  - id: data-pipelines-003
    q: An existing Apache Airflow pipeline uses Python DAG files and operators for external systems. Which Amazon MWAA option preserves that authoring model?
    a: Provisioned Amazon MWAA. It accepts Python DAGs directly and supports Airflow operators for other platforms.
    facts: [airflow-fit, mwaa-options]
  - id: data-pipelines-004
    q: Does Amazon MWAA Serverless accept the same workflow definition format as provisioned MWAA?
    a: No. Serverless uses YAML definitions; provisioned MWAA supports Python DAG files directly. Check conversion needs before moving existing DAGs.
    trap: true
    facts: [mwaa-options]
  - id: data-pipelines-005
    q: An infrequent Airflow-compatible pipeline can use YAML definitions. Which Amazon MWAA option avoids hourly idle environment charges?
    a: MWAA Serverless. Its charges follow task compute time, while provisioned MWAA has hourly environment charges.
    facts: [mwaa-options]
  - id: data-pipelines-006
    q: An AWS Glue pipeline receives input files at unpredictable times. What trigger choice follows actual data arrival?
    a: An EventBridge event for S3 object arrival starting the Glue workflow. Processing follows arrival rather than a fixed clock time.
    facts: [arrival-trigger]
  - id: data-pipelines-007
    q: A recurring Amazon Redshift report requires SQL execution without a broader pipeline. Which query editor v2 capability fits?
    a: Scheduled queries. Query editor v2 can run the SQL at recurring times.
    facts: [scheduled-sql]
  - id: data-pipelines-008
    q: A scheduled AWS API invocation grows into a pipeline with dependent tasks and recovery branches. Is EventBridge Scheduler alone the workflow definition?
    a: No. Keep Scheduler as the timed invocation and use Step Functions to coordinate dependent tasks and recovery branches.
    trap: true
    facts: [scheduled-invocation, cross-service-control]
  - id: data-pipelines-061
    q: "An ETL process uses only AWS Glue crawlers and jobs, and the jobs read Amazon S3, Amazon RDS and Amazon Redshift. Does it need Step Functions to run in order?"
    a: "No. The data sources do not matter: a Glue workflow orders the crawlers and jobs with triggers and monitors them in one graph. Step Functions fits when other AWS services are steps."
    trap: true
    facts: [glue-workflow-scope, cross-service-control]
  - id: data-pipelines-062
    q: "Code calls Amazon Athena StartQueryExecution and reads the results at once, but the call fails. What is missing?"
    a: "A check with GetQueryExecution until the state is SUCCEEDED. StartQueryExecution returns only an ID while the query can still be queued or running."
    facts: [athena-states, athena-start]
  - id: data-pipelines-063
    q: "A Step Functions workflow must branch on a row count computed in a task. Is a Lambda task or an AWS Glue job task easier to use for that value?"
    a: "Lambda. Its return value arrives in the task result. A Glue job run reports run details such as state and errors, so its script would have to store the value elsewhere."
    facts: [lambda-payload, glue-run-result]
---

An orchestrator tracks which processing step can run next. Choose it from the pipeline's dependencies and existing workflow code, then choose a timer or arrival event to start it.

### How it works

1. Decide whether the start condition is a clock time or an S3 arrival event.
2. Choose a workflow engine that supports the required tasks and authoring model.
3. Express dependencies and recovery behavior in that engine. Use a Standard workflow when Step Functions must wait for Athena completion.

| Requirement | Choice | Boundary |
| --- | --- | --- |
| One timed API invocation | EventBridge Scheduler | Put dependent processing in a workflow engine |
| Glue jobs and crawlers | Glue workflow | Its dependency graph covers Glue components |
| AWS service tasks with decisions and recovery | Step Functions | Choose integration patterns for each task |
| Existing Python Airflow DAGs and external operators | Provisioned MWAA | Hourly environment charges continue between runs |
| YAML Airflow workflows with intermittent use | MWAA Serverless | Check whether existing Python DAG logic fits YAML |
| Recurring Redshift SQL | Query editor v2 scheduled queries, started by EventBridge through the Data API | Use broader orchestration for cross-service dependencies |

### Exam cues

- If the question says keep Python Airflow DAGs with little rewriting, think provisioned MWAA, because it supports that definition format directly.
- If the question says coordinate Glue and Athena with conditional publication, think Step Functions Standard, because it combines service tasks and query completion waits.
- If the question says files arrive irregularly, think an EventBridge arrival trigger, because Glue can start processing when an object arrives.
- If the question says every step is a Glue job or crawler, think Glue workflow, because it needs no separate orchestrator.
- If the question says an Athena query is started from code, think the query ID and its state, because the start call does not wait for the result.

### Remember

- A DAG is a directed acyclic graph: tasks connected by dependencies without a cycle.
- MWAA Serverless uses YAML workflow definitions as of December 2026.
- Step Functions Standard bills by transitions; Express bills by execution count and duration.

> **Trap:** A timed invocation does not express the dependencies between processing steps. Starting a workflow and coordinating its tasks are separate decisions.
