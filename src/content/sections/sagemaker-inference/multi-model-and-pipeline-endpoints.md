---
title: Multi-model, multi-container and pipelines
level: associate
order: 50
facts:
  - id: mme
    text: A multi-model endpoint hosts many models of the same ML framework in a shared serving container and loads each from S3 when it is invoked, named by TargetModel.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/multi-model-endpoints.html
  - id: mme-memory
    text: When instance memory is high, a multi-model endpoint unloads unused models, so calls to rarely used models can see cold start latency.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/multi-model-endpoints.html
  - id: mme-add
    text: A model is added to a multi-model endpoint by uploading it to S3, with no endpoint update; a changed model needs a new name because an old copy may still be loaded.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/add-models-to-endpoint.html
  - id: mme-bad
    text: Multi-model endpoints work best with models of similar size and latency; models with much higher request rates or stricter latency needs belong on dedicated endpoints.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/multi-model-endpoints.html
  - id: mce
    text: A multi-container endpoint hosts up to 15 different inference containers, and with direct invocation TargetContainerHostname chooses which one handles the request.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/multi-container-direct.html
  - id: pipeline
    text: An inference pipeline is a model made of 2 to 15 containers in a fixed sequence, for preprocessing, prediction and postprocessing, usable for real-time requests and batch transform.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/inference-pipelines.html
  - id: pipeline-same
    text: Inference pipelines can use Spark ML and scikit-learn containers that reuse the data transformers built for training.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/inference-pipelines.html
  - id: colocated
    text: All containers of an inference pipeline run on every instance of the endpoint or transform job.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/inference-pipelines.html
  - id: mce-scaling
    text: For scaling a multi-container endpoint on InvocationsPerInstance, the models should have similar CPU use and latency, or traffic can shift to a heavy model without a scale out.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/multi-container-auto-scaling.html
  - id: ic
    text: Inference components give each model on a shared endpoint its own CPU, accelerator and memory allocation and copy count.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-deploy-models.html
  - id: mme-gpu
    text: "Multi-model endpoints support CPU and GPU backed models, and load a called model into the memory of the CPU or GPU."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/multi-model-endpoints.html
cards:
  - id: sagemaker-inference-033
    q: Thousands of small per-customer XGBoost models are each called rarely. Which SageMaker AI hosting design costs least to run?
    a: "A **multi-model endpoint**. One shared container loads each model when it is called, so idle models need no endpoint of their own."
    facts: [mme, mme-memory]
  - id: sagemaker-inference-034
    q: A new model must be added to a running SageMaker AI multi-model endpoint. What do you do?
    a: "**Upload it to the S3 location** and invoke it with `TargetModel`. The endpoint is not updated."
    facts: [mme-add, mme]
  - id: sagemaker-inference-035
    q: A retrained model is written over its old file in the S3 location of a SageMaker AI multi-model endpoint. Why can callers still get old predictions?
    a: "The **old copy may still be loaded** or on the instance volume. Upload it under a new name."
    trap: true
    facts: [mme-add]
  - id: sagemaker-inference-036
    q: Three models with different frameworks and containers must share one SageMaker AI endpoint and be called one by one. What fits?
    a: "A **multi-container endpoint with direct invocation**, choosing with `TargetContainerHostname`.\nA multi-model endpoint needs a shared framework and container."
    facts: [mce, mme]
  - id: sagemaker-inference-037
    q: Each request to SageMaker AI must be scaled by a scikit-learn step and then scored by XGBoost, in one call. What fits?
    a: "An **inference pipeline** (serial containers). It can also reuse the transformers from training."
    facts: [pipeline, pipeline-same]
  - id: sagemaker-inference-038
    q: One model behind a SageMaker AI multi-model endpoint now gets heavy constant traffic with a strict latency goal. What should change?
    a: "**Move it to a dedicated endpoint.** Multi-model endpoints suit similar, tolerant workloads."
    facts: [mme-bad]
  - id: sagemaker-inference-039
    q: Two large models on one SageMaker AI endpoint each need their own GPU allocation and copy count. Multi-model endpoint or inference components?
    a: "**Inference components**, which set resources and copies per model."
    facts: [ic, mme]
  - id: sagemaker-inference-064
    q: "Many similar deep learning models need a GPU, and each is called only now and then. Can a SageMaker AI multi-model endpoint host them?"
    a: "**Yes**. Multi-model endpoints support GPU backed models and load each one when it is called.\nSharing the GPU instances costs less than one endpoint per model."
    trap: true
    facts: [mme-gpu, mme]
---
These designs put more than one model or step behind a single endpoint. They differ in who chooses what runs for a request.

### How it works

1. Multi-model: one container, many models in S3, the caller names the model.
2. Multi-container: different containers, the caller names the container.
3. Serial pipeline: containers run in order and the caller sees one model.
4. Inference components: each model gets its own resources.

| Need | Design |
|---|---|
| Many similar, rarely used models | Multi-model endpoint |
| A few models on different frameworks | Multi-container, direct invocation |
| Preprocess, predict, postprocess | Inference pipeline |
| Resources and scaling per model | Inference components |

### Exam cues

- If the question says hundreds of models and lowest cost, think multi-model endpoint, because models load on demand.
- If the question says same feature processing in training and inference in one call, think inference pipeline.
- If the question says different frameworks, one endpoint, pick one per request, think multi-container direct invocation.

### Remember

- Multi-container: up to 15 containers.
- Pipeline: 2 to 15 containers in sequence.
- Multi-model: new model by S3 upload, new name for a new version.
- Multi-model endpoints work on CPU and GPU.

> **Trap:** A multi-model endpoint does not mix frameworks in its shared container.
