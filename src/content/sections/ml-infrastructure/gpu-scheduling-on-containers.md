---
title: GPUs on EKS and ECS
level: associate
order: 40
facts:
  - id: eks-ami
    text: EKS accelerated AMIs include NVIDIA or Neuron drivers; the AL2023 NVIDIA AMI leaves the device plugin or DRA driver for you to install, while the Bottlerocket NVIDIA AMI includes the device plugin.
    source: https://docs.aws.amazon.com/eks/latest/userguide/ml-eks-optimized-ami.html
  - id: eks-request
    text: With the NVIDIA device plugin, Kubernetes sees GPUs as an integer count of nvidia.com/gpu resources that a Pod requests.
    source: https://docs.aws.amazon.com/eks/latest/userguide/device-management-nvidia-dra-device-plugin.html
  - id: eks-taints
    text: AWS recommends taints and tolerations so that non-accelerated workloads are not scheduled on accelerated instances.
    source: https://docs.aws.amazon.com/eks/latest/best-practices/aiml-compute.html
  - id: eks-diversity
    text: To improve the chance of getting accelerated capacity, AWS recommends a diverse list of instance types and Availability Zones, and ML Capacity Blocks or On-Demand Capacity Reservations to reserve it.
    source: https://docs.aws.amazon.com/eks/latest/best-practices/aiml-compute.html
  - id: time-slicing
    text: Time-slicing lets several Pods share one NVIDIA GPU with no memory or compute isolation between them.
    source: https://docs.aws.amazon.com/eks/latest/userguide/device-management-nvidia-time-slicing.html
  - id: mig
    text: Multi-Instance GPU (MIG) partitions supported NVIDIA GPUs into isolated instances with their own memory and compute.
    source: https://docs.aws.amazon.com/eks/latest/userguide/device-management-nvidia.html
  - id: ecs-gpu
    text: An Amazon ECS task definition asks for GPUs in resourceRequirements with type GPU, and ECS has a GPU-optimized AMI for EC2 container instances.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-gpu.html
  - id: ecs-mps
    text: ECS can share one NVIDIA GPU across containers with NVIDIA MPS, on Managed Instances and EC2, with per-container memory limits and software-level sharing.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-gpu-sharing.html
  - id: scale-signal
    text: GPU utilization is an unreliable autoscaling signal for inference servers; scale on leading indicators such as request queue depth, time to first token and latency.
    source: https://docs.aws.amazon.com/eks/latest/userguide/ml-inference-autoscaling.html
  - id: cold-start
    text: Large inference images and model weights slow Pod startup; SOCI parallel pull, streaming weights from S3 and caching on local NVMe disks reduce the delay.
    source: https://docs.aws.amazon.com/eks/latest/userguide/ml-inference.html
  - id: gpu-metrics
    text: The NVIDIA DCGM Exporter and vLLM or SGLang metrics give visibility into GPU utilization, GPU memory, latency and token throughput.
    source: https://docs.aws.amazon.com/eks/latest/userguide/ml-inference.html
  - id: karpenter-gpu
    text: Karpenter provisions GPU instances based on Pod resource requests and can scale from zero when idle.
    source: https://docs.aws.amazon.com/eks/latest/userguide/ml-inference.html
cards:
  - id: ml-infrastructure-025
    q: GPU nodes on Amazon EKS use the AL2023 NVIDIA AMI, but Pods that request nvidia.com/gpu find no GPU resource on any node. What is missing?
    a: "The NVIDIA device plugin (or DRA driver).\nThe AL2023 NVIDIA AMI has the drivers but does not include either."
    trap: true
    facts: [eks-ami, eks-request]
  - id: ml-infrastructure-026
    q: Ordinary web Pods are landing on expensive GPU nodes in an Amazon EKS cluster. What keeps them off?
    a: "Taints on the GPU nodes, with tolerations only on GPU workloads."
    facts: [eks-taints]
  - id: ml-infrastructure-027
    q: Two tenants must share one large GPU on Amazon EKS, and neither may affect the other's memory. Time-slicing or MIG?
    a: "MIG, on a GPU that supports it.\nIt gives isolated memory and compute; time-slicing isolates neither."
    facts: [mig, time-slicing]
  - id: ml-infrastructure-028
    q: An Amazon ECS team runs several small models that each use a fraction of one GPU. What can ECS manage for them?
    a: "GPU sharing with NVIDIA MPS.\nEach container gets a GPU memory limit; isolation is software level."
    facts: [ecs-mps]
  - id: ml-infrastructure-029
    q: A vLLM service on Amazon EKS keeps GPU utilization near 100% at very different request loads. Which signal should scale it?
    a: "Request queue depth, with latency or time to first token.\nGPU utilization does not show how much capacity is left."
    trap: true
    facts: [scale-signal]
  - id: ml-infrastructure-030
    q: New inference Pods on Amazon EKS take minutes to start because of a large image and large model weights. What reduces the delay?
    a: "SOCI parallel pull and streaming weights from Amazon S3.\nLocal NVMe caching also helps on G instances."
    facts: [cold-start]
  - id: ml-infrastructure-031
    q: An Amazon EKS scale-up often fails because one GPU instance type has no capacity. What should change first?
    a: "Allow several instance types and Availability Zones.\nReserve capacity with Capacity Blocks or ODCRs when it must be assured."
    facts: [eks-diversity]
  - id: ml-infrastructure-032
    q: How does an Amazon ECS task definition ask for a GPU?
    a: "With `resourceRequirements` of type `GPU` in the container definition."
    facts: [ecs-gpu]
---
Containers do not see a GPU by default. The node needs drivers, the orchestrator must know the GPU exists, and each workload must ask for it.

### How it works

1. Use an accelerated or GPU-optimized AMI with the drivers.
2. On EKS, run the NVIDIA device plugin or DRA driver. On ECS, declare GPUs in the task definition.
3. Keep other workloads off GPU nodes with taints and tolerations.
4. Let Karpenter or your capacity provider add GPU nodes when Pods or tasks need them.
5. Scale replicas on queue and latency signals.

| Sharing method | Isolation | Where |
|---|---|---|
| Time-slicing | None between Pods | EKS |
| MIG | Hardware, supported GPUs only | EKS |
| MPS | Software, per-container memory limit | ECS on EC2 or Managed Instances |

### Exam cues

- If the question says Pods cannot see GPUs, think device plugin.
- If the question says hardware isolation when sharing a GPU, think MIG.
- If the question says scale an inference server, think queue depth, not CPU or GPU utilization.
- If the question says slow Pod start, think image pull and model loading.

### Remember

- GPUs are requested as whole numbers with the device plugin, unless sharing is set up.
- Time-slicing gives no isolation.
- DCGM Exporter shows GPU use and memory.

> **Trap:** High GPU utilization does not mean the server is out of capacity, and low CPU use says nothing about a GPU service.
