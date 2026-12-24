---
title: Pipeline steps and choosing an orchestrator
level: associate
order: 10
facts:
  - id: dag
    text: A SageMaker AI pipeline is a directed acyclic graph of steps, and passing one step's output as input to another creates a data dependency that shapes the graph.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/pipelines-overview.html
  - id: depends-on
    text: A DependsOn attribute makes a pipeline step wait for another step even when no data passes between them.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/build-and-manage-steps.html#build-and-manage-custom-dependency
  - id: step-types
    text: Pipeline step types include Processing, Training, Tuning, Transform, Model, Condition, Lambda, Callback, ClarifyCheck, QualityCheck, EMR, Notebook Job and Fail.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/build-and-manage-steps-types.html
  - id: check-containers
    text: "The QualityCheck step runs the Model Monitor container and the ClarifyCheck step runs the SageMaker Clarify container."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/build-and-manage-steps-types.html
  - id: check-closed
    text: "Amazon SageMaker Clarify and Model Monitor are no longer open to new customers since July 30, 2026."
    source: https://aws.amazon.com/sagemaker/ai/features/
  - id: check-replacement
    text: "AWS advises replacing pipeline steps that use SageMaker Clarify with a processing step that computes the metrics."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-availability-change.html
  - id: condition
    text: A Condition step runs one list of steps when its conditions are true and another when they are false, and Pipelines does not support nested condition steps.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/build-and-manage-steps-types.html#step-type-condition
  - id: property-file
    text: A property file stores JSON output of a processing step, and JsonGet reads a value from it so a condition step can decide on a metric.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/build-and-manage-propertyfile.html
  - id: callback
    text: A Callback step sends a token to an Amazon SQS queue and waits until the external process returns it with SendPipelineExecutionStepSuccess or SendPipelineExecutionStepFailure.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/build-and-manage-steps-types.html#step-type-callback
  - id: caching
    text: Step caching is off by default and reuses the output of an earlier successful run of the same pipeline step, within a timeout you set, when configuration and inputs match.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/pipelines-caching.html
  - id: parameters
    text: Pipeline parameters are variables with default values that each execution can override, without editing the pipeline definition.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/build-and-manage-parameters.html
  - id: lineage
    text: Pipelines is a serverless orchestrator for ML workflows, keeps a history of pipeline updates and executions, and works with SageMaker ML Lineage Tracking.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/pipelines.html
  - id: projects
    text: SageMaker Projects set up code repositories, CI/CD and pipelines from templates stored in Amazon S3, in Service Catalog or provided by SageMaker AI, and a pipeline can run without a project.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-projects-whatis.html
  - id: codepipeline
    text: A project from a SageMaker AI template can include a CodePipeline or Jenkins pipeline that runs the SageMaker AI pipeline each time new code is checked in.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-projects-whatis.html
  - id: passrole
    text: Creating a pipeline needs iam:PassRole on the pipeline execution role, and that role needs iam:PassRole for any different role that a step uses.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/build-and-manage-access.html
  - id: human-approval
    text: "A condition step evaluates a model automatically, while a person signs off by changing the status of a version registered as PendingManualApproval."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-approve.html
  - id: emr
    text: "The EMR step runs work on an existing Amazon EMR cluster, given by its ID, or on a cluster that the pipeline creates and terminates."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/build-and-manage-steps-types.html
  - id: integrations-policy
    text: "The managed policy AmazonSageMakerPipelinesIntegrations grants a pipeline role the permissions commonly needed for Lambda, Callback and EMR steps."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/security-iam-awsmanpol-pipelines.html
