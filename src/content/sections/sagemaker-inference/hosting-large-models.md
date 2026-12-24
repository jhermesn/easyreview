---
title: Hosting large models
level: associate
order: 80
facts:
  - id: weights
    text: Weight memory is about parameters times bytes per parameter, for example 14 GB for a 7 billion parameter model in FP16, 7 GB in 8-bit and 3.5 GB in 4-bit.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-inference-architecture-and-best-practices-on-aws/model-optimization.html
  - id: total-memory
    text: Inference memory is mainly model weights and activations, the KV cache and runtime overhead.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-inference-architecture-and-best-practices-on-aws/right-sizing-and-auto-scaling.html
  - id: sharding
    text: Tensor parallelism spreads model weights and KV cache over several GPUs, so a model too large for one GPU can be served, at the cost of communication between them.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-inference-architecture-and-best-practices-on-aws/right-sizing-and-auto-scaling.html
  - id: uncompressed
    text: For large models AWS recommends uncompressed artifacts under an S3 prefix, referenced by ModelDataSource, because compressing and unpacking a huge archive takes long.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/large-model-inference-uncompressed.html
  - id: uncompressed-excl
    text: ModelDataSource cannot be used with batch transform, serverless endpoints, multi-model endpoints or AWS Marketplace.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/large-model-inference-uncompressed.html
  - id: timeouts
    text: Raise ContainerStartupHealthCheckTimeoutInSeconds when logs show a health check timeout, and ModelDataDownloadTimeoutInSeconds for models over 40 GB.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/large-model-inference-hosting.html
  - id: volume
    text: Increase VolumeSizeInGB for a model over 30 GB on an instance without a local disk.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/large-model-inference-hosting.html
  - id: quantization
    text: Quantization uses less precise data types, so a model can run on cheaper GPUs, but it may be less accurate than the source model.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-optimize.html
  - id: compilation
    text: Compilation optimizes a model for a chosen hardware type without losing accuracy and avoids compiling when a new instance starts, which shortens deployment and scale out.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-optimize.html
  - id: speculative
    text: Speculative decoding lets a small draft model propose tokens that the large target model checks, lowering latency without lowering quality.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-optimize.html
  - id: job
    text: A SageMaker AI optimization job applies the chosen techniques to a source model and uploads the optimized model to an output location.
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateOptimizationJob.html
  - id: parts
    text: A SageMaker AI model combines a container image with inference code and model artifacts stored in Amazon S3, and an endpoint serves it.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-deploy-models.html
  - id: delete
    text: Deleting a SageMaker AI endpoint stops its charges and frees its resources, while the endpoint configuration and the model remain.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-delete-resources.html
cards:
  - id: sagemaker-inference-055
    q: Roughly how much memory do the weights of a 13 billion parameter model need in FP16 and in 4-bit on SageMaker AI?
    a: "About **26 GB** and **6.5 GB** (2 bytes and half a byte per parameter).\nThe KV cache and overhead come on top."
    facts: [weights, total-memory]
  - id: sagemaker-inference-056
    q: A language model does not fit on one GPU of a SageMaker AI instance with several GPUs. What serves it without losing precision?
    a: "**Tensor parallelism**, which spreads weights and KV cache over the GPUs."
    facts: [sharding]
  - id: sagemaker-inference-057
    q: A SageMaker AI endpoint for a large model spends most of its startup unpacking model.tar.gz. What helps?
    a: "Store the artifacts **uncompressed** under an S3 prefix and use `ModelDataSource`."
    facts: [uncompressed]
  - id: sagemaker-inference-059
    q: An LLM on SageMaker AI must cost less and may lose a little accuracy. Quantization or speculative decoding?
    a: "**Quantization**, which lowers hardware needs and can cost accuracy.\nSpeculative decoding targets latency and keeps quality."
    facts: [quantization, speculative]
  - id: sagemaker-inference-060
    q: Token generation on a SageMaker AI endpoint must be faster with no change in output quality. Which optimization fits?
    a: "**Speculative decoding**: a draft model proposes and the target model verifies."
    facts: [speculative]
  - id: sagemaker-inference-061
    q: Scale out of a SageMaker AI LLM endpoint is slow because the model compiles on each new instance. What helps?
    a: "**Compile it ahead of time** with an optimization job, for the target hardware."
    facts: [compilation, job]
  - id: sagemaker-inference-062
    q: Can a SageMaker AI multi-model endpoint load uncompressed artifacts through ModelDataSource?
    a: "**No.** Multi-model endpoints, batch transform and serverless endpoints do not support it."
    trap: true
    facts: [uncompressed-excl]
  - id: sagemaker-inference-079
    q: "A large model on an Amazon SageMaker AI real-time endpoint is needed for two hours a day. How can you avoid paying for the rest of the day?"
    a: "**Delete the endpoint** after use and create it again from the kept endpoint configuration.\n- A scheduled Lambda function can make both calls. Allow for the model loading time."
    facts: [delete]
  - id: sagemaker-inference-080
    q: "Which two artifacts must you provide to host your own trained model on Amazon SageMaker AI?"
    a: "A **container image** with the inference code, usually in Amazon ECR, and the **model artifacts** in Amazon S3."
    facts: [parts]
---
A large model is hard to host because it must fit in GPU memory and takes long to load. Size the memory first, then tune loading and speed.

### How it works

1. Estimate weights: parameters times bytes each.
2. Add KV cache and overhead, then pick an instance, sharding if needed.
3. Keep artifacts uncompressed in S3.
4. Raise volume and timeouts for the size.
5. Optimize: quantize, compile or use speculative decoding, then test quality.

| Goal | Technique | Accuracy |
|---|---|---|
| Less memory and cost | Quantization | May drop |
| Faster start and run on set hardware | Compilation | Kept |
| Lower latency | Speculative decoding | Kept |

An endpoint used for a few hours can exist only for those hours. A scheduled function creates it from the stored configuration and deletes it afterwards.

### Exam cues

- If the question says slow model loading, think uncompressed artifacts.
- If the question says model too big for one GPU, think tensor parallelism.
- If the question says health check timeout on a large model, think the startup timeout.

### Remember

- FP16: 2 bytes per parameter.
- Over 40 GB: raise the download timeout.
- Over 30 GB without a local disk: raise the volume.

> **Trap:** Weights that just fit in GPU memory leave no room for the KV cache.
