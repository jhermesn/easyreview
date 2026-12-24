---
title: Capacity of language model serving
level: professional
order: 90
facts:
  - id: batching
    text: With continuous batching the serving engine admits and removes requests at each decode step, so a finished request frees its slot at once.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-inference-architecture-and-best-practices-on-aws/system-optimizations.html
  - id: kv
    text: KV cache size grows with context length times the number of concurrent requests, and can become the largest memory consumer.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-inference-architecture-and-best-practices-on-aws/right-sizing-and-auto-scaling.html
  - id: maxlen
    text: The maximum sequence length sets how much KV cache each request may use; too high wastes memory and throughput, too low rejects requests, so set it from the P95 or P99 of real traffic.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-inference-architecture-and-best-practices-on-aws/system-optimizations.html
  - id: limits
    text: A low concurrency cap can leave the GPU underused in bursts, a high one raises latency per request, and reserving too much GPU memory risks out-of-memory errors.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-inference-architecture-and-best-practices-on-aws/system-optimizations.html
  - id: tp-workers
    text: In LMI containers, option.tensor_parallel_degree sets how many GPUs the model is split over and also controls how many workers per model start.
    source: https://aws.amazon.com/blogs/machine-learning/boost-inference-performance-for-mixtral-and-llama-2-models-with-new-amazon-sagemaker-containers/
  - id: parallel
    text: Tensor parallelism fits large models and lowers latency per request at the cost of communication, while data parallel replicas add throughput.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-inference-architecture-and-best-practices-on-aws/system-optimizations.html
  - id: phases
    text: Prefill processes the whole prompt and is limited by compute, affecting time to first token; decode makes one token at a time and is limited by memory bandwidth.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-inference-architecture-and-best-practices-on-aws/how-ai-inference-works.html
  - id: benchmark
    text: Size throughput by benchmarking with realistic input lengths, output lengths and concurrency on the intended engine and quantization, then divide peak demand by measured throughput and add headroom.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-inference-architecture-and-best-practices-on-aws/right-sizing-and-auto-scaling.html
  - id: signals
    text: A growing request queue, time to first token and KV cache use are signals to scale LLM serving, ahead of exhaustion because new replicas can take minutes.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-inference-architecture-and-best-practices-on-aws/right-sizing-and-auto-scaling.html
  - id: kv-quant
    text: Lowering KV cache precision from FP16 to FP8 halves the memory of the cache.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-inference-architecture-and-best-practices-on-aws/model-optimization.html
  - id: streaming
    text: InvokeEndpointWithResponseStream returns the output of a SageMaker AI endpoint as a series of parts, and the model container must support streaming.
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_runtime_InvokeEndpointWithResponseStream.html
  - id: dynamic-delay
    text: Dynamic batching sends a batch when it reaches the maximum size or when the maximum batch delay ends, so the delay setting limits how long a first request waits for others.
    source: https://aws.amazon.com/blogs/machine-learning/improve-throughput-performance-of-llama-2-models-using-amazon-sagemaker/
  - id: ultraservers
    text: EC2 UltraServers connect several EC2 instances with a dedicated high-bandwidth, low-latency accelerator interconnect, for models that need more memory than one instance has.
    source: https://aws.amazon.com/ec2/ultraservers/
