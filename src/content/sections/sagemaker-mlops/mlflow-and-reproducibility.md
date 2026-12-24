---
title: MLflow and repeatable experiments
level: associate
order: 30
facts:
  - id: managed
    text: Managed MLflow on SageMaker AI tracks, organizes and compares ML experiments and can register and deploy the best models.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow.html
  - id: apps
    text: MLflow Apps are the newer managed MLflow offering on SageMaker AI, and AWS says to prefer them over MLflow Tracking Servers.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow-app-setup.html
  - id: arn
    text: Training code connects the MLflow SDK to SageMaker AI by setting the tracking URI to the ARN, with the AWS MLflow plugin signing the calls.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow-track-experiments.html
  - id: autolog
    text: The mlflow.autolog() call logs metrics, parameters and models without explicit log statements, also in a SageMaker training job.
    source: https://aws.amazon.com/blogs/machine-learning/centralize-model-governance-with-sagemaker-model-registry-resource-access-manager-sharing/
  - id: sync
    text: With the opt-in Model Registry sync turned on, registering a model in MLflow creates a matching model package group and version in SageMaker Model Registry.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow-track-experiments-model-registration.html
  - id: tracing
    text: MLflow tracing on SageMaker AI records inputs, outputs and metadata at each step of a generative AI application.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow.html
  - id: iam
    text: Access to the MLflow APIs is authorized with IAM policies, using actions under the sagemaker-mlflow prefix.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow.html
  - id: s3-versions
    text: S3 Versioning keeps every version of an object, so an overwritten dataset file can still be retrieved.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html
  - id: tags-move
    text: An Amazon ECR image tag can be overwritten unless tag immutability is turned on for the repository.
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html
  - id: digest
    text: An Amazon ECR image can be pulled by its digest instead of by a tag.
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/docker-pull-ecr-image.html
  - id: seeds
    text: Training is often not fully reproducible because of random initialization, parallel synchronization and GPU behavior, though setting random seeds makes results much more predictable.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-operations-planning/training.html
  - id: tuning-seed
    text: A hyperparameter tuning random seed can give up to 100% reproducibility of configurations with random search and Hyperband, and only improves it with Bayesian search.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-considerations.html
  - id: experiments-classic
    text: "SageMaker Experiments groups tracked runs into experiments, but its Python SDK works only in Studio Classic, and AWS recommends the MLflow integrations for new experiments."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/experiments.html
  - id: artifacts-s3
    text: "The artifact store of an MLflow Tracking Server is an Amazon S3 location in your own account, and you must explicitly give MLflow access to it."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow.html
  - id: audit
    text: "CloudTrail logs MLflow App management calls automatically, but calls that track experiments, runs and models are data events, which are not logged by default."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow.html
  - id: mlflow-events
    text: "Managed MLflow tracking servers send events to Amazon EventBridge, for example when a model version is created, so review and deployment steps can start automatically."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow.html
