---
title: Attention and text generation
level: associate
order: 80
facts:
  - id: tokenizer
    text: "Different models use different tokenization strategies, so token counts are model-specific."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/count-tokens.html
  - id: mask
    text: "An attention mask keeps a model from attending to padding tokens added to fill a sequence to the set length."
    source: https://aws.amazon.com/blogs/machine-learning/build-a-robust-text-based-toxicity-predictor/
  - id: truncation
    text: "In SageMaker JumpStart Llama fine-tuning, sequences longer than max_input_length after tokenization are truncated, and many padding tokens waste compute and can hurt performance."
    source: https://aws.amazon.com/blogs/machine-learning/fine-tune-llama-3-for-text-generation-on-amazon-sagemaker-jumpstart/
  - id: attention
    text: "Self-attention lets a model weigh the other parts of the input when processing each element, and positional encoding adds order, which attention alone lacks."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-inference-architecture-and-best-practices-on-aws/how-ai-inference-works.html
  - id: types
    text: "Encoder-only models read in both directions (embeddings, classification). Decoder-only models use causal attention that sees only earlier positions (generation). Encoder-decoder models encode the input, then generate (translation, for example)."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-inference-architecture-and-best-practices-on-aws/how-ai-inference-works.html
  - id: decode
    text: "An LLM first processes the whole prompt in one pass (prefill), then generates one token at a time (decode)."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-inference-architecture-and-best-practices-on-aws/how-ai-inference-works.html
  - id: kv-cache
    text: "The KV cache keeps keys and values of past tokens in GPU memory so they are not recomputed, and it grows linearly with sequence length."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-inference-architecture-and-best-practices-on-aws/how-ai-inference-works.html
  - id: rnn
    text: "Recurrent networks process a sequence one step at a time and struggle with long sequences; transformers process sequences in parallel and handle long-range dependencies better."
    source: https://aws.amazon.com/what-is/transformers-in-artificial-intelligence/
  - id: multi-head
    text: "Multi-head attention uses several attention heads at once. Every head can focus on other parts of the text, so the model captures different kinds of relationships between words."
    source: https://aws.amazon.com/what-is/generative-ai/
cards:
  - id: generative-ai-063
    q: Sequences of different lengths are padded into one batch for a transformer. What keeps the padding from influencing the result?
    a: "The **attention mask**."
    facts: [mask]
  - id: generative-ai-064
    q: A model fine-tuned on SageMaker JumpStart seems to miss part of its very long training examples. Which setting should be checked?
    a: "`max_input_length`.\nLonger sequences are truncated, so part of the example never reaches the model."
    facts: [truncation]
  - id: generative-ai-065
    q: A task needs one vector per document for similarity search. Which transformer type fits, decoder-only or encoder-only?
    a: "**Encoder-only**.\nIt reads in both directions and returns an embedding."
    facts: [types]
  - id: generative-ai-066
    q: Why can a decoder-only language model not look at later tokens while generating text?
    a: "Its attention is **causal**: each position attends only to earlier ones."
    facts: [types, decode]
  - id: generative-ai-067
    q: A self-hosted LLM runs out of GPU memory when many long chats are open, although the weights fit. What is growing?
    a: "The **KV cache**.\nIt stores past tokens' keys and values and grows with sequence length."
    facts: [kv-cache]
  - id: generative-ai-068
    q: Does the self-attention mechanism of a transformer know the order of words by itself?
    a: "No. Positional encoding supplies the order."
    trap: true
    facts: [attention]
  - id: generative-ai-069
    q: A long document's first sentence matters for its last one. Why is a transformer preferred over a recurrent neural network?
    a: "Self-attention handles long-range dependencies and processes the sequence in parallel; an RNN goes step by step."
    facts: [rnn, attention]
  - id: generative-ai-070
    q: "Why does a transformer use several attention heads and not one?"
    a: "Each head can learn a **different kind of relationship** between words.\nTogether they let the model consider several aspects of the input at once."
    facts: [multi-head]
---
A transformer turns text into tokens, lets each token look at others and, in language models, writes one token at a time. These mechanics explain token limits, memory use and why long context matters.

### How it works

1. The model's own tokenizer splits the text into tokens.
2. Batches are padded to one length, the attention mask hides the padding, and text over the limit is truncated.
3. Positional encoding adds order, then self-attention relates tokens to each other, with several heads that each look for different relationships.
4. Prefill processes the prompt; decode adds one token per step, reusing the KV cache.

| Type | Sees | Fits |
|---|---|---|
| Encoder-only | Both directions | Embeddings, classification |
| Decoder-only | Earlier tokens only | Text generation |
| Encoder-decoder | Input fully, output step by step | Translation, summarization |

### Exam cues

- If the question says generate text, think decoder with causal attention.
- If the question says classify or embed, think encoder.
- If the question says GPU memory grows with context and users, think KV cache.
- If the question says padded batches, think attention mask.
- If the question says different relationships between words at the same time, think multi-head attention.

### Remember

- Token counts are model-specific.
- KV cache grows linearly with sequence length.
- RNNs read step by step and weaken on long sequences.

> **Trap:** Padding makes lengths equal; truncation removes content. Only truncation can lose the answer.
