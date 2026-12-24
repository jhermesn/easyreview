---
title: Versioning, testing and releasing data pipelines
level: associate
order: 60
facts:
  - id: glue-git
    text: AWS Glue Studio can sync script and visual jobs with Git repositories such as GitHub, GitLab, Bitbucket and CodeCommit; notebooks are not supported.
    source: https://docs.aws.amazon.com/glue/latest/dg/edit-job-add-source-control-integration.html
  - id: glue-docker
    text: AWS Glue provides Docker images to develop and test jobs locally, including unit tests with pytest.
    source: https://docs.aws.amazon.com/glue/latest/dg/develop-local-docker-image.html
  - id: docker-gaps
    text: The local AWS Glue container does not support job bookmarks or AWS Glue Data Quality, among other features.
    source: https://docs.aws.amazon.com/glue/latest/dg/develop-local-docker-image.html
  - id: data-quality
    text: AWS Glue Data Quality evaluates data against rules written in DQDL and can identify the records that lowered the score.
    source: https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html
  - id: script-location
    text: A Glue job definition names the S3 location of its script, and a script location parameter can override it.
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html
  - id: run-arguments
    text: Arguments set on a Glue job run override the job's default arguments, while non-overridable arguments win over both.
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html
  - id: glue-iac
    text: CloudFormation has resource types for Glue jobs, crawlers, databases and triggers, such as AWS::Glue::Job and AWS::Glue::Crawler.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/AWS_Glue.html
  - id: dag-sync
    text: MWAA copies new and changed objects from the dags folder of its S3 bucket to the schedulers and workers every 30 seconds.
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html
  - id: requirements-version
    text: In MWAA, a changed requirements.txt takes effect by uploading it to the versioned S3 bucket and selecting that file version in the environment settings.
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html
cards:
  - id: testing-in-pipelines-031
    q: A team edits AWS Glue jobs in Glue Studio and needs review and history for them in Git. What can it use?
    a: "The Git integration of Glue Studio, pushing and pulling jobs to a repository.\nIt covers script and visual jobs, not notebooks."
    facts: [glue-git]
  - id: testing-in-pipelines-032
    q: A CI build must unit test AWS Glue PySpark transformations without starting Glue jobs. What fits?
    a: "Run `pytest` in the AWS Glue Docker image."
    facts: [glue-docker]
  - id: testing-in-pipelines-033
    q: A test suite in the local AWS Glue Docker image passes. Can it also prove that job bookmarks and Data Quality rules behave correctly?
    a: "No. Those features are not supported in the container.\nTest them with a job run in a non-production account."
    trap: true
    facts: [docker-gaps]
  - id: testing-in-pipelines-034
    q: A data pipeline release must stop when a sample output in staging has null keys or duplicates. Which AWS Glue feature expresses these checks?
    a: "**AWS Glue Data Quality** with DQDL rules.\nIt scores the dataset and points to the failing records."
    facts: [data-quality]
  - id: testing-in-pipelines-035
    q: A release must rerun an AWS Glue job for one past date without editing the job definition. How is the date passed?
    a: "As an argument of the job run, which overrides the default argument.\nA non-overridable argument cannot be changed this way."
    facts: [run-arguments]
---
A data pipeline release changes code and also touches data that already exists. Version everything that defines the pipeline, test it on safe data, and promote it through the same stages as application code.

### How it works

1. Keep Glue scripts, DAGs, SQL, state machine definitions and infrastructure code in Git with reviews.
2. Unit test transformations on small inputs in the build.
3. Deploy to a staging account with infrastructure as code and run the job on sample data.
4. Check the output with data quality rules.
5. Promote to production and keep a way to rerun past periods.

| Change | How it reaches the service |
|---|---|
| Glue script | Upload to S3 and point the job at it |
| Glue job, crawler, trigger | CloudFormation or CDK |
| MWAA DAG | Copy to the `dags` folder |
| MWAA Python packages | New `requirements.txt` version and an environment update |

Make each run safe to repeat: pass the period as a job argument and write output so that a rerun replaces it instead of adding to it. For breaking schema changes, write to a new table or prefix and move consumers over.

### Exam cues

- If the question says test Glue code locally in CI, think the Glue Docker image with `pytest`.
- If the question says validate data, not code, think Glue Data Quality.
- If the question says deploy DAGs, think S3, because MWAA syncs from the bucket.

### Remember

- DAG files sync from S3; dependencies need an environment update.
- Job run arguments override defaults, except non-overridable ones.
- The local Glue container has no job bookmarks or Data Quality.

> **Trap:** Green unit tests do not show that the data is right. Check the output of a run.

> **Trap:** Uploading `requirements.txt` alone installs nothing.
