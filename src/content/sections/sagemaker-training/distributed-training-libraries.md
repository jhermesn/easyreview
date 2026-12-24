---
title: Distributed training libraries
level: associate
order: 45
facts:
  - id: allreduce
    text: "AllReduce is the collective operation that synchronizes gradients between GPUs at the end of each iteration of data parallel training."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-parallel-intro.html
  - id: smddp
    text: "The SageMaker AI distributed data parallelism library (SMDDP) reduces communication overhead between nodes with AllReduce and AllGather versions tuned for AWS infrastructure."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-parallel.html
  - id: smddp-support
    text: "SMDDP requires specific instance types, its AllGather works only on P4 instances, and its support for TensorFlow has ended."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/distributed-data-parallel-support.html
  - id: smp
    text: "The SageMaker model parallelism library v2 (SMP) follows the APIs of PyTorch Fully Sharded Data Parallel (FSDP), so an FSDP script needs few changes."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-parallel-v2.html
  - id: smp-where
    text: "SMP v2 works in SageMaker training jobs and on SageMaker HyperPod clusters."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-parallel-v2.html
  - id: sharded
    text: "Sharded data parallelism splits the model parameters, gradients and optimizer states across GPUs. The memory it frees allows a larger model or batch."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-parallel-core-features-v2-sharded-data-parallelism.html
  - id: offload
    text: "Activation offloading moves activations to CPU memory after the forward pass and brings them back for the backward pass. In SMP it applies only together with activation checkpointing."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-parallel-core-features-v2-pytorch-activation-offloading.html
  - id: third-party
    text: "SageMaker training jobs can also run third-party libraries, such as Horovod in a framework container or DeepSpeed that you install."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/distributed-training-options.html
  - id: efa-container
    text: "To use an Elastic Fabric Adapter (EFA) with your own training container, the image must install the EFA software and tools such as MPI and NCCL."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-training-efa.html
cards:
  - id: sagemaker-training-081
    q: "A multi-node data parallel training job on SageMaker AI spends too much time synchronizing gradients. Which SageMaker AI library targets this?"
    a: "The **data parallelism library (SMDDP)**.\nIts AllReduce and AllGather operations are tuned for AWS infrastructure."
    facts: [smddp, allreduce]
  - id: sagemaker-training-082
    q: "Which collective operation makes all GPUs of a data parallel training job agree on the gradients after each iteration?"
    a: "**AllReduce**."
    facts: [allreduce]
  - id: sagemaker-training-083
    q: "A PyTorch FSDP script for a very large model must run on SageMaker AI with memory optimizations and few code changes. Which library fits, SMDDP or SMP?"
    a: "**SMP**, the model parallelism library.\nVersion 2 follows the FSDP APIs. SMDDP speeds up communication."
    trap: true
    facts: [smp, smddp]
  - id: sagemaker-training-084
    q: "In a SageMaker training job, the optimizer states and gradients take too much GPU memory although each batch is small. Which technique splits them across the GPUs?"
    a: "**Sharded data parallelism**.\nPlain data parallelism would keep a full copy on every GPU."
    trap: true
    facts: [sharded]
  - id: sagemaker-training-085
    q: "A SageMaker training job with SMP should keep activations out of GPU memory between the forward and the backward pass. Which feature does this, and what must be on with it?"
    a: "**Activation offloading** to CPU memory, together with **activation checkpointing**."
    facts: [offload]
  - id: sagemaker-training-086
    q: "A team already trains with DeepSpeed and wants to use SageMaker training jobs. Must it rewrite the code for the SageMaker AI libraries?"
    a: "**No**. SageMaker training jobs can run third-party libraries such as DeepSpeed and Horovod."
    trap: true
    facts: [third-party]
  - id: sagemaker-training-087
    q: "A SageMaker training job uses EFA-enabled instances and a custom container, but the container does not recognize the EFA device. What is missing?"
    a: "The **EFA software** in the image, along with tools such as MPI and NCCL.\nChoosing the instance type is not enough."
    trap: true
    facts: [efa-container]
---
Distributed training needs code that moves data between GPUs. These libraries supply it: some make the exchange faster, others split a model that is too large for one GPU.

### How it works

1. In data parallel training, AllReduce combines the gradients after every iteration.
2. SMDDP replaces that exchange with a version tuned for AWS networking.
3. When one full copy per GPU no longer fits, sharded data parallelism splits the model state across GPUs.
4. Activation offloading can move more data out of GPU memory for part of each step.

| Library | Main job | Choose when |
|---|---|---|
| SMDDP | Faster communication between nodes | The model fits, but synchronizing is slow |
| SMP v2 | Split and shrink a large model | The model state does not fit, script uses PyTorch FSDP |
| Horovod, DeepSpeed | Third-party distributed training | The code already uses them |

### Exam cues

- If the question says gradient synchronization overhead between nodes, think SMDDP, because it speeds up AllReduce.
- If the question says split parameters, gradients and optimizer states, think sharded data parallelism.
- If the question says keep activations in CPU memory, think activation offloading. If it says compute them again, think activation checkpointing.
- If the question says custom container with EFA, think of the EFA software inside the image.

### Remember

- SMDDP: data parallel. SMP: model parallel.
- SMP v2 runs in training jobs and on HyperPod.
- SMDDP needs specific instance types and no longer supports TensorFlow.

> **Trap:** Sharded data parallelism is not plain data parallelism. Plain data parallelism keeps a full model copy on every GPU, so it does not help when the model does not fit.
