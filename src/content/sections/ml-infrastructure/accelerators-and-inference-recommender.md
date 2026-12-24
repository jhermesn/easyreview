---
title: Choosing inference instances
level: associate
order: 20
facts:
  - id: cpu-option
    text: CPU instances are an affordable option for running predictions, and for high-volume inference a large-memory CPU instance or a cluster of them might be the better solution.
    source: https://docs.aws.amazon.com/dlami/latest/devguide/instance-select.html
  - id: graviton
    text: SageMaker AI offers Arm-based Graviton instances with attractive price performance for inference, and moving to them needs Arm compatible or multi-architecture container images.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-graviton.html
  - id: gpu-families
    text: P5 instances serve demanding training and inference, while G6e instances serve cost-efficient inference and graphics.
    source: https://docs.aws.amazon.com/decision-guides/latest/generative-ai-on-aws-how-to-choose/guide.html#understand
  - id: inf2-neuron
    text: Inf2 instances use AWS Inferentia chips and the AWS Neuron SDK for high-performance, cost-efficient deep learning inference.
    source: https://docs.aws.amazon.com/dlami/latest/devguide/inferentia.html
  - id: compile-for-chip
    text: Models for Inferentia and Trainium instances must be compiled for those instances; a model compiled for another instance type is not guaranteed to work on them.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/neo-deployment-hosting-services.html
  - id: memory-first
    text: Model size matters when choosing an instance; if the model exceeds the instance's available memory, choose one with more.
    source: https://docs.aws.amazon.com/dlami/latest/devguide/gpu.html
  - id: ir-default
    text: A Default Inference Recommender job runs load tests on recommended instance types and completes within 45 minutes.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/inference-recommender-recommendation-jobs.html
  - id: ir-advanced
    text: An Advanced Inference Recommender job is a custom load test with your traffic pattern, latency and throughput requirements and chosen instances or serverless endpoint, taking about 2 hours on average.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/inference-recommender-recommendation-jobs.html
  - id: ir-input
    text: Inference Recommender takes either a versioned model package from the Model Registry or a SageMaker AI model, with a sample payload for the load test.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/inference-recommender-prerequisites.html
  - id: ir-charges
    text: Inference Recommender charges only for the instances used while its jobs run.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/inference-recommender.html
  - id: ir-cost-metric
    text: Inference Recommender results include both cost per hour and cost per inference; cost per inference is the one for overall price performance.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/inference-recommender-interpret-results.html
  - id: co-idle
    text: AWS Compute Optimizer generates idle recommendations for SageMaker AI endpoints.
    source: https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html
  - id: cpu-gpu-tradeoff
    text: "For k-NN inference, CPU instances usually have lower average latency because a GPU adds the cost of CPU-to-GPU transfer, while GPUs usually give higher throughput for larger batches."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/k-nearest-neighbors.html
cards:
  - id: ml-infrastructure-010
    q: A team wants to move a SageMaker AI CPU endpoint to Graviton instances. What must change about its containers?
    a: "The images must run on Arm.\nUse Arm compatible or multi-architecture container images."
    facts: [graviton]
  - id: ml-infrastructure-011
    q: A model compiled for a GPU instance is moved unchanged to an Inferentia instance on SageMaker AI. Will it work?
    a: "Not guaranteed. Compile it for Inferentia first.\nInf2 instances use the AWS Neuron SDK."
    trap: true
    facts: [compile-for-chip, inf2-neuron]
  - id: ml-infrastructure-012
    q: A model with its weights does not fit in the memory of the chosen inference instance. What should drive the next choice?
    a: "Memory. Choose an instance with enough of it.\nSpeed comparisons only matter once the model fits."
    facts: [memory-first]
  - id: ml-infrastructure-013
    q: A team wants quick SageMaker AI instance suggestions for a registered model, without designing a load test. Which tool and job type fit?
    a: "Inference Recommender with a Default job.\nIt load tests recommended instance types and finishes within 45 minutes."
    facts: [ir-default, ir-input]
  - id: ml-infrastructure-014
    q: Before launch, a SageMaker AI endpoint must be proven against a specific traffic pattern and a latency limit. Which Inference Recommender job fits?
    a: "An Advanced job.\nIt runs a custom load test with your traffic pattern and requirements."
    facts: [ir-advanced]
  - id: ml-infrastructure-015
    q: One SageMaker AI instance type costs more per hour than another but serves far more requests. Which Inference Recommender metric should decide on price?
    a: "Cost per inference, not cost per hour.\nIt reflects overall price performance."
    trap: true
    facts: [ir-cost-metric]
  - id: ml-infrastructure-016
    q: Is there a separate charge for running a SageMaker Inference Recommender job beyond the test instances?
    a: "No. You are charged only for the instances used while the job runs."
    facts: [ir-charges]
  - id: ml-infrastructure-017
    q: A company suspects some old SageMaker AI endpoints receive almost no use. Which AWS service can flag them as idle?
    a: "AWS Compute Optimizer.\nIt generates idle recommendations for SageMaker AI endpoints."
    facts: [co-idle]
  - id: ml-infrastructure-033
    q: "A SageMaker AI k-NN model answers one small request at a time and must have low latency. CPU or GPU instance?"
    a: "**CPU**, in general.\nMoving data to the GPU adds latency, and a GPU pays off with larger batches."
    trap: true
    facts: [cpu-gpu-tradeoff]
---
The instance decides what an inference endpoint costs and how fast it answers. Start with whether the model fits, then measure.

### How it works

| Chip | Instances | When it fits | Watch out |
|---|---|---|---|
| CPU | Compute or general purpose, Graviton | Lighter models and some high-volume services | Large deep learning models |
| NVIDIA GPU | G for cost-efficient inference, P for demanding work | Medium and large deep learning models | Idle GPU time is paid for |
| AWS Inferentia | Inf2 | Lower cost deep learning inference | Model must be compiled with Neuron |

1. Check that the model fits in the memory of the instance.
2. Run an Inference Recommender Default job to shortlist instance types.
3. Run an Advanced job with your own traffic and latency limits.
4. Compare cost per inference.
5. Later, watch utilization and idle recommendations.

### Exam cues

- If the question says choose an instance by load testing, think Inference Recommender, because it automates the tests.
- If the question says custom traffic pattern, think an Advanced job.
- If the question says lowest cost deep learning inference on AWS chips, think Inferentia.
- If the question says lower CPU cost with Arm images, think Graviton.
- If the question says single small k-NN requests with low latency, think CPU. If it says large batches and throughput, think GPU.

### Remember

- Default job: within 45 minutes. Advanced job: about 2 hours on average.
- You pay for the instances used by the test.
- Compile for Inferentia and Trainium.

> **Trap:** The cheapest price per hour is not always the cheapest endpoint. Compare cost per inference.
