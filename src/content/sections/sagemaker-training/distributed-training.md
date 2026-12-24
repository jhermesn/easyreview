---
title: Distributed training
level: associate
order: 40
facts:
  - id: scale-up
    text: "Teams often start with several accelerators in one instance and then move to clusters. Communication overhead between nodes grows with the cluster and lowers performance."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-parallel.html
  - id: data-parallel
    text: "In data parallelism each GPU holds a copy of the model, trains on a different batch and synchronizes the weight updates with the others. The global batch is the number of model copies times the batch per copy."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/distributed-training.html
  - id: model-parallel
    text: "Model parallelism splits a model across GPUs, for a model that does not fit in the memory of one device. Forms include pipelining, tensor parallelism and sharding."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/distributed-training.html
  - id: libraries
    text: "SageMaker AI has its own data parallel and model parallel libraries, and also supports open source options such as PyTorch DistributedDataParallel, torchrun and MPI."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/distributed-training.html
  - id: learning-rate
    text: "When more nodes raise the global batch size, increase the learning rate, for example with a gradual warmup from a small value."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-parallel-config.html
  - id: mixed
    text: "Mixed precision training with half precision types speeds up training and uses less memory."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/distributed-training-strategies.html
  - id: loss-scaling
    text: "For FP16 and BF16, static or dynamic loss scaling handles convergence problems caused by rounded gradients."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-parallel-core-features-v2-mixed-precision.html
  - id: activation-checkpointing
    text: "Activation checkpointing clears some activations and recomputes them in the backward pass, which trades extra compute time for lower memory use."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-parallel-core-features-v2-pytorch-activation-checkpointing.html
  - id: accumulation
    text: "Gradient accumulation sums gradients over several small batches before one weight update, which imitates a larger batch with less memory."
    source: https://aws.amazon.com/blogs/machine-learning/advanced-fine-tuning-methods-on-amazon-sagemaker-ai/
  - id: network
    text: "For multi-node training, AWS advises keeping instances, subnet and data in one Region and Availability Zone, and recommends EFA-enabled GPU instances for large models."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/distributed-training-get-started.html
  - id: hyperpod
    text: "SageMaker HyperPod runs resilient clusters for large model training, orchestrated with Slurm or Amazon EKS, and detects and replaces faulty hardware."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-hyperpod.html
  - id: auto-resume
    text: "HyperPod auto-resume on Slurm restarts a training job from the last checkpoint after a node is replaced or rebooted."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-hyperpod-resiliency-slurm-auto-resume.html
cards:
  - id: sagemaker-training-030
    q: "A SageMaker training job on one GPU is too slow, and the instance type has bigger options with more GPUs. Why try a bigger single instance before several instances?"
    a: "Several instances add **communication overhead** between nodes, which grows with the cluster."
    facts: [scale-up]
  - id: sagemaker-training-031
    q: "A model fits on one GPU, but the training data is very large and a SageMaker training job takes days. Which parallelism fits?"
    a: "**Data parallelism**.\nEach GPU has the whole model and processes a different part of the batch."
    facts: [data-parallel]
  - id: sagemaker-training-032
    q: "A SageMaker training job runs out of GPU memory because the model itself does not fit on one GPU, even with a tiny batch. Which parallelism fits?"
    a: "**Model parallelism**.\nThe model is split across GPUs."
    trap: true
    facts: [model-parallel]
  - id: sagemaker-training-033
    q: "After moving a SageMaker training job from 1 to 8 GPUs with data parallelism, the global batch is 8 times larger and the model converges slowly. What should change?"
    a: "Raise the **learning rate**, ramping it up with **warmup**."
    facts: [learning-rate]
  - id: sagemaker-training-034
    q: "A SageMaker training job should use less GPU memory and run faster on recent GPUs, with the same model. Which technique fits, and what protects the small gradients?"
    a: "**Mixed precision** (FP16 or BF16), with **loss scaling**."
    facts: [mixed, loss-scaling]
  - id: sagemaker-training-035
    q: "A SageMaker training job runs out of memory, and extra compute time is acceptable. Which technique recomputes activations instead of storing them?"
    a: "**Activation checkpointing**.\nIt saves memory during a step; it does not save the model to S3 like training checkpoints."
    trap: true
    facts: [activation-checkpointing]
  - id: sagemaker-training-036
    q: "A SageMaker training job needs the effect of a batch of 256, but only 32 samples fit in GPU memory. What can the script do?"
    a: "**Gradient accumulation** over 8 small batches before each weight update."
    facts: [accumulation]
  - id: sagemaker-training-037
    q: "A multi-node SageMaker training job spends much of its time exchanging data between nodes. Which infrastructure choices cut that time?"
    a: "**EFA-enabled** GPU instances, with instances, subnet and data in one **Availability Zone**."
    facts: [network]
  - id: sagemaker-training-038
    q: "A team trains a very large model for weeks and wants failed accelerators replaced automatically on a Slurm cluster. Which SageMaker AI option fits?"
    a: "**SageMaker HyperPod**.\nWith auto-resume the job restarts from the last checkpoint."
    facts: [hyperpod, auto-resume]
---
Distributed training spreads one training job over several GPUs or instances. Data parallelism splits the data. Model parallelism splits the model.

### How it works

1. With data parallelism, each GPU gets the full model and its own batch.
2. Gradients are combined and every copy gets the same update.
3. With model parallelism, each GPU holds only part of the model and data flows through the parts.

| Problem | Choose |
|---|---|
| Too much data, model fits | Data parallelism |
| Model does not fit in one GPU | Model parallelism |
| Memory slightly short | Mixed precision, accumulation or activation checkpointing |
| Weeks of training on a long-lived cluster | HyperPod |

### Exam cues

- If the question says large dataset and long training time, think data parallelism.
- If the question says out of memory because of model size, think model parallelism.
- If the question says resilient cluster with Slurm or EKS, think HyperPod.
- If the question says slow communication between nodes, think EFA and one Availability Zone.

### Remember

- Global batch = number of model replicas times batch per replica.
- Larger global batch: higher learning rate with warmup.
- FP16 and BF16: use loss scaling.

> **Trap:** More instances do not always mean a faster job. Communication between nodes can eat the gain.
