---
title: SageMaker AI from Kubernetes and Kubeflow
level: associate
order: 15
facts:
  - id: operators
    text: "SageMaker AI Operators for Kubernetes let a team create training, tuning and inference jobs in SageMaker AI from a Kubernetes cluster, with the Kubernetes API and tools such as kubectl."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/kubernetes-sagemaker-operators.html
  - id: ack
    text: "The current operators are based on AWS Controllers for Kubernetes (ACK); AWS recommends moving to them from version 1.2.2 or below, whose support is ending."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/kubernetes-sagemaker-operators.html
  - id: components
    text: "SageMaker AI Components for Kubeflow Pipelines run steps such as processing, training, tuning, endpoint deployment and batch transform as SageMaker AI jobs inside a Kubeflow pipeline."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/kubernetes-sagemaker-components-for-kubeflow-pipelines.html
  - id: where
    text: "Jobs started by these components run on SageMaker AI managed infrastructure instead of the Kubernetes cluster, while their status, logs and outputs stay visible in the Kubeflow Pipelines UI."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/kubernetes-sagemaker-components-for-kubeflow-pipelines.html
  - id: price
    text: "The Kubeflow components have no charge of their own; you pay for the SageMaker AI resources that they use."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/kubernetes-sagemaker-components-for-kubeflow-pipelines.html
  - id: pipelines
    text: "SageMaker Pipelines is a serverless workflow orchestrator built for ML on SageMaker AI."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/pipelines.html
cards:
  - id: sagemaker-mlops-088
    q: "A platform team manages everything with kubectl and wants to start Amazon SageMaker AI training jobs the same way. What should it install?"
    a: "The **SageMaker AI Operators for Kubernetes**, in the version based on ACK.\nThey create SageMaker AI jobs through the Kubernetes API."
    facts: [operators, ack]
  - id: sagemaker-mlops-089
    q: "A company keeps its Kubeflow pipelines but wants training to run on Amazon SageMaker AI. Must it rewrite them for SageMaker Pipelines?"
    a: "No. Use **SageMaker AI Components for Kubeflow Pipelines** for the training step.\nThe pipeline stays in Kubeflow and the job runs on SageMaker AI."
    trap: true
    facts: [components, where]
  - id: sagemaker-mlops-090
    q: "A Kubeflow pipeline trains with a SageMaker AI component. Does the Kubernetes cluster need GPU nodes for that training step?"
    a: "No. The training job runs on **SageMaker AI managed infrastructure**, not on the cluster."
    trap: true
    facts: [where]
  - id: sagemaker-mlops-091
    q: "A team with no Kubernetes experience needs an orchestrator for ML steps on Amazon SageMaker AI. Kubeflow with components, or SageMaker Pipelines?"
    a: "**SageMaker Pipelines**. It is serverless, so there is no cluster to run.\nThe Kubeflow components suit teams that already use Kubeflow."
    facts: [pipelines, components]
  - id: sagemaker-mlops-092
    q: "What does a company pay for when its Kubeflow pipeline uses SageMaker AI components?"
    a: "The **SageMaker AI resources** that the jobs use.\nThe components add no charge."
    facts: [price]
---
A team that already works on Kubernetes can keep its tools and still use the managed compute of SageMaker AI. Operators do this for single jobs, and components do it for Kubeflow pipelines.

### How it works

1. Install the ACK controller for SageMaker AI on the cluster, or load the components in a Kubeflow pipeline.
2. Describe the job as a Kubernetes resource or as a pipeline step.
3. SageMaker AI runs the job on its own infrastructure.
4. Read the status with Kubernetes tools or in the Kubeflow Pipelines UI.

| Situation | Choice |
|---|---|
| Kubernetes is the control plane, single jobs | SageMaker AI Operators for Kubernetes |
| Existing Kubeflow pipelines | SageMaker AI Components for Kubeflow Pipelines |
| No Kubernetes investment | SageMaker Pipelines |

### Exam cues

- If the question says start SageMaker AI jobs with kubectl, think the operators, because they extend the Kubernetes API.
- If the question says keep Kubeflow but move heavy steps to managed compute, think the components, because each step becomes a SageMaker AI job.
- If the question says least infrastructure and no Kubernetes, think SageMaker Pipelines, because it is serverless.

### Remember

- Operators: jobs from the Kubernetes API.
- Components: steps in Kubeflow Pipelines.
- Both run the work on SageMaker AI.

> **Trap:** Using Kubeflow does not mean that training must run on the cluster's own nodes.
