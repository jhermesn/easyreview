---
title: Compute for built-in algorithms
level: associate
order: 65
facts:
  - id: parallelizable
    text: "More instances help only built-in algorithms that support distributed training. Seq2Seq and semantic segmentation train on one GPU instance, LDA on one CPU instance, and Object2Vec on one CPU or GPU instance."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/common-info-all-im-models.html
  - id: xgboost-gpu
    text: "SageMaker AI XGBoost 1.2-2 and later can train on GPU instances, with the tree_method hyperparameter set to gpu_hist."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost.html#Instance-XGBoost-training-gpu
  - id: xgboost-dask
    text: "From version 1.5-1, XGBoost can use every GPU of multi-GPU instances through Dask (use_dask_gpu_training). The input must be CSV or Parquet, FullyReplicated and not in pipe mode."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost.html#Instance-XGBoost-distributed-training-gpu
  - id: xgboost-cpu
    text: "To train XGBoost on several CPU instances, divide the input between them with ShardedByS3Key and provide at least as many files as instances."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost.html#Instance-XGBoost-distributed-training-divide-data
  - id: lightgbm
    text: "SageMaker AI LightGBM trains on CPU only, on one or several instances. It is memory-bound, so a general purpose instance such as M5 is a better choice than a compute optimized one."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/lightgbm.html
  - id: deepar
    text: "For DeepAR, AWS recommends starting with one CPU instance. GPUs and more machines raise throughput only for large models or large mini-batches, for example above 512."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deepar.html
  - id: deepar-inference
    text: "DeepAR supports only CPU instances for inference."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deepar.html
  - id: rcf
    text: "Random Cut Forest does not take advantage of GPU hardware, so train it on CPU instances."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/randomcutforest.html
  - id: rcf-channels
    text: "Random Cut Forest accepts only ShardedByS3Key for the train channel and only FullyReplicated for the test channel."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/randomcutforest.html
  - id: kmeans
    text: "AWS recommends CPU instances for k-means training. It uses only one GPU per instance, so a multi-GPU instance is wasted."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/k-means.html
  - id: kmeans-channels
    text: "For k-means, AWS recommends ShardedByS3Key on the train channel and FullyReplicated on the optional test channel."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/k-means.html
  - id: fm
    text: "AWS recommends CPU instances for Factorization Machines. GPU training accepts only dense data, and the algorithm is mostly used on sparse data."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/fact-machines.html
  - id: semseg
    text: "For semantic segmentation with large batch sizes, AWS recommends a GPU instance that has more memory."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/semantic-segmentation.html
cards:
  - id: sagemaker-training-088
    q: "A SageMaker AI semantic segmentation training job is slow on one GPU instance. Will adding a second instance help?"
    a: "**No**. This algorithm trains on a single instance.\nFor large batches, AWS recommends a GPU instance with more memory."
    trap: true
    facts: [parallelizable, semseg]
  - id: sagemaker-training-089
    q: "A SageMaker XGBoost training job is moved to a GPU instance. Which hyperparameter makes it train on the GPU?"
    a: "`tree_method` set to **gpu_hist**, on version 1.2-2 or later."
    facts: [xgboost-gpu]
  - id: sagemaker-training-090
    q: "A SageMaker XGBoost job runs on an instance with 4 GPUs, but only one is used. What is needed to use all of them?"
    a: "**Dask GPU training** (`use_dask_gpu_training`), from version 1.5-1.\nIt needs CSV or Parquet, fully replicated input and no pipe mode."
    facts: [xgboost-dask]
  - id: sagemaker-training-091
    q: "SageMaker XGBoost trains on several CPU instances. Should the training channel be FullyReplicated or ShardedByS3Key?"
    a: "**ShardedByS3Key**, with at least as many files as instances.\nFullyReplicated is for the Dask GPU setup."
    trap: true
    facts: [xgboost-cpu, xgboost-dask]
  - id: sagemaker-training-092
    q: "A SageMaker AI LightGBM training job is slow, and a team proposes a GPU instance. Is that a good idea?"
    a: "**No**. LightGBM trains on CPU only.\nUse a general purpose instance with enough memory, or several instances."
    trap: true
    facts: [lightgbm]
  - id: sagemaker-training-093
    q: "A small SageMaker AI DeepAR model is trained for the first time. Which instance does AWS suggest, and can its endpoint use a GPU?"
    a: "Start with **one CPU instance**.\nInference is **CPU only**."
    facts: [deepar, deepar-inference]
  - id: sagemaker-training-094
    q: "Which data distribution do the train and test channels of SageMaker AI Random Cut Forest need?"
    a: "**ShardedByS3Key** for train and **FullyReplicated** for test.\nAWS recommends the same split for k-means."
    facts: [rcf-channels, kmeans-channels]
  - id: sagemaker-training-095
    q: "A team trains SageMaker AI Factorization Machines on sparse click data. CPU or GPU instances?"
    a: "**CPU**.\nGPU training works only with dense data."
    trap: true
    facts: [fm]
  - id: sagemaker-training-096
    q: "A SageMaker AI k-means job runs on an instance with 8 GPUs. Is that a good use of the instance?"
    a: "**No**. Only **one GPU per instance** is used, and CPU instances are recommended."
    trap: true
    facts: [kmeans]
---
Built-in algorithms do not all use hardware in the same way. A bigger instance, a GPU or a second machine helps only when the algorithm can use it, and otherwise it only adds cost.

### How it works

1. Check whether the algorithm uses a GPU at all.
2. Check whether it can train on several instances.
3. When it can, set how the S3 data is distributed between them.

| Algorithm | Training compute | Watch out |
|---|---|---|
| XGBoost | CPU, or GPU with `gpu_hist` | Several GPUs per instance need Dask |
| LightGBM | CPU, one or more instances | Memory matters more than raw compute |
| DeepAR | Start with one CPU instance | Inference is CPU only |
| Random Cut Forest | CPU, one or more instances | No gain from a GPU |
| k-means | CPU recommended | One GPU per instance at most |
| Factorization Machines | CPU recommended | GPU only for dense data |
| Seq2Seq, semantic segmentation | One GPU instance | No second instance |
| LDA | One CPU instance | No GPU, no second instance |
| Object2Vec | One CPU or GPU instance | No second instance |

### Exam cues

- If the question says faster training by adding instances, check first that the algorithm supports it.
- If the question says XGBoost on several CPU instances, think ShardedByS3Key.
- If the question says XGBoost on all GPUs of an instance, think Dask with fully replicated data.
- If the question says sparse data and Factorization Machines, think CPU.

### Remember

- CPU only: LightGBM, Random Cut Forest, LDA.
- GPU only for training: Seq2Seq, semantic segmentation.
- Random Cut Forest and k-means: shard the train channel, replicate the test channel.

> **Trap:** A GPU is not the faster choice for every algorithm. Some built-in algorithms cannot use it.
