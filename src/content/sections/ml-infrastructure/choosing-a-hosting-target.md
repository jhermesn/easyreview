---
title: Where to host a model
level: associate
order: 10
facts:
  - id: sm-endpoint
    text: SageMaker AI real-time endpoints are fully managed hosting with auto scaling and metrics for instances and containers.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints.html
  - id: instance-billing
    text: With SageMaker AI real-time inference you pay for using the instance, and it suits low-latency workloads with predictable traffic.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/inference-cost-optimization.html
  - id: lambda-limits
    text: Lambda allows at most 10,240 MB of memory, 10 GB for a container image and 30 minutes per invocation (90 minutes for some asynchronous and event source invocations on Managed Instances).
    source: https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
  - id: lambda-gpu
    text: Since November 2026, G-series EC2 instances can run GPU-accelerated Lambda functions through Lambda Managed Instances.
    source: https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-gpu-managed-instances/
  - id: fargate-no-gpu
    text: The gpu task definition parameter is not valid in Amazon ECS tasks that run on Fargate.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/fargate-tasks-services.html#fargate-task-parameters
  - id: eks-inference
    text: Amazon EKS runs inference on NVIDIA GPUs or AWS Trainium with standard Kubernetes APIs and open source model servers such as vLLM.
    source: https://docs.aws.amazon.com/eks/latest/userguide/ml-inference.html
  - id: ec2-dlami
    text: AWS Deep Learning AMIs are machine images for EC2 instances, preconfigured with CUDA and popular deep learning frameworks.
    source: https://docs.aws.amazon.com/dlami/latest/devguide/what-is-dlami.html
  - id: batch-spot
    text: AWS Batch managed compute environments provision and manage compute for batch jobs, and can use EC2 Spot Instances.
    source: https://docs.aws.amazon.com/batch/latest/userguide/managed_compute_environments.html
  - id: bedrock-token
    text: Amazon Bedrock on-demand inference charges per input and output token, with no cost when idle.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/gencost01-bp01.html#implementation-guidance
  - id: bedrock-marketplace
    text: Models from Amazon Bedrock Marketplace are deployed to an endpoint managed by SageMaker AI and can be called through Bedrock APIs.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/amazon-bedrock-marketplace.html
  - id: jumpstart
    text: SageMaker JumpStart deploys pre-trained models from a catalog to preconfigured SageMaker AI inference endpoints, with limited container customization.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html
  - id: edge-local
    text: AWS IoT Greengrass runs inference on edge devices, on locally generated data, with models trained in the cloud.
    source: https://docs.aws.amazon.com/greengrass/v2/developerguide/perform-machine-learning-inference.html
  - id: lambda-serve
    text: "A CPU-based model, such as a scikit-learn one, can run in a Lambda function behind an Amazon API Gateway REST API, with automatic scaling and billing per request."
    source: https://aws.amazon.com/blogs/compute/deploying-machine-learning-models-with-serverless-templates/
  - id: array-job
    text: An AWS Batch array job is submitted once and starts between 2 and 10,000 child jobs that can run at the same time; each child reads its own index from the AWS_BATCH_JOB_ARRAY_INDEX variable.
    source: https://docs.aws.amazon.com/batch/latest/userguide/array_jobs.html
  - id: batch-retry
    text: An AWS Batch retry strategy runs a failed job again, with 1 to 10 attempts; the default is a single attempt.
    source: https://docs.aws.amazon.com/batch/latest/userguide/job_retries.html
  - id: cpu-small
    text: For language models under 2 billion parameters, AWS guidance for EKS recommends CPU by default, because a GPU adds little at a much higher hourly price.
    source: https://docs.aws.amazon.com/eks/latest/best-practices/aiml-cpu-inference.html
