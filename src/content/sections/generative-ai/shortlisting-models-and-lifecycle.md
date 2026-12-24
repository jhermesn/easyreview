---
title: Shortlisting models and model lifecycle
level: associate
order: 70
facts:
  - id: attributes
    text: "GetFoundationModel details list a model's input and output modalities, supported customizations, response streaming support and lifecycle."
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_FoundationModelDetails.html
  - id: cards
    text: "A Bedrock model card states limits such as context window, maximum output tokens, modalities, lifecycle state and the earliest end-of-life date."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-anthropic-claude-sonnet-4-6.html
  - id: tests
    text: "Test candidate models on prompt and response pairs from your own ground truth that match the task, using public benchmarks only to augment them."
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genperf02-bp03.html
  - id: states
    text: "A Bedrock model is Active, Legacy or End-of-Life. A Legacy model should be replaced: new customers cannot adopt it and existing customers may lose access after 15 days without use. After end of life, requests fail unless the customer has a private arrangement with the provider. Legacy periods are 6 months or 45 days. This policy applies to models launched from September 7, 2026; older ones follow the earlier policy."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle.html
  - id: legacy-limits
    text: "For a Legacy model you cannot create new fine-tuning jobs or new Provisioned Throughput, and migration to an Active model is not automatic."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle.html
  - id: access
    text: "Many models are enabled by default, a model sold through AWS Marketplace needs Marketplace subscribe permissions only to be enabled the first time in an account, and Anthropic models earlier than Claude Opus 4.7 need a first-time use case form."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html
  - id: marketplace
    text: "Amazon Bedrock Marketplace models are deployed to endpoints managed by SageMaker AI, on instance types and counts you choose, unlike serverless catalog models."
    source: https://docs.aws.amazon.com/decision-guides/latest/decision-guides/genai-guide.html
  - id: hosting
    text: "Open-weight or custom models can be hosted on SageMaker AI, or self-managed on Amazon EC2, EKS or ECS for more control of the serving stack."
    source: https://docs.aws.amazon.com/decision-guides/latest/decision-guides/genai-guide.html
  - id: pinning
    text: "To keep one model version for a long time, even after newer ones replace it, host an open-weight or custom model on SageMaker AI or SageMaker HyperPod."
    source: https://docs.aws.amazon.com/decision-guides/latest/decision-guides/genai-guide.html
  - id: latency
    text: "Time to first token measures the wait for the first output, and tokens per second measures the generation speed after it."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-inference-architecture-and-best-practices-on-aws/how-ai-inference-works.html
  - id: api-support
    text: "The APIs that a Bedrock model supports (Invoke, Converse, Chat Completions, Responses, Messages) differ from model to model. The API compatibility tables list them."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/models-api-compatibility.html
  - id: endpoint-support
    text: "The endpoint also matters: bedrock-mantle offers the Responses, Chat Completions and Messages APIs, but not InvokeModel or Converse."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/endpoints.html
cards:
  - id: generative-ai-054
    q: A team has many candidate models on Amazon Bedrock and needs image input and long documents. What should it filter on before comparing quality?
    a: "Hard limits: input modality and context window.\nThe model card and model details list them."
    facts: [attributes, cards]
  - id: generative-ai-055
    q: A model ranks first on a public benchmark. Is that enough to choose it on Amazon Bedrock for a claims summary task?
    a: "No. Test on your own prompt and expected answer pairs. Benchmarks only add to them."
    trap: true
    facts: [tests]
  - id: generative-ai-056
    q: "An Amazon Bedrock model is in the Legacy state. Can a company that has never used it build a new application on it?"
    a: "No. New customers cannot adopt a Legacy model.\nChoose an **Active** model."
    facts: [states]
  - id: generative-ai-057
    q: An application still calls an Amazon Bedrock model after its end-of-life date. Will Bedrock switch it to the successor model?
    a: "No. The requests fail unless a private arrangement exists.\nMigration is not automatic."
    trap: true
    facts: [states, legacy-limits]
  - id: generative-ai-058
    q: The first call to a third-party model on Amazon Bedrock returns AccessDeniedException although the role allows InvokeModel. What is a likely cause?
    a: "Missing **AWS Marketplace** permissions, such as `aws-marketplace:Subscribe`, so the subscription failed."
    facts: [access]
  - id: generative-ai-059
    q: A team deploys a model from Amazon Bedrock Marketplace. Is it serverless with no capacity to choose?
    a: "No. It runs on a SageMaker AI managed endpoint with instance types and counts you pick."
    trap: true
    facts: [marketplace]
  - id: generative-ai-060
    q: A regulated system must keep the exact same model version for years. Should it rely on the Amazon Bedrock serverless catalog?
    a: "No. Host an open-weight or custom model on SageMaker AI.\nBedrock catalog models move to Legacy and end of life."
    facts: [pinning, states]
  - id: generative-ai-061
    q: Users of an Amazon Bedrock chat complain that nothing appears for several seconds, though text then streams quickly. Which latency measure should the team compare between models?
    a: "**Time to first token**.\nTokens per second describes the speed after it."
    facts: [latency]
  - id: generative-ai-071
    q: "A client application can speak only the OpenAI Chat Completions format. What should a team check first when it picks an Amazon Bedrock model?"
    a: "That the model **supports that API** on the endpoint it will use.\nThe support differs by model, so check it before any benchmark."
    facts: [api-support, endpoint-support]
---
Choosing a model starts by removing the ones that cannot do the job, then comparing the rest on your own work. The choice has an end date, so plan the replacement.

### How it works

1. Filter by hard limits: modality, context window, maximum output, language, Region, tool use, streaming and customization.
2. Compare the survivors on your own examples, latency and price per input and output token.
3. Record why the model won, so the next version can be tested the same way.
4. Keep the model ID in configuration.
5. When a newer version is needed, run the same tests again with your prompts.

| State | Meaning |
|---|---|
| Active | Current, use for new work |
| Legacy | Retiring, plan the move |
| End-of-Life | Requests fail |

### Exam cues

- If the question says the model cannot accept images or long files, think hard limits first.
- If the question says the client has a fixed API format, think API compatibility first, because not every model supports every API.
- If the question says pick the best for our documents, think tests on your own data.
- If the question says access denied on first use, think Marketplace permissions or the use case form.
- If the question says a model not in the serverless catalog, think Bedrock Marketplace.
- If the question says keep one version indefinitely, think SageMaker AI hosting.

### Remember

- Legacy periods are 6 months or 45 days; most models get 6 months.
- Existing customers may lose a Legacy model after 15 days of inactivity.
- No new fine-tuning or Provisioned Throughput on Legacy models.

> **Trap:** Legacy does not mean the model already stopped answering. It means start migrating now.
