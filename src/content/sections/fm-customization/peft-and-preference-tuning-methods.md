---
title: LoRA, QLoRA and preference tuning
level: associate
order: 30
facts:
  - id: full
    text: Full fine-tuning gives more control over the base model weights than parameter-efficient methods, but carries the risk of catastrophic forgetting and uses more resources in training.
    source: https://aws.amazon.com/blogs/machine-learning/fine-tune-openai-gpt-oss-models-on-amazon-sagemaker-ai-using-hugging-face-libraries/
  - id: lora
    text: LoRA keeps the base model weights frozen and learns only small low-rank adapter matrices, so the output artifact is small and reaches near full fine-tuning quality in most cases at much lower cost.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/customizing-models-lora.html
  - id: qlora
    text: QLoRA loads the base model in 4-bit precision and trains LoRA parameters on top, which lowers memory needs further than LoRA alone.
    source: https://aws.amazon.com/blogs/machine-learning/advanced-fine-tuning-methods-on-amazon-sagemaker-ai/
  - id: qlora-cost
    text: In an AWS comparison with layer-selection tuning, QLoRA used the fewest resources and least training time but ended with a much worse validation loss.
    source: https://aws.amazon.com/blogs/machine-learning/using-spectrum-fine-tuning-to-improve-fm-training-efficiency-on-amazon-sagemaker-ai/
  - id: rank
    text: A higher LoRA rank gives the adapter more capacity but needs more compute; SageMaker AI suggests starting with 16.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/customizing-models-lora.html
  - id: targets
    text: The LoRA target modules setting chooses which layers of the base model receive adapters.
    source: https://aws.amazon.com/blogs/publicsector/fine-tuning-an-llm-using-qlora-in-aws-govcloud-us/
  - id: dpo
    text: Direct preference optimization trains on a chosen and a rejected response to the same prompt, and does not need a separate reward model.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/customizing-models-dpo.html
  - id: rft
    text: Reinforcement fine-tuning learns from rewards given by Lambda code or a model judge, and suits tasks with measurable success criteria where ideal answers are hard to define in advance.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/reinforcement-fine-tuning.html
  - id: mixing
    text: Data mixing in Amazon Nova customization blends your samples with Nova training data, which can prevent overfitting and catastrophic forgetting.
    source: https://docs.aws.amazon.com/nova/latest/userguide/nova-forge-sft.html
  - id: aggressive
    text: In AWS full fine-tuning experiments, high learning rates badly damaged reasoning and general knowledge scores, and training beyond 3 epochs degraded every variant tested.
    source: https://aws.amazon.com/blogs/machine-learning/full-fine-tuning-fft-on-sagemaker-ai-serverless-model-customization/
  - id: merge
    text: Merging the adapter into the base model deploys without adapter overhead, while keeping adapters separate lets a single base model serve several tasks by switching between them.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/customizing-models-lora.html
  - id: check
    text: AWS used a general knowledge benchmark (MMLU) as a guardrail to detect forgetting after domain-specific fine-tuning.
    source: https://aws.amazon.com/blogs/machine-learning/full-fine-tuning-fft-on-sagemaker-ai-serverless-model-customization/
  - id: narrow
    text: "Training only on narrow domain data makes a model overwrite general abilities; for example, a model trained only on legal documents might lose coding or math skills."
    source: https://docs.aws.amazon.com/nova/latest/nova2-userguide/nova-forge-cpt.html