cards:
  - id: sagemaker-mlops-001
    q: A SageMaker pipeline must register a model only when the evaluation metric passes a threshold. Which steps and feature do this?
    a: "A processing step writes the metric to a **property file**, and a **Condition** step reads it with `JsonGet`.\nThe true branch registers the model."
    facts: [property-file, condition]
  - id: sagemaker-mlops-002
    q: In a SageMaker pipeline, step B must start after step A but uses none of A's outputs. How is this set?
    a: "With **DependsOn** on step B.\nOnly passed outputs create an order on their own."
    facts: [depends-on, dag]
  - id: sagemaker-mlops-003
    q: A SageMaker pipeline must wait for a data job that runs outside the pipeline and reports back when done. Which step fits?
    a: "A **Callback** step.\nIt puts a token on an SQS queue and waits for the success or failure API call."
    facts: [callback]
  - id: sagemaker-mlops-004
    q: A SageMaker pipeline is run again with unchanged inputs, yet the long training step trains again. What is the likely cause?
    a: "**Step caching** is not turned on for the step.\nIt is off by default and needs a timeout that the earlier successful run still falls within."
    trap: true
    facts: [caching]
  - id: sagemaker-mlops-005
    q: The same SageMaker pipeline must run with a different dataset and instance type without a new definition. What should be used?
    a: "**Pipeline parameters**.\nThey have defaults that each execution can override."
    facts: [parameters]
  - id: sagemaker-mlops-006
    q: Source code changes must be built and then start model training in SageMaker AI. Does CodePipeline replace SageMaker Pipelines here?
    a: "No. **CodePipeline** reacts to the code change and runs the **SageMaker pipeline**.\nThe ML steps stay in the SageMaker pipeline."
    trap: true
    facts: [codepipeline]
  - id: sagemaker-mlops-007
    q: A team creates a SageMaker pipeline whose steps use an IAM role other than the pipeline execution role. Which permission is easy to miss?
    a: "**iam:PassRole** for each step role, on the pipeline execution role.\nThe caller also needs PassRole for the execution role."
    facts: [passrole]
  - id: sagemaker-mlops-008
    q: Every new ML team needs the same repository, CI/CD and SageMaker pipeline setup. Which feature provides it from templates?
    a: "**SageMaker Projects**.\nTemplates come from SageMaker AI, Amazon S3 or Service Catalog."
    facts: [projects]
  - id: sagemaker-mlops-009
    q: Must a team create a SageMaker Project before it can use SageMaker Pipelines?
    a: "No. A pipeline is created and run on its own.\nA project adds repositories, CI/CD and templates around it."
    trap: true
    facts: [projects]
  - id: sagemaker-mlops-010
    q: ML training workflows need a serverless orchestrator with execution history and lineage tracking built around model jobs. What fits on AWS?
    a: "**SageMaker Pipelines**.\nIt runs ML steps as a graph and works with ML Lineage Tracking."
    facts: [lineage, dag]
  - id: sagemaker-mlops-082
    q: "A SageMaker pipeline must let a compliance officer decide whether a trained model goes live. Is a Condition step enough?"
    a: "No. A Condition step acts on **values**, such as a metric.\nRegister the version as **PendingManualApproval** and let the officer change its status."
    trap: true
    facts: [human-approval, condition]
  - id: sagemaker-mlops-083
    q: "A nightly SageMaker pipeline needs one large Spark job and no cluster should stay up afterwards. How is this set?"
    a: "Use an **EMR step** with a **cluster configuration**.\nThe pipeline creates and terminates the cluster. A cluster ID would reuse a running one."
    facts: [emr]
  - id: sagemaker-mlops-084
    q: "A SageMaker pipeline runs its training steps, but its new EMR step fails with access denied. What should the pipeline role get?"
    a: "The permissions in **AmazonSageMakerPipelinesIntegrations**.\nIt covers EMR, Lambda and Callback steps."
    facts: [integrations-policy]
---
A SageMaker AI pipeline turns data preparation, training, evaluation and registration into one repeatable run. Think of it as a graph of jobs in which data passed between steps decides the order.

### How it works

1. You define steps and parameters with the SDK, the visual editor or JSON.
2. Steps that depend on no other step start right away. Passed outputs and `DependsOn` set the order of the rest.
3. An evaluation step writes metrics to a property file.
4. A Condition step reads them and registers the model, or goes to another branch such as a Fail step.
5. With caching on, a rerun reuses matching earlier results.

| Need | Step |
|---|---|
| Prepare data or evaluate | Processing |
| Train or search hyperparameters | Training, Tuning |
| Offline predictions | Transform |
| Create or register a model | Model |
| Short custom code | Lambda |
| Wait for outside work | Callback |
| Data, quality, bias checks | QualityCheck, ClarifyCheck (existing customers); for new ones, Processing with your own check plus Condition |
| Spark on a cluster, a notebook | EMR, Notebook Job |
| Stop with a message | Fail |

| Tool | Role |
|---|---|
| SageMaker Pipelines | Orchestrates the ML steps |
| CodePipeline | Reacts to code changes and can start the ML pipeline |
| SageMaker Projects | Sets up repositories, CI/CD and pipelines from templates |

### Exam cues

- If the question says register only when a metric is good enough, think Condition step with a property file, because it branches on the value.
- If the question says wait for an external system to report back, think Callback step, because it waits for a token.
- If the question says avoid paying again for unchanged steps, think step caching, because it reuses successful outputs.
- If the question says ML workflow with lineage and least infrastructure, think SageMaker Pipelines.
- If the question says a person must approve the model, think PendingManualApproval in the Model Registry, because a Condition step only evaluates values.
- If the question says run existing Spark work inside the ML pipeline, think EMR step, because it uses a running cluster or manages a temporary one.

### Remember

- Caching is off by default, needs a timeout and stays inside one pipeline.
- Condition steps cannot be nested.
- Steps use the pipeline execution role unless a step gets its own.
- EMR step: cluster ID to reuse, cluster configuration to create.

> **Trap:** CodePipeline reacts to code changes and starts the run. It does not express the data dependencies between training jobs.
