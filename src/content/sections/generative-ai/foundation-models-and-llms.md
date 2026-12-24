---
title: Foundation models and LLMs
level: foundational
order: 10
facts:
  - id: fm
    text: A foundation model (FM) is an AI model with a large number of parameters, trained on a massive amount of diverse data, that can serve a wide range of use cases; FMs can generate text or images and convert input into embeddings.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/key-definitions.html
  - id: self-supervised
    text: Foundation models use self-supervised learning, creating their own labels from the input data, and in general learn to predict the next item in a sequence.
    source: https://aws.amazon.com/what-is/foundation-models/
  - id: adaptability
    text: A unique feature of foundation models is adaptability; they perform many different tasks, such as question answering, NLP and image classification, from prompts, and serve as base models for more specialized applications.
    source: https://aws.amazon.com/what-is/foundation-models/
  - id: cost
    text: Building a foundation model from scratch costs millions of dollars and can take months, so using a pre-trained FM is faster and cheaper than training a new model.
    source: https://aws.amazon.com/what-is/foundation-models/
  - id: llm
    text: Large language models (LLMs) are one class of FMs, focused on language tasks such as summarization, text generation, classification, conversation and information extraction.
    source: https://aws.amazon.com/what-is/generative-ai/
  - id: multimodal-output
    text: "Multimodal models differ in what they take in and give back. Some Amazon Nova models read text, images and video but answer only in text, while Nova Sonic takes speech and returns speech with a text transcript."
    source: https://docs.aws.amazon.com/nova/latest/userguide/what-is-nova.html
cards:
  - id: generative-ai-001
    q: What makes a foundation model different from a traditional ML model built for one task?
    a: It's pre-trained on massive, diverse data and adapts to many tasks through prompts or fine-tuning, instead of being trained for a single task.
    facts: [fm, adaptability]
  - id: generative-ai-002
    q: How are foundation models pre-trained without human-labeled data?
    a: Self-supervised learning. The model creates its own labels from the input, such as predicting the next word in a sequence.
    facts: [self-supervised]
  - id: generative-ai-006
    q: Is an LLM the same thing as a foundation model?
    a: "An LLM is one kind of FM, the kind focused on language.\nFMs also include image, multimodal and embedding models."
    trap: true
    facts: [llm, fm]
  - id: generative-ai-007
    q: A startup wants a model for customer support summaries. Why start from a pre-trained foundation model instead of training one from scratch?
    a: Training an FM from scratch costs millions of dollars and months of compute; adapting a pre-trained FM is faster and cheaper.
    facts: [cost, adaptability]
  - id: generative-ai-073
    q: "Does a multimodal foundation model always produce several kinds of output?"
    a: "No. Multimodal means that it works with more than one kind of data, and the output depends on the model.\nOne model may read images and answer only in text, while another returns speech and text. Check the output modalities of each model."
    trap: true
    facts: [multimodal-output]
---
A foundation model (FM) is a large model pre-trained on broad data that you adapt to many tasks instead of training a new model per task. Large language models (LLMs) are the FMs that work with language.

### How it works

1. **Pre-training:** the model reads huge amounts of unlabeled data and learns to predict the next item, creating its own labels (self-supervised learning).
2. **Use:** you prompt the model for a task, or customize it further with your data.

### Exam cues

- If the question says one model, many tasks, adapted with prompts, think foundation model.
- If the question says short deadline and a common language task, think pre-trained model, because training one from scratch takes months and millions of dollars.
- If the question says language tasks only, think LLM, because foundation models also cover images and embeddings.

### Remember

- FMs learn with self-supervised learning on unlabeled data.
- LLMs are a subset of FMs.
- Check input and output modalities separately when you compare models.

> **Trap:** Fine-tuning an FM uses labeled data, but pre-training it doesn't; don't answer "supervised learning" for how FMs are pre-trained.
