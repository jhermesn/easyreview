---
title: Training, registering and retraining a model
level: associate
order: 260
facts:
  - id: start
    text: "EventBridge can start a SageMaker pipeline execution on a schedule or on events, such as a new file in an S3 bucket."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/pipeline-eventbridge.html
  - id: steps
    text: "A SageMaker pipeline is a DAG of steps: for example a processing step, a training step, an evaluation step, a condition step that stops the run when the model misses the criterion, and a step that registers the model version."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/pipelines-overview.html
  - id: spot
    text: "Managed Spot training can cost up to 90% less than On-Demand; with checkpoints copied to S3, an interrupted job resumes from the last one."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-managed-spot-training.html
  - id: retry
    text: "A pipeline step retry policy can retry supported steps, such as processing and training, after errors like throttling or internal faults."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/pipelines-retry-policy.html
  - id: events
    text: "SageMaker AI sends EventBridge events when a model package changes state and when a pipeline or a pipeline step changes status; a failed step event carries the failure reason."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/automating-sagemaker-with-eventbridge.html
  - id: approval
    text: "In SageMaker AI project templates, approving a model version starts CI/CD deployment, and changing an approved version to rejected deploys the latest version that is still approved."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-approve.html#model-registry-approve
  - id: template
    text: "The model deployment project template uses CodePipeline to deploy CloudFormation stacks to staging and then production, with a manual approval between them."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-projects-templates-sm.html
  - id: xaccount
    text: "For another account to deploy a registered model version, the model group, the ECR repository of the inference image and the S3 bucket with the model each need a cross-account policy, and the training output must be encrypted with a KMS key."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-deploy.html
  - id: feature-store
    text: "A Feature Store feature group can have an online store, which keeps only the latest records, and an offline store, which keeps the history for training and batch inference."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html
  - id: lineage
    text: "SageMaker ML Lineage Tracking records datasets, training jobs, pipelines, models and endpoints, so you can find the artifacts used to train a model."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking.html
  - id: monitor-closed
    text: "New customers cannot start using SageMaker Model Monitor; AWS points to open-source monitoring solutions that analyze captured inference data on a schedule, with CloudWatch metrics and alarms."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html
  - id: guardrails
    text: "SageMaker AI deployment guardrails shift traffic to a new fleet and roll back automatically when a CloudWatch alarm you chose trips."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails.html
  - id: mwaa
    text: "Amazon MWAA is managed Apache Airflow, for workflows written in Python."
    source: https://docs.aws.amazon.com/mwaa/latest/userguide/what-is-mwaa.html
  - id: sfn
    text: "Step Functions has an optimized SageMaker AI integration that can create a training job and wait for it to finish."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/connect-sagemaker.html