cards:
  - id: fm-customization-016
    q: A team tunes one foundation model for 20 tasks on Amazon SageMaker AI and does not want 20 full model copies. Which training type fits?
    a: "**LoRA**, with one adapter per task.\nThe base stays frozen, and unmerged adapters can be swapped at inference time."
    facts: [lora, merge]
  - id: fm-customization-017
    q: LoRA tuning on Amazon SageMaker AI still runs out of GPU memory because the base model is too large. What should the team try next?
    a: "**QLoRA**.\nIt loads the base model in 4-bit precision and trains the adapter on top."
    facts: [qlora]
  - id: fm-customization-018
    q: Is QLoRA on Amazon SageMaker AI a free memory saving with no quality risk compared with other efficient tuning methods?
    a: "**No.** Evaluate the result.\nIn one AWS comparison it used the fewest resources but had a much worse validation loss."
    trap: true
    facts: [qlora-cost]
  - id: fm-customization-019
    q: A LoRA adapter trained on Amazon SageMaker AI underfits a harder task. Which setting raises its capacity, and what is the price?
    a: "Raise the **LoRA rank**.\nHigher rank means more capacity and more compute."
    facts: [rank]
  - id: fm-customization-020
    q: For a support assistant on Amazon SageMaker AI, reviewers marked which of two answers to each prompt is better. No reward model exists. Which technique fits?
    a: "**Direct preference optimization (DPO)**.\nIt trains on chosen and rejected pairs without a separate reward model."
    facts: [dpo]
  - id: fm-customization-021
    q: In Amazon Bedrock, code can check whether a generated answer is correct, but writing ideal answers is too costly. Which customization technique fits?
    a: "**Reinforcement fine-tuning**, with a Lambda grader.\nThe model learns from rewards on its responses."
    facts: [rft]
  - id: fm-customization-022
    q: After full fine-tuning on a narrow domain, a model loses general reasoning. Which changes to the training run help?
    a: "Lower the **learning rate** and the **epochs**, or move to LoRA.\nAWS saw high rates and extra epochs damage general scores."
    facts: [aggressive, lora, full, narrow]
  - id: fm-customization-023
    q: An Amazon Nova fine-tuning job must keep general capabilities while learning from company samples. Which data feature helps?
    a: "**Data mixing**, which blends company samples with Nova training data."
    facts: [mixing]
  - id: fm-customization-024
    q: A LoRA model on Amazon SageMaker AI serves a single task and should run without adapter overhead. Keep the adapter separate or merge it?
    a: "**Merge it** into the base model.\nSeparate adapters pay off when one base serves several tasks."
    facts: [merge]
  - id: fm-customization-025
    q: A model tuned on Amazon SageMaker AI scores well on the new domain task. Is that enough to release it?
    a: "**No.** Also test general skills, for example with a general knowledge benchmark, to catch forgetting."
    trap: true
    facts: [check, full]
---
Parameter-efficient fine-tuning (PEFT) changes a model by training only a small part of it. This section covers how much of the model to train (full, LoRA, QLoRA) and what signal teaches it (preferences or rewards). The two choices are separate.

### How it works

| Training type | What trains | Pick it when | Watch for |
|---|---|---|---|
| Full fine-tuning | All weights | Large shift from the base model's domain | Memory, cost, forgetting |
| LoRA | Small adapters, base frozen | Most tasks; many tasks on one base | Capacity limited by rank |
| QLoRA | Adapters over a 4-bit base | The base is too large for LoRA on your GPUs | Quality, so evaluate |

| Teaching signal | Data | Pick it when |
|---|---|---|
| Supervised fine-tuning | Input and ideal answer | You can write good answers |
| DPO | Chosen and rejected answer | You can compare answers |
| Reinforcement fine-tuning | Prompts and a grader | You can check answers but not write them |

1. Choose the signal from the data you have.
2. Choose the training type from the size of the change and your memory budget.
3. Set the rank and the target layers.
4. Evaluate the new task and the old, general ones.
5. Merge the adapter, or keep it separate.

### Exam cues

- If the question says adapt with less compute and a small artifact, think LoRA, because the base stays frozen.
- If the question says the model does not fit in GPU memory even with LoRA, think QLoRA, because the base loads in 4 bits.
- If the question says preferred and rejected answers, think DPO, because it needs no reward model.
- If the question says a scoring function or judge, think reinforcement fine-tuning, because rewards replace labeled answers.
- If the question says general skills got worse after tuning, think catastrophic forgetting, because narrow training data overwrites them.

### Remember

- Suggested starting LoRA rank in SageMaker AI: 16.
- Higher rank: more capacity, more compute.
- Against forgetting: LoRA, a modest learning rate, fewer epochs, data mixing.
- Merged adapter: no overhead. Separate adapters: many tasks, one base.

> **Trap:** DPO and RLHF both use human preferences, but DPO does not train a separate reward model first.