cards:
  - id: sagemaker-inference-071
    q: A SageMaker AI LLM endpoint allows 128K tokens per request, but real requests stay under 8K and concurrency is low. What do you change?
    a: "**Lower the maximum sequence length** to fit real P95 or P99 traffic.\nThe KV cache budget then serves more requests."
    facts: [maxlen, kv]
  - id: sagemaker-inference-072
    q: An LMI endpoint on an 8-GPU instance uses tensor parallel degree 8 for a model that fits on 4 GPUs. How can throughput rise?
    a: "Use **degree 4**, so the GPUs hold two workers, then benchmark.\nDegree 8 favors latency or fit; replicas add throughput."
    facts: [tp-workers, parallel]
  - id: sagemaker-inference-073
    q: A SageMaker AI LLM has a high time to first token on very long prompts while token generation is fine. Which phase is the limit?
    a: "**Prefill**, which processes the whole prompt and is compute-bound."
    facts: [phases]
  - id: sagemaker-inference-074
    q: Output tokens per second of an LLM on SageMaker AI are low although GPU compute looks free. Why can this happen?
    a: "**Decode is limited by memory bandwidth**, not compute: each token reads weights and cache."
    trap: true
    facts: [phases]
  - id: sagemaker-inference-075
    q: A SageMaker AI LLM endpoint shows idle GPU capacity while requests queue in bursts. Which serving limit do you suspect?
    a: "The **concurrency or batch cap** is too low. Raise it step by step, watching latency and memory."
    facts: [limits, batching]
  - id: sagemaker-inference-068
    q: How do you estimate the instance count for a SageMaker AI LLM endpoint before launch?
    a: "**Benchmark one instance** with your prompt and answer lengths and concurrency, then divide peak demand by it and add headroom."
    facts: [benchmark]
  - id: sagemaker-inference-069
    q: A SageMaker AI LLM endpoint runs out of cache under long contexts, while weights are already small. What halves cache memory?
    a: "**Quantize the KV cache from FP16 to FP8**, then check quality."
    facts: [kv-quant, kv]
  - id: sagemaker-inference-070
    q: Why should scaling of a SageMaker AI LLM endpoint start before the GPUs are fully used up?
    a: "New replicas take **minutes** to start and load. Watch queue growth and time to first token."
    facts: [signals]
  - id: sagemaker-inference-076
    q: "An application calls `InvokeEndpointWithResponseStream` on Amazon SageMaker AI, but users still see the full answer at once. Where do you look?"
    a: "At **every layer after the endpoint**: one that collects the full response removes the benefit.\n- Check too that the container supports streaming."
    trap: true
    facts: [streaming]
  - id: sagemaker-inference-077
    q: "A SageMaker AI endpoint uses dynamic batching with a large batch size and a long maximum batch delay. At night, answers are slow although traffic is low. Why?"
    a: "Few requests arrive, so each waits for the **maximum batch delay** to end before its batch starts.\n- Lower the delay, or use continuous batching for text generation."
    facts: [dynamic-delay, batching]
  - id: ec2-283
    q: "A model is too large for the accelerators of a single Amazon EC2 instance. Which EC2 option makes several instances work as one large node?"
    a: "**EC2 UltraServers**, which link the accelerators of several instances with a dedicated interconnect."
    facts: [ultraservers]
---
Serving capacity of a language model is set mostly by GPU memory and memory bandwidth. A simple mental model is that weights take a fixed part and open requests share what is left as KV cache.

### How it works

1. Prefill reads the prompt and fills the KV cache.
2. Decode adds one token per step.
3. Continuous batching swaps finished requests for waiting ones.
4. When the cache or the concurrency cap is full, requests wait.
5. Benchmark, set limits, then scale on queue and latency signals.

| Symptom | Likely move |
|---|---|
| Few concurrent requests, short traffic | Lower maximum sequence length |
| Queue while GPU is underused | Raise concurrency or batch limits |
| Out-of-memory errors | Lower memory or batch limits |
| Slow answers when traffic is low | Shorter maximum batch delay |
| Model fits in half the GPUs, low throughput | Lower tensor parallel degree |

### Exam cues

- If the question says more concurrent users on the same GPUs, think shorter maximum length or a quantized cache.
- If the question says slow first token on long prompts, think prefill.
- If the question says users should see text while it is generated, think `InvokeEndpointWithResponseStream`, with streaming in every layer up to the user.
- If the question says plan capacity, think benchmarking with representative lengths.

### Remember

- KV cache grows with context length and concurrent requests.
- FP8 cache is half the size of FP16.
- UltraServers: several instances joined into one node for very large models.
- Scale early; replicas start in minutes.

> **Trap:** Tensor parallelism over more GPUs is not the same as more copies; it splits one copy.