diagrams:
  - id: mlops-retraining-pipeline
    title: A trigger trains and registers a model, approval deploys it, and drift starts the loop again
    facts: [start, steps, spot, retry, events, approval, template, xaccount, feature-store, lineage, monitor-closed, guardrails]
    width: 1240
    height: 930
    groups:
      - { label: ML account, x: 20, y: 30, w: 1200, h: 700, tone: mgmt, icon: group-aws-account }
      - { label: Production account, x: 20, y: 760, w: 840, h: 150, tone: security, icon: group-aws-account }
      - { label: Staging account, x: 900, y: 760, w: 200, h: 150, tone: neutral, icon: group-aws-account }
    nodes:
      - { id: data, label: S3 data bucket, sub: new training data, x: 40, y: 80, w: 160, h: 86, tone: storage, icon: res-simple-storage-service-bucket }
      - { id: events, label: EventBridge, sub: "schedule, data, drift", x: 260, y: 80, w: 160, h: 86, tone: integration, icon: eventbridge }
      - { id: pipeline, label: ML pipeline, sub: SageMaker Pipelines, x: 480, y: 80, w: 160, h: 86, tone: devtools, icon: sagemaker-ai, info: "Retry policies rerun supported steps after throttling or internal faults." }
      - { id: sns, label: SNS topic, sub: failed run or step, x: 700, y: 80, w: 160, h: 86, tone: integration, icon: res-simple-notification-service-topic }
      - { id: features, label: Feature Store, sub: online and offline, x: 40, y: 260, w: 160, h: 86, tone: database, icon: sagemaker-ai }
      - { id: processing, label: Processing step, sub: build features, x: 480, y: 260, w: 160, h: 86, tone: compute, icon: sagemaker-ai }
      - { id: training, label: Training step, sub: Spot and checkpoints, x: 700, y: 260, w: 160, h: 86, tone: compute, icon: sagemaker-ai }
      - { id: evaluate, label: Evaluate, sub: condition on metric, x: 920, y: 260, w: 160, h: 86, tone: compute, icon: sagemaker-ai }
      - { id: lineage, label: Lineage, sub: "data, code, model", x: 480, y: 440, w: 160, h: 86, tone: mgmt, icon: sagemaker-ai, info: "Experiment tracking, for example with managed MLflow, records runs next to the lineage graph." }
      - { id: approver, label: Approver, sub: reviews metrics, x: 700, y: 440, w: 160, h: 86, tone: user, icon: res-users }
      - { id: registry, label: Model Registry, sub: model versions, x: 920, y: 440, w: 160, h: 86, tone: devtools, icon: sagemaker-ai }
      - { id: codepipeline, label: CodePipeline, sub: deploy stages, x: 700, y: 610, w: 160, h: 86, tone: devtools, icon: codepipeline }
      - { id: rule, label: Approval rule, sub: state change event, x: 920, y: 610, w: 160, h: 86, tone: integration, icon: res-eventbridge-rule }
      - { id: drift, label: Drift job, sub: scheduled processing, x: 40, y: 800, w: 160, h: 86, tone: compute, icon: sagemaker-ai }
      - { id: capture, label: Captured data, sub: S3 bucket, x: 260, y: 800, w: 160, h: 86, tone: storage, icon: res-simple-storage-service-bucket }
      - { id: prod, label: Production, sub: endpoint, x: 480, y: 800, w: 160, h: 86, tone: compute, icon: sagemaker-ai }
      - { id: alarm, label: CloudWatch alarm, sub: errors and latency, x: 700, y: 800, w: 160, h: 86, tone: mgmt, icon: res-cloudwatch-alarm }
      - { id: staging, label: Staging, sub: endpoint, x: 920, y: 800, w: 160, h: 86, tone: compute, icon: sagemaker-ai }
    edges:
      - { from: data, to: events, step: 1 }
      - { from: events, to: pipeline, step: 2 }
      - { from: pipeline, to: processing, step: 3 }
      - { from: processing, to: features, step: 4 }
      - { from: processing, to: training, step: 5 }
      - { from: training, to: evaluate, step: 6 }
      - { from: training, to: lineage, step: 7 }
      - { from: evaluate, to: registry, step: 8 }
      - { from: pipeline, to: sns, step: 9, dashed: true }
      - { from: approver, to: registry, step: 10 }
      - { from: registry, to: rule, step: 11 }
      - { from: rule, to: codepipeline, step: 11 }
      - { from: codepipeline, to: staging, step: 12 }
      - { from: codepipeline, to: prod, step: 13 }
      - { from: alarm, to: prod, step: 14, dashed: true }
      - { from: prod, to: capture, step: 15 }
      - { from: capture, to: drift, step: 16 }
      - { from: drift, to: events, step: 17, dashed: true }
    steps:
      - "A new file in S3 raises an event. A schedule in EventBridge is the other common trigger."
      - "The EventBridge rule calls StartPipelineExecution."
      - "The pipeline runs its steps in dependency order, starting with processing."
      - "Features are written to Feature Store: the online store serves lookups and the offline store keeps history."
      - "Training runs on managed Spot and resumes from checkpoints after an interruption."
      - "An evaluation step measures the model, and a condition step compares the metric with the threshold."
      - "Lineage records which data, job and model belong together."
      - "Only a model that passes is registered as a new version. Otherwise the run stops."
      - "Status change events report a failed step or run, and a rule sends them to SNS."
      - "A person approves or rejects the model version."
      - "The state change event starts CodePipeline. Rejecting an approved version redeploys the latest one still approved."
      - "CodePipeline deploys to staging, using cross-account policies to read the version, its image and its artifacts."
      - "After a manual approval, the same version goes to production."
      - "If an alarm trips during the traffic shift, guardrails roll back to the old fleet."
      - "The production endpoint captures requests and responses in S3."
      - "A scheduled processing job compares captured data with the training baseline."
      - "When drift passes the threshold, an event starts the pipeline again."
