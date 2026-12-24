---
title: Model cards and lineage as evidence
level: professional
order: 100
facts:
  - id: fields
    text: A SageMaker model card records intended use, a risk rating (unknown, low, medium or high), training details and metrics, evaluation results, considerations and custom information.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html
  - id: versions
    text: Every edit to a model card other than an approval status update creates a new version, which keeps an immutable record of changes.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html
  - id: status
    text: A model card's status is Draft, PendingReview, Approved or Archived, and one UpdateModelCard call cannot change both content and status.
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_UpdateModelCard.html
  - id: api
    text: CreateModelCard takes the card content as a string in the model card JSON schema, so code can create cards.
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateModelCard.html
  - id: export
    text: A model card can be exported to PDF or downloaded to share with stakeholders.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html
  - id: registry
    text: SageMaker Model Cards is integrated with SageMaker Model Registry, so auditing information can be added to a registered model version.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html
  - id: system-card
    text: A system card states intended use cases and limitations of an AI system, and testing how it performs on a deployer's own inputs remains the deployer's responsibility.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raigt01-bp02.html
  - id: ml-lineage
    text: SageMaker ML Lineage Tracking stores information about workflow steps from data preparation to deployment, including datasets, training jobs, models and endpoints.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking.html
  - id: data-lineage
    text: SageMaker Unified Studio captures data lineage automatically from sources such as AWS Glue and Amazon Redshift and accepts other events through OpenLineage-compatible APIs.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/datazone-data-lineage-support.html
  - id: logs
    text: Amazon Bedrock model invocation logging, off by default, collects request data, response data and metadata of supported calls.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: updates
    text: Documentation needs an owner, versioning, an approval chain and update triggers such as new system releases and new use cases.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raigt01-bp03.html
cards:
  - id: responsible-ai-091
    q: A SageMaker AI release pipeline must keep the model card identical to the evaluation of the model it ships. How should the card be produced?
    a: "Have the pipeline call the **model card API** with content built from the evaluation report.\nA hand-written copy can drift from the released model."
    facts: [api, fields]
  - id: responsible-ai-092
    q: A script tries to edit a SageMaker model card's content and set it to Approved in one UpdateModelCard call. What happens to the design?
    a: "It does not work. Use **two calls**.\nContent and status cannot be updated together."
    trap: true
    facts: [status]
  - id: responsible-ai-093
    q: Auditors need a file showing the documentation of a model held in a SageMaker model card, without access to the AWS account. What can the team give them?
    a: "A **PDF export** of the model card."
    facts: [export]
  - id: responsible-ai-094
    q: Someone rewrote the intended use in a SageMaker model card last month. Is the earlier text lost?
    a: "No. A content edit creates a **new version**.\nOnly a status change edits the card without one."
    trap: true
    facts: [versions]
  - id: responsible-ai-095
    q: A team builds on a foundation model that it did not train, and the provider publishes a card for it. Is that enough documentation for the team's application?
    a: "No. Write your own record of **intended use, limits and your tests**.\nPerformance on your inputs is yours to test."
    trap: true
    facts: [system-card]
  - id: responsible-ai-096
    q: An auditor asks which tables and transformations fed a dataset that was later used to train a model. Which kind of lineage answers the data side?
    a: "**Data lineage** in SageMaker Unified Studio.\nSageMaker ML lineage covers the steps to the model and endpoint."
    facts: [data-lineage, ml-lineage]
  - id: responsible-ai-097
    q: A team logs every Amazon Bedrock invocation and wants to prove which source dataset each answer depended on. Is the invocation log enough?
    a: "No. It records **requests and responses**, not where the source data came from.\nStore source and version ids with each answer."
    trap: true
    facts: [logs]
  - id: responsible-ai-098
    q: An approved model card stays unchanged while the team changes the model's training data and releases again. What process is missing?
    a: "A **documentation update tied to releases**, with an owner and approval.\nOtherwise the card describes an older system."
    facts: [updates]
---
A regulator or auditor asks what a model is for, how it was tested and what data made it. Cards record the intent and results. Lineage records what actually ran.

### How it works

1. The pipeline builds the card content from the evaluation report and creates or updates the card.
2. The card moves through review to Approved, and is linked to the registered model version.
3. Lineage records the data steps and the ML steps.
4. At each release, the owner reviews the card and its approval.

| Evidence | Answers |
|---|---|
| Model card | What is it for, what risk, how did it test |
| Model Registry version | Which package was approved for release |
| ML lineage | Which data and job made the model and endpoint |
| Data lineage | Where the data came from and how it changed |
| Invocation logs | What was asked and answered |
| AI Service Card | How an AWS service is meant to be used |

For a model you did not train, record the provider, the version you use, known limits, your tests and the uses you forbid. For generated content, keep the source dataset id and document version with the output.

### Exam cues

- If the question says document intended use and risk for audit, think model card.
- If the question says trace a model to data and jobs, think lineage.
- If the question says the card no longer matches the model, think card generation in the pipeline.

### Remember

- Status: Draft, PendingReview, Approved, Archived.
- Content edits make versions; status updates do not.
- Cards can be exported to PDF.

> **Trap:** A card states what someone wrote. It does not prove what ran. Pair it with lineage and the registered version.
