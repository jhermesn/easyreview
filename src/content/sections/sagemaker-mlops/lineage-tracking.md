---
title: ML lineage tracking
level: associate
order: 40
facts:
  - id: purpose
    text: SageMaker ML Lineage Tracking records the steps of an ML workflow from data preparation to deployment, for reproducing work, tracing models and datasets, and auditing.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking.html
  - id: entities
    text: Lineage entities are trial components (processing, training and transform jobs), contexts (such as endpoints and model packages), actions (such as deployments) and artifacts (such as datasets and images), linked by associations.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking-entities.html
  - id: types
    text: An association can have a type, such as ContributedTo, AssociatedWith, DerivedFrom or Produced.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking-entities.html
  - id: automatic
    text: SageMaker AI creates tracking entities automatically for its jobs, models, model packages and endpoints when the data is available.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking-auto-creation.html
  - id: manual
    text: You can create entities and associations yourself to record custom steps of a workflow.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking-manual-creation.html
  - id: uri-only
    text: Lineage tracks S3 artifacts by the URI given to the create API, not by the object key hashes or ETags.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking-auto-creation.html
  - id: query
    text: QueryLineage follows relationships from a starting ARN toward ascendants or descendants, for example from an endpoint back to its datasets or from a dataset to the endpoints using it.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/querying-lineage-entities.html
  - id: limits
    text: Lineage queries go at most 10 relationships deep and can filter by creation date, last modified date, type and entity type.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/querying-lineage-entities.html
  - id: cross-account
    text: Lineage is shared with another account by sharing the account's default lineage group through AWS RAM, which shares all of its entities or none.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/xaccount-lineage-tracking.html
  - id: catalog-lineage
    text: Data lineage in SageMaker Unified Studio is OpenLineage-compatible and traces data origins, transformations and consumption of data assets.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/datazone-data-lineage.html
  - id: model-card
    text: SageMaker Model Cards document a model's intended use, risk rating, training details and evaluation results for governance.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html
  - id: add-association
    text: AddAssociation links lineage entities of different accounts, and SageMaker AI creates the link only if the caller has permission for that action on both entities.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/xaccount-lineage-tracking.html
cards:
  - id: sagemaker-mlops-029
    q: An auditor asks which dataset and training job produced the model behind a SageMaker AI endpoint. What answers this?
    a: "**SageMaker ML Lineage Tracking**.\nQuery from the endpoint toward its **ascendants**."
    facts: [purpose, query]
  - id: sagemaker-mlops-030
    q: A dataset used in SageMaker AI training is found to be faulty. How are the affected endpoints located?
    a: "Query lineage from the dataset artifact toward its **descendants**.\nThe graph leads through training jobs and models to endpoints."
    facts: [query]
  - id: sagemaker-mlops-031
    q: A SageMaker AI workflow includes a step run outside SageMaker that must appear in the lineage graph. What should be done?
    a: "Create the lineage **entities and associations** yourself.\nAutomatic tracking covers SageMaker AI's own resources."
    facts: [manual, automatic]
  - id: sagemaker-mlops-032
    q: A SageMaker AI training file was overwritten at the same S3 URI. Does ML lineage show that the content changed?
    a: "No. Lineage tracks the **URI**, not the object's content.\nKeep versioned or unchanging data paths."
    trap: true
    facts: [uri-only]
  - id: sagemaker-mlops-033
    q: In SageMaker ML Lineage Tracking, which entity type represents an endpoint, and which represents a training job?
    a: "An endpoint is a **context**; a training job is a **trial component**."
    facts: [entities]
  - id: sagemaker-mlops-034
    q: A second AWS account must query the SageMaker lineage created in a training account. What is shared, and how?
    a: "The **default lineage group**, with **AWS RAM**.\nIt is all of the group's entities or none."
    facts: [cross-account]
  - id: sagemaker-mlops-035
    q: A company wants to follow how tables are transformed and consumed, not how a model was trained. Is SageMaker ML Lineage Tracking the best fit?
    a: "No. **Data lineage in SageMaker Unified Studio** follows data assets.\nML Lineage Tracking follows ML jobs, artifacts, models and endpoints."
    trap: true
    facts: [catalog-lineage, entities]
  - id: sagemaker-mlops-094
    q: "Two accounts share SageMaker lineage groups, but the association between a dataset in one and a model in the other is not created. What do you check?"
    a: "That the caller has **`sagemaker:AddAssociation` on both entities**.\n- Permission on one side is not enough."
    facts: [add-association, cross-account]
---
Lineage answers where a model came from and where a dataset ended up. Picture a graph: datasets and images flow into jobs, jobs produce models, and models are deployed to endpoints.

### How it works

1. SageMaker AI jobs, models, packages and endpoints create entities as they run.
2. Associations link a source to a destination, with an optional type.
3. You add entities for steps done elsewhere.
4. `QueryLineage` walks the graph from an ARN, upstream or downstream.

| Entity | Examples |
|---|---|
| Artifact | Dataset URI, image, model |
| Trial component | Processing, training, transform job |
| Action | Model deployment, workflow step |
| Context | Endpoint, model package |

### Exam cues

- If the question says trace a production model to its training data, think ML lineage tracking, because it stores those relationships.
- If the question says find every model affected by a bad dataset, think a lineage query toward descendants.
- If the question says lineage of tables across a data catalog, think SageMaker Unified Studio or Catalog data lineage.

### Remember

- Queries reach a depth of 10 relationships.
- Cross-account sharing uses AWS RAM on the default lineage group, then `AddAssociation` with permission on both entities.
- Lineage is evidence of what ran; a model card documents intent and results.

> **Trap:** Lineage records an S3 URI, not a snapshot. Reproducing a model needs the exact data to still exist.