cards:
  - id: sagemaker-mlops-020
    q: Data scientists train many model variants in SageMaker AI and must compare parameters and metrics across runs. Which managed tool fits?
    a: "**Managed MLflow on SageMaker AI**.\nIt tracks and compares experiment runs."
    facts: [managed]
  - id: sagemaker-mlops-021
    q: A SageMaker training script uses a common ML framework and should record runs in MLflow with little code change. What is added?
    a: "Set the tracking URI to the **ARN** and call **mlflow.autolog()**.\nMetrics, parameters and models are then logged without explicit statements."
    facts: [arn, autolog]
  - id: sagemaker-mlops-022
    q: A model registered in managed MLflow on SageMaker AI does not appear in SageMaker Model Registry. What is the likely reason?
    a: "**Model Registry sync** is not turned on.\nIt is opt-in on the MLflow App or tracking server."
    trap: true
    facts: [sync]
  - id: sagemaker-mlops-023
    q: Developers must see the inputs and outputs of every step of a generative AI application while debugging it. Which SageMaker AI MLflow capability helps?
    a: "**Tracing**.\nIt records inputs, outputs and metadata at each step."
    facts: [tracing]
  - id: sagemaker-mlops-024
    q: A SageMaker AI training run used the image tag latest from Amazon ECR. Why may rerunning it give different results, and what fixes it?
    a: "The tag can point to a new image. Reference the image **by digest**.\nTag immutability also stops tags from being overwritten."
    trap: true
    facts: [tags-move, digest]
  - id: sagemaker-mlops-025
    q: A training dataset in Amazon S3 is overwritten monthly, but old SageMaker AI training runs must be repeatable. What should be enabled?
    a: "**S3 Versioning**, and record the object versions used.\nEarlier versions stay retrievable."
    facts: [s3-versions]
  - id: sagemaker-mlops-026
    q: Two SageMaker AI GPU training jobs use the same data, image and random seed but end with slightly different accuracy. Is something broken?
    a: "Not necessarily. GPU and parallel training are often not fully reproducible.\nSeeds narrow the differences, so compare within a tolerance."
    trap: true
    facts: [seeds]
  - id: sagemaker-mlops-027
    q: A SageMaker AI hyperparameter tuning job must pick the same configurations when repeated as far as possible. What should be set?
    a: "A **random seed**, ideally with random search or Hyperband.\nBayesian search reproduces less reliably."
    facts: [tuning-seed]
  - id: sagemaker-mlops-028
    q: A company must limit which roles may log or read runs in managed MLflow on SageMaker AI. What controls this?
    a: "**IAM policies** on `sagemaker-mlflow` actions."
    facts: [iam]
  - id: sagemaker-mlops-079
    q: "A team starts experiment tracking on SageMaker AI today. SageMaker Experiments or managed MLflow?"
    a: "**Managed MLflow**, which AWS recommends.\nThe SageMaker Experiments SDK works only in Studio Classic."
    trap: true
    facts: [experiments-classic, managed]
  - id: sagemaker-mlops-080
    q: "A run on a SageMaker AI MLflow Tracking Server logs its metrics but cannot save the model file. What should be checked first?"
    a: "MLflow's **access to the S3 artifact store**.\nThe bucket is in your account and access must be granted."
    facts: [artifacts-s3]
  - id: sagemaker-mlops-081
    q: "Creating a model version on a SageMaker AI MLflow Tracking Server must start a review workflow without polling. What fits?"
    a: "An **EventBridge** rule on the MLflow event.\nCloudTrail is for auditing the calls."
    facts: [mlflow-events, audit]
---
Experiment tracking records what each training run used and what it produced, so a good result can be found and repeated. Managed MLflow on SageMaker AI provides the tracking server without you running one.

### How it works

1. Create an MLflow App (or use a tracking server).
2. Point the training code at its ARN.
3. Log parameters, metrics, files and models, by hand or with autologging.
4. Compare runs in the MLflow UI.
5. Register the chosen model; with sync on, it also appears in SageMaker Model Registry.

| To repeat a result, fix | How |
|---|---|
| Code | Record the commit |
| Data | S3 object versions or a fixed dated prefix |
| Container | Image digest |
| Settings | Logged hyperparameters and instance type |
| Randomness | Seeds, with a small tolerance on GPUs |

### Exam cues

- If the question says compare experiment runs with MLflow and no servers to manage, think managed MLflow on SageMaker AI.
- If the question says MLflow models must go through approval, think sync to SageMaker Model Registry, because approval and deployment happen there.
- If the question says a rerun gives different results, think unpinned data or image first, then randomness.
- If the question says new experiment tracking, think MLflow, because the Experiments SDK is limited to Studio Classic.
- If the question says react to a new MLflow model version, think EventBridge, because tracking servers send events to it.

### Remember

- AWS recommends MLflow Apps over Tracking Servers.
- Model Registry sync is opt-in.
- Seeds improve predictability; they do not guarantee identical GPU results.
- Artifacts of a tracking server live in your S3 bucket.
- MLflow App tracking calls need CloudTrail data events turned on.

> **Trap:** A tag such as `latest` names whatever was pushed last. It does not identify the image that trained the model.