cards:
  - id: ml-infrastructure-001
    q: A team has its own trained model and wants managed hosting with auto scaling and instance metrics, with no cluster to run. Which option is the default choice?
    a: "A SageMaker AI real-time endpoint.\nIt is fully managed, scales automatically and publishes metrics."
    facts: [sm-endpoint]
  - id: ml-infrastructure-002
    q: An AWS Lambda function must serve a model that needs a GPU. Is Lambda ruled out?
    a: "No, not since November 2026.\nLambda Managed Instances can run GPU functions on EC2 G-series instances."
    trap: true
    facts: [lambda-gpu]
  - id: ml-infrastructure-003
    q: A containerized model needs a GPU on Amazon ECS. Can the task run on AWS Fargate?
    a: "No. The `gpu` task parameter is not valid on Fargate.\nUse ECS capacity backed by GPU instances."
    facts: [fargate-no-gpu]
  - id: ml-infrastructure-004
    q: A platform team already runs Kubernetes and wants to serve models with an open source server such as vLLM on GPUs. Which AWS service fits?
    a: "Amazon EKS.\nIt uses standard Kubernetes APIs with NVIDIA GPUs or Trainium."
    facts: [eks-inference]
  - id: ml-infrastructure-005
    q: Millions of stored records must be scored offline by a container, on capacity that can be interrupted to save money. Which AWS service runs the jobs?
    a: "AWS Batch.\nIts managed compute environments provision capacity and can use Spot Instances."
    facts: [batch-spot]
  - id: ml-infrastructure-006
    q: An application calls a foundation model a few times a day at irregular hours. Should the team use Amazon Bedrock on-demand or run its own inference instance?
    a: "Bedrock on-demand.\nIt charges per token with no idle cost, while an endpoint instance is paid for as an instance."
    facts: [bedrock-token, instance-billing]
  - id: ml-infrastructure-007
    q: A model from Amazon Bedrock Marketplace is called through Bedrock APIs. Where does it actually run?
    a: "On an endpoint managed by SageMaker AI.\nYou subscribe to the model and deploy it first."
    trap: true
    facts: [bedrock-marketplace]
  - id: ml-infrastructure-008
    q: A team wants a popular open source model on its own SageMaker AI endpoint with little configuration. What should it use?
    a: "SageMaker JumpStart.\nIt deploys catalog models to preconfigured endpoints, with limited container customization."
    facts: [jumpstart]
  - id: ml-infrastructure-009
    q: Cameras at a site with an unreliable network must run a model on the images they capture. Where should inference run?
    a: "On the device, with AWS IoT Greengrass.\nThe model is trained in the cloud and runs on local data."
    facts: [edge-local]
  - id: ml-infrastructure-034
    q: "A small scikit-learn model gets a few API calls at unpredictable times, and nobody wants to manage or pay for idle servers. Which hosting target fits?"
    a: "**AWS Lambda** behind **Amazon API Gateway**.\nIt scales by itself and is billed per request, while an endpoint instance is paid for as an instance."
    facts: [lambda-serve, instance-billing]
  - id: ml-infrastructure-035
    q: "A job must run the same model over 5,000 input files on AWS Batch. How do you start it without 5,000 submissions?"
    a: "Submit one **array job** with 5,000 children.\n- Each child picks its file by its array index."
    facts: [array-job]
  - id: ml-infrastructure-036
    q: "AWS Batch jobs on Spot Instances fail when an instance is reclaimed and do not start again. What is missing?"
    a: "A **retry strategy** with more than one attempt.\n- The default is a single attempt."
    trap: true
    facts: [batch-retry]
  - id: ml-infrastructure-037
    q: "A small model that extracts names from text can take a few hundred milliseconds, and cost matters most. Does it need a GPU instance on AWS?"
    a: "Probably not. Test a **CPU instance** first.\n- Large models, or strict latency under high load, are what justify an accelerator."
    trap: true
    facts: [cpu-small]
---
A trained model can run in many places. The choice trades control for work: the more you control, the more you operate.

### How it works

| Target | When it fits | When it does not |
|---|---|---|
| Bedrock on-demand | A catalog foundation model, irregular traffic | Your own serving engine |
| Bedrock Marketplace | A specialized catalog model through Bedrock APIs | Pay only by token |
| JumpStart endpoint | A catalog model in your SageMaker AI account | Deep container changes |
| SageMaker AI endpoint | Your own model, managed hosting | A team standardized on Kubernetes |
| Lambda | Small models, irregular or event-driven calls within its limits | Long jobs past the timeout, models over the size limits |
| ECS | Containers with simple operation | GPU on Fargate |
| EKS | Kubernetes skills, shared GPU clusters | Teams that want no cluster |
| EC2 | Full control of the machine | Teams that want managed hosting |
| AWS Batch | Large offline jobs | Live requests |

1. Ask whether a catalog foundation model is enough. If so, start with a managed option.
2. If you need your own weights, network isolation or engine settings, move to SageMaker AI or containers.
3. Look at traffic. Little or irregular traffic favors paying by token. Constant high traffic can favor instances.
4. Data that must be processed with no network points to the device.

### Exam cues

- If the question says own model with managed scaling and monitoring, think SageMaker AI endpoint.
- If the question says existing Kubernetes platform, think EKS.
- If the question says large offline scoring on Spot, think AWS Batch.
- If the question says lightweight model, irregular traffic and no servers, think Lambda with API Gateway, because you pay per request.
- If the question says irregular calls to a foundation model, think Bedrock on-demand, because idle time costs nothing.
- If the question says GPU containers with no hosts, rule out Fargate.

### Remember

- Lambda: 10,240 MB memory, 10 GB image, 30 minutes.
- Lambda GPU functions need Managed Instances (November 2026).
- Fargate tasks have no GPU.
- AWS Batch: one array job starts up to 10,000 children, and retries must be set.
- Small models: try CPU before GPU.

> **Trap:** Older material says Lambda has no GPU and stops at 15 minutes. The limit is now 30 minutes and GPU functions exist, but only on Lambda Managed Instances.