cards:
  - id: reference-architectures-440
    q: "Training a SageMaker model is expensive. New files land all day, but the data really changes only a few times a year. Which trigger should start the retraining pipeline, and what must the design add for it?"
    a: "A **drift alarm**, sent through EventBridge. A run for every file would pay for models nobody needs.\nThe design must then capture production data and compare it with a baseline on a schedule."
    facts: [start, monitor-closed]
  - id: reference-architectures-441
    q: "A SageMaker retraining design needs both an automatic metric check and a human approval. Where does each gate sit?"
    a: "The metric check is a **condition step before registration**, so a weak model never reaches a reviewer.\nThe approval is on the **registered version**, before deployment."
    facts: [steps, approval]
  - id: reference-architectures-442
    q: "A long training job should use managed Spot capacity without restarting from zero after each interruption. What is needed?"
    a: "**Checkpoints**, which SageMaker AI copies to S3 and restores when the job restarts."
    facts: [spot]
  - id: reference-architectures-443
    q: "An MLOps design needs a way back both while a new SageMaker model takes over traffic and days later. Which mechanism covers each moment?"
    a: "During the shift, **deployment guardrails** roll back when a CloudWatch alarm trips.\nLater, **reject the version** in the registry, and the project template's CI/CD deploys the latest one still approved."
    facts: [guardrails, approval]
  - id: reference-architectures-444
    q: "A company has separate AWS accounts for ML, staging and production. Should each account train its own copy of the SageMaker model?"
    a: "No. Register one version in the ML account and deploy **that same version** to staging, then production.\nCross-account policies on the model group, image repository and bucket, plus a KMS key, make this possible."
    facts: [xaccount, template]
  - id: reference-architectures-445
    q: "A business workflow in AWS Step Functions spans many services and must now also train a SageMaker model and wait for it. Should the whole workflow move to SageMaker Pipelines?"
    a: "No. Training is one part of a wider workflow, so keep **Step Functions**. Its SageMaker AI integration starts the job and waits.\nSageMaker Pipelines fits when the steps are ML steps that end in a registered model."
    trap: true
    facts: [sfn, steps]
  - id: reference-architectures-446
    q: "An automated SageMaker retraining design already keeps every version in the Model Registry. Why add lineage tracking as well?"
    a: "The registry holds versions and their approval.\n**Lineage tracking** links each model to its dataset, training job and endpoint, so a faulty dataset can be traced to what it produced."
    facts: [lineage, approval]
  - id: reference-architectures-447
    q: "A SageMaker pipeline training step fails now and then because of throttling. What avoids a manual rerun?"
    a: "A **retry policy** on the step."
    facts: [retry]
  - id: reference-architectures-448
    q: "A team already writes its data workflows as Python DAGs in Apache Airflow and adds model training. Which managed orchestrator keeps those DAGs?"
    a: "**Amazon MWAA**, which is managed Apache Airflow.\nSageMaker Pipelines and Step Functions would need the workflows rewritten."
    facts: [mwaa]
---
A model degrades as data changes, so training has to be a repeatable pipeline with a gate, a versioned registry and a controlled path to production.

### How it works

1. A schedule, new data or a drift alarm starts the pipeline through EventBridge.
2. The pipeline processes data, trains, evaluates and, if the metric passes, registers the version.
3. Approval in Model Registry starts CodePipeline, which deploys to staging and then production.
4. Captured production data is checked for drift, which starts the pipeline again.

| Orchestrator | Fits when |
|---|---|
| SageMaker Pipelines | The workflow is ML steps and uses the model registry |
| Step Functions | ML is one part of a wider AWS workflow |
| MWAA | The team runs Apache Airflow DAGs in Python |

| Retraining trigger | Fits when | Weakness |
|---|---|---|
| Schedule | Data changes at a steady pace | Can train with nothing new, or too late |
| New data event | Value comes from fresh data | Every batch can start a run |
| Drift alarm | Retraining is costly and should follow evidence | Needs capture and a baseline |

### Exam cues

- If the question says stop the pipeline when accuracy is too low, think a condition step.
- If the question says cheaper training that survives interruptions, think managed Spot with checkpoints.
- If the question says deploy after a human approves the model, think the registry approval status and its event.
- If the question says reuse features for training and low-latency inference, think Feature Store offline and online stores.

### Remember

- Register only models that pass the evaluation gate.
- Managed Spot can cost up to 90% less; checkpoint to resume.
- Model Monitor is closed to new customers.

> **Trap:** A drift alarm should start the training pipeline, not deploy a model. The new version still has to pass the metric gate and approval.
