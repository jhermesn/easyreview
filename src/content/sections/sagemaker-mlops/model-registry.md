---
title: Model Registry
level: associate
order: 20
facts:
  - id: groups
    text: In SageMaker Model Registry, a model group holds versioned model packages for one problem, and each newly registered model gets the next version number.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-models.html
  - id: collections
    text: Collections organize related model groups into hierarchies, and changing a collection does not alter the registered models.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/modelcollections.html
  - id: package
    text: A model package records the inference container image, the model artifact location in Amazon S3, supported instance types and an approval status.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-details.html
  - id: evidence
    text: A model package can carry model metrics reports and a simplified model card.
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateModelPackage.html
  - id: status
    text: The approval status of a model version is PendingManualApproval, Approved or Rejected, and can be changed manually or by a pipeline.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-approve.html
  - id: event
    text: SageMaker AI sends a model package state change event to Amazon EventBridge when the status of a model package changes.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/automating-sagemaker-with-eventbridge.html
  - id: rollback
    text: In SageMaker AI project templates, changing a version from Approved to Rejected starts CI/CD to deploy the latest version that is still Approved.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-approve.html
  - id: cross-account
    text: Deploying a model version from another account needs cross-account policies on the model group, the Amazon ECR repository of the image and the Amazon S3 bucket of the artifacts.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-deploy.html
  - id: kms
    text: Cross-account model deployment needs the training output encrypted with a KMS key that the other account is allowed to use.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-deploy.html
  - id: ram
    text: With resource policies on model groups, a consumer account can see the shared groups in AWS RAM, and with permissions it can register or deploy versions.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-ram.html
  - id: iam-status
    text: The IAM condition key sagemaker:ModelApprovalStatus filters access by the approval status in a model package request.
    source: https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonsagemaker.html
  - id: history
    text: Studio shows the deployments of a model version as events in the version's activity list.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-deploy-history.html
  - id: staging
    text: The Model Registry staging construct gives a model version a lifecycle stage and a stage status, with IAM condition keys that limit who may move it and EventBridge events for each change.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-staging-construct.html
cards:
  - id: sagemaker-mlops-011
    q: A team retrains the same fraud model every week in SageMaker AI and wants each result versioned together. What should hold them?
    a: "One **model group** in SageMaker Model Registry.\nEach registered model becomes the next version in it."
    facts: [groups]
  - id: sagemaker-mlops-012
    q: A new model version in SageMaker Model Registry must deploy only after a person signs off. How is this usually built?
    a: "Register it as **PendingManualApproval**, then set **Approved**.\nAn EventBridge rule on the model package state change starts the deployment."
    facts: [status, event]
  - id: sagemaker-mlops-013
    q: A deployment account can read a model group shared from another account, but creating the model fails on the image and artifacts. What is missing?
    a: "Access to the **ECR repository**, the **S3 bucket** and the **KMS key**.\nSharing the model group alone does not grant them."
    trap: true
    facts: [cross-account, kms]
  - id: sagemaker-mlops-014
    q: Test and production AWS accounts must deploy models that are registered in a shared ML account. What must the shared account allow?
    a: "Cross-account policies on the **model group**, **ECR repository** and **S3 bucket**, plus use of the **KMS key**.\nThe other accounts then deploy the same version."
    facts: [cross-account, kms]
  - id: sagemaker-mlops-015
    q: A SageMaker AI project has deployed an approved model version that turns out to be bad. How can the registry trigger a return to the previous one?
    a: "Set the bad version to **Rejected**.\nThe project's CI/CD then deploys the latest version still Approved."
    facts: [rollback]
  - id: sagemaker-mlops-016
    q: Pipeline roles may register model versions in SageMaker Model Registry but must never approve them. Which IAM control helps?
    a: "A policy condition on **sagemaker:ModelApprovalStatus**.\nIt limits the status a request may set, so approval stays with another role."
    facts: [iam-status, status]
  - id: sagemaker-mlops-017
    q: Reviewers must see evaluation results and intended use with each version in SageMaker Model Registry. What should be attached?
    a: "**Model metrics** reports and a **model card** on the model package.\nApproval can then be based on them."
    facts: [evidence]
  - id: sagemaker-mlops-018
    q: Hundreds of SageMaker model groups must be arranged by business domain without changing the models. What fits?
    a: "**Model Registry Collections**.\nThey nest into a hierarchy and leave the registered models untouched."
    facts: [collections]
  - id: sagemaker-mlops-019
    q: Where in SageMaker Studio can someone check whether a registered model version has been deployed?
    a: "In the **activity list** of the model version.\nDeployments appear there as events."
    facts: [history]
  - id: sagemaker-mlops-093
    q: "In SageMaker Model Registry, a team must show which model versions are in development, testing or production, not only which are approved. Which feature fits?"
    a: "The **staging construct**, which records a lifecycle stage and a stage status.\n- The approval status only says pending, approved or rejected."
    facts: [staging, status]
---
SageMaker Model Registry is the catalog between training and deployment: it says which versions of a model exist, what is known about each and which are approved.

### How it works

1. A model group is created for one problem.
2. Each training run registers a model package, which becomes a new version.
3. Metrics and a model card are attached for review.
4. A person or a pipeline sets the approval status.
5. The status change raises an event, and automation deploys the approved version.

| Across accounts, grant | Why |
|---|---|
| Model group policy | Read the version |
| ECR repository policy | Pull the inference image |
| S3 bucket policy | Read the artifacts |
| KMS key access | Decrypt the artifacts |

### Exam cues

- If the question says version models and require approval, think Model Registry, because each version carries an approval status.
- If the question says deploy automatically when approved, think an EventBridge rule on the model package state change.
- If the question says one registry for several accounts, think cross-account policies on group, image, artifacts and key.

### Remember

- Statuses: PendingManualApproval, Approved, Rejected.
- The lifecycle stage is recorded apart from the approval status.
- A model group holds numbered versions; Collections organize groups.

> **Trap:** Sharing the model group is not enough to deploy from another account. The image, the S3 artifacts and the KMS key need access too.
