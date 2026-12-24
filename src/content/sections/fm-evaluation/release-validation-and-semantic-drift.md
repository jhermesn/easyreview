---
title: Release checks for generated output
level: professional
order: 100
facts:
  - id: synthetics
    text: CloudWatch Synthetics canaries are scheduled scripts that follow the same routes as customers, even with no traffic, and can monitor APIs and website content.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries.html
  - id: simulation
    text: AgentCore user simulation uses a model to play a user with a profile and goal, driving a multi-turn conversation until the goal is met or a turn limit is reached.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/user-simulation.html
  - id: silent
    text: Without rigorous validation, model version changes or prompt edits can cause silent regressions.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-serverless/testing-and-validation.html
  - id: schema
    text: Schema and contract tests check the format of model output, to protect the systems that consume it.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-serverless/testing-and-validation.html
  - id: cosine
    text: Cosine similarity can be used to evaluate the semantic similarity between two texts.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-enterprise-ready-gen-ai-platform/model.html
  - id: judge-compare
    text: A judge model can compare two outputs pairwise, and explains its scores when the evaluation requires it.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-quality.html
  - id: grounding
    text: A Bedrock Guardrails contextual grounding check scores a response against a reference source and the query, and can block responses below the grounding or relevance threshold.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html
  - id: hallucination
    text: Hallucination rate, the frequency of false or misleading information, is one of the model quality measures to monitor in production.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-performance.html
  - id: categories
    text: Test cases should be diverse and categorized, with results grouped by category for targeted feedback.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-quality.html
  - id: repeat
    text: Because LLM responses are not deterministic, several runs and statistical analysis are needed for a meaningful baseline.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-experimentation-loops.html
cards:
  - id: fm-evaluation-072
    q: A health check of a generative AI API gets status 200 while the answers have lost their source citations. What check would catch this?
    a: "A scheduled **synthetic canary** that asserts on the response content.\nA status code says nothing about the text."
    trap: true
    facts: [synthetics]
  - id: fm-evaluation-073
    q: An agent's release tests send single questions, but failures happen after several turns. How can AgentCore generate such tests?
    a: "**User simulation**: a model plays a user with a goal and holds a multi-turn conversation."
    facts: [simulation]
  - id: fm-evaluation-074
    q: New answers of an assistant have low embedding similarity to the stored baseline answers. Does this prove quality fell?
    a: "No. It shows the answers **differ**.\nA judge or exact checks must decide whether they are worse."
    trap: true
    facts: [cosine, judge-compare]
  - id: fm-evaluation-075
    q: A model version change makes an LLM return JSON with a renamed field, and a downstream service breaks. Which release test catches this?
    a: "A **schema or contract test** on the model output.\nMeaning scores can stay high while the format breaks."
    facts: [schema, silent]
  - id: fm-evaluation-076
    q: A summarization service must block answers at run time when they add claims that are not in the source document. What fits in Amazon Bedrock?
    a: "A Guardrails **contextual grounding check** with a grounding threshold."
    facts: [grounding]
  - id: fm-evaluation-077
    q: A new version raises the average evaluation score, but users of one question type complain. What should the release gate have done?
    a: "Gated on **each category** as well as the average.\nAn average can hide a group that got worse."
    trap: true
    facts: [categories]
  - id: fm-evaluation-078
    q: A team wants a release check that an LLM gives stable answers to the same input. How should it measure this?
    a: "Run each input **several times** and require the variation to stay under a set limit.\nOne run cannot show it."
    facts: [repeat]
  - id: fm-evaluation-079
    q: A team wants to track how often its assistant states unsupported claims across releases. Which measure is it, and what should the test questions have?
    a: "The **hallucination rate**.\nUse questions with known sources, so each claim can be checked against them."
    facts: [hallucination]
---
A generated answer can change without any error: the service is up, the format looks right and the meaning has moved. Release checks compare the new output with what was accepted before.

### How it works

1. Define the measures and limits.
2. Build the test set, with a category on each case.
3. Store accepted baseline answers with their model, prompt and index versions.
4. Run automatic gates.
5. Release to a limited group with a canary or A/B test.
6. Analyze and report, then decide whether to widen the release.

**Semantic drift** here means new answers moving away in meaning from the baseline answers. To detect it, embed both sets, compare each pair, and watch the average and the number of low pairs. Then read the differences by category.

| Check | Tells you | Does not tell you |
|---|---|---|
| Schema or required text | The format and fixed content hold | Whether the answer is good |
| Embedding similarity | The meaning moved | Whether it got worse |
| Judge or exact facts | Whether it is worse | Why it changed |
| Synthetic canary | The live path still works | All user cases |

Renew the baseline by decision, after review. A baseline that updates itself accepts every slow change.

For consistency, run the same input several times and set a limit on the variation.

### Exam cues

- If the question says detect problems with no user traffic, think a synthetic canary.
- If the question says answers changed after a model update, think comparison with stored baseline answers.
- If the question says multi-turn agent behavior, think simulated users.

### Remember

- Check content, not only status.
- Similarity finds change; a judge or facts grade it.
- Gate on the worst category and on the average.

> **Trap:** High average scores can hide one category that failed. Read results per group before releasing.
