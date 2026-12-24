---
title: Prompt experiments and sampling settings
level: professional
order: 80
facts:
  - id: ex-online
    text: Offline evaluation uses historical data, while online A/B testing shows a small share of users a new prompt and compares metrics such as feedback, latency and cost.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/preprod-hardening.html
  - id: ex-split
    text: AppConfig multi-variant feature flags split traffic by a consistent hash of a context value such as a user ID, so a given value gets the same variant.
    source: https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-multi-variant-feature-flags-concepts.html
  - id: ex-agentcore
    text: AgentCore A/B tests split live traffic in AgentCore Gateway, keep a session on one variant and report statistical significance.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/ab-testing.html
  - id: ex-alias
    text: The routing configuration of a Bedrock flow alias holds exactly one flow version.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_CreateFlowAlias.html
  - id: ex-metadata
    text: Request metadata sent with a Bedrock call is recorded in the model invocation logs.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: ex-params
    text: Temperature shapes the probability of less likely tokens, top K limits the number of candidate tokens and top P limits them by cumulative probability.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html
  - id: ex-one
    text: AWS advises changing either temperature or top P when tuning Claude sampling, not both.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-anthropic-claude-messages-request-response.html
  - id: ex-reject
    text: Claude Sonnet 4.5 and Claude Haiku 4.5 accept temperature or top P in a request, but not both.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-anthropic-claude-messages-request-response.html
  - id: ex-fair
    text: To find bias, AWS advises testing inputs that differ only in demographic attributes and seeing whether the outputs change.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/rairc03-bp02.html
  - id: ex-control
    text: In a generative AI experiment, the dataset, model, settings and prompt version are controlled, and changing any of them starts a new experiment.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-experimentation-loops.html
  - id: variants
    text: You can compare variants of a prompt to pick the one with the best outputs and save versions of the prompt as you iterate.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html#prompt-management
cards:
  - id: prompt-engineering-064
    q: Two prompts tie on an offline dataset, and the business cares about which one users accept more often. What is the next test?
    a: "An **online A/B test** on a small share of traffic.\nOffline data cannot show what real users do."
    facts: [ex-online]
  - id: prompt-engineering-066
    q: A team creates two variants in Bedrock Prompt management and expects production traffic to be split between them. Will it be?
    a: "No. Variants are for **comparing outputs** and picking the best prompt.\nSplit in the application, for example with an AppConfig flag that returns a prompt version ARN."
    trap: true
    facts: [variants, ex-split]
  - id: prompt-engineering-067
    q: Two Bedrock flow versions must each get half the traffic. Can one flow alias do it?
    a: "No. An alias routes to **one** version.\nUse two aliases and let the application choose."
    trap: true
    facts: [ex-alias]
  - id: prompt-engineering-068
    q: A prompt A/B test on Amazon Bedrock ran, but logs cannot tell which variant produced each answer. What was missing?
    a: "The variant name in **request metadata** and in metrics.\nInvocation logs record the metadata that the caller sends."
    facts: [ex-metadata]
  - id: prompt-engineering-069
    q: A Bedrock data extraction prompt returns different values for the same input. Which sampling change fits first?
    a: "Lower the **temperature**.\nLess likely tokens then get picked less often."
    facts: [ex-params]
  - id: prompt-engineering-070
    q: A team raises temperature and top P together to get more varied ideas from Claude on Bedrock. What is wrong?
    a: "Change **one** of them, not both.\nSome Claude models reject a request with both, and one change at a time shows its effect."
    trap: true
    facts: [ex-one, ex-reject]
  - id: prompt-engineering-071
    q: A team wants to check whether a Bedrock prompt treats people differently by gender. What test is direct?
    a: "Run the same inputs **changing only the gender**, and compare the results per variant."
    facts: [ex-fair]
---
An experiment answers one question: is the new prompt or setting better, and for whom? Offline tests pick the candidates; a controlled split on live traffic decides.

### How it works

1. Before starting, choose the main metric, the guard metrics (cost, latency, blocked requests), the sample size and the end date.
2. Compare candidates offline and drop the weak ones.
3. Split live traffic by a stable user or session key.
4. Send the variant name in request metadata and metrics.
5. Read the results at the planned end, then keep one.

| Way to split | Fits |
|---|---|
| AppConfig multi-variant flag | Prompt version or setting per user |
| Router in a Lambda function | Your own assignment rules |
| Two flow aliases chosen by the app | Comparing whole flows |
| AgentCore A/B test | Agents behind AgentCore Gateway |

| Setting | Low | High |
|---|---|---|
| Temperature | Extraction, code, classification | Brainstorming |
| Top P, top K | Fewer candidate tokens | More candidate tokens |

Ranges and defaults differ by model, so check the model page. Change one factor at a time, or plan a grid when two factors may interact.

### Exam cues

- If the question says which prompt users prefer, think an online A/B test.
- If the question says consistent variant per user, think a split on a stable key.
- If the question says cannot separate results by variant, think request metadata.
- If the question says bias across groups, think inputs that differ only in the group attribute.

### Remember

- Temperature or top P, not both.
- A flow alias holds one version.

> **Trap:** Stopping as soon as one variant leads can reward noise. Fix the sample and the end date first.
