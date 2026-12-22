---
title: Transformers, diffusion models and GANs
level: foundational
order: 12
facts:
  - id: transformer
    text: LLMs are built on the transformer, neural networks with an encoder and a decoder and self-attention; unlike recurrent neural networks (RNNs), transformers process whole sequences in parallel.
    source: https://aws.amazon.com/what-is/large-language-model/
  - id: bert
    text: BERT (Bidirectional Encoder Representations from Transformers), released in 2018, was one of the first foundation models; it analyzes the context of the complete sequence before making a prediction.
    source: https://aws.amazon.com/what-is/foundation-models/
  - id: diffusion
    text: Diffusion models create data by adding controlled noise to a sample over several steps and then reversing the process, removing noise until a new sample emerges.
    source: https://aws.amazon.com/what-is/generative-ai/
  - id: gan
    text: A generative adversarial network (GAN) trains two networks against each other, a generator that creates fake samples and a discriminator that tries to tell them from real data.
    source: https://aws.amazon.com/what-is/generative-ai/
  - id: vae
    text: Variational autoencoders (VAEs), from 2013, were the first deep generative models that could generate realistic images and speech.
    source: https://aws.amazon.com/what-is/generative-ai/
cards:
  - id: generative-ai-003
    q: Which neural network architecture are LLMs built on, and what lets it train faster than an RNN?
    a: The transformer. Its self-attention processes whole sequences in parallel, while an RNN reads inputs one step at a time.
    facts: [transformer]
  - id: generative-ai-004
    q: Which generative model type creates images by adding noise to data and then learning to remove it step by step?
    a: A diffusion model.
    facts: [diffusion]
  - id: generative-ai-005
    q: A team needs realistic synthetic data and picks a model with a generator and a discriminator trained against each other. What is it?
    a: A generative adversarial network (GAN).
    facts: [gan]
  - id: generative-ai-008
    q: Which early foundation model reads text bidirectionally, using the context on both sides of a word?
    a: BERT (Bidirectional Encoder Representations from Transformers).
    facts: [bert]
---
Generative models differ in how they produce new content. The exam describes the mechanism in a few words and asks for the name.

### How it works

1. **Transformer:** self-attention relates the items of a sequence to each other, and the whole sequence is processed in parallel. LLMs are built on it.
2. **Diffusion:** noise is added to a sample in steps, and the model learns to reverse the process until a new sample appears.
3. **GAN:** a generator creates fake samples while a discriminator tries to tell them from real ones.
4. **VAE:** an earlier deep generative model for realistic images and speech.

| Words in the question | Model type |
|---|---|
| Self-attention, parallel processing of sequences | Transformer |
| Adding and removing noise | Diffusion model |
| Generator and discriminator | GAN |
| Bidirectional context, 2018 | BERT |

### Exam cues

- If the question says images generated from noise, think diffusion model, because it reverses added noise.
- If the question says generator and discriminator, think GAN, because the two networks compete.
- If the question says self-attention, think transformer, because that mechanism defines it.

### Remember

- Transformers process whole sequences in parallel; recurrent neural networks (RNNs) go step by step.
- BERT looks at the complete sequence before it predicts.

> **Trap:** A GAN and a diffusion model can both create images. Two competing networks mean GAN; removing noise in steps means diffusion.
