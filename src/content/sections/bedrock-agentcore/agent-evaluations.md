---
title: Evaluating agents
level: associate
order: 90
facts:
  - id: levels
    text: "AgentCore evaluators work at three levels: session (goal success), trace (such as helpfulness and correctness) and tool call (tool selection and tool parameter accuracy)."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/prompt-templates-builtin.html
  - id: builtin
    text: "Built-in evaluators use predefined evaluator models and prompt templates that cannot be modified."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluators.html
  - id: custom
    text: "Custom evaluators let you define your own evaluator model, evaluation instructions and scoring schema."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/custom-evaluators.html
  - id: code
    text: "Code-based evaluators use your Lambda function instead of an LLM judge, for example for deterministic checks."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/code-based-evaluators.html
  - id: online
    text: "Online evaluation continuously scores live production traffic, with percentage sampling of sessions or conditional filters."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations-types.html
  - id: on-demand
    text: "On-demand evaluation scores chosen spans or traces, which suits build-time testing and investigating specific interactions."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations-types.html
  - id: batch
    text: "Batch evaluation scores many sessions in one asynchronous job, for baselines, before and after comparisons and regression tests."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations-types.html
  - id: ground-truth
    text: "Ground truth for an evaluation can be an expected response, assertions or an expected tool trajectory."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/ground-truth-evaluations.html
  - id: source
    text: "An online evaluation reads traces either from an agent endpoint or from CloudWatch log groups, so it can also score an agent that runs outside AgentCore Runtime."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/create-online-evaluations.html
  - id: no-online-truth
    text: "A custom evaluator that uses ground truth placeholders cannot be used in an online evaluation, because live traffic has no ground truth values."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/create-evaluator.html
cards:
  - id: bedrock-agentcore-069
    q: "An agent gives correct final answers but often calls the wrong tool first. Which AgentCore Evaluations level shows this?"
    a: "Tool call level evaluators, such as tool selection accuracy.\nScoring only the final answer hides the path."
    trap: true
    facts: [levels]
  - id: bedrock-agentcore-070
    q: "A team wants to know whether users reach their goal over a whole conversation with an agent. Which evaluation level fits?"
    a: "Session level, such as goal success rate."
    facts: [levels]
  - id: bedrock-agentcore-071
    q: "An agent's answers must be scored against a company's own quality scale. Which AgentCore evaluator type fits?"
    a: "A custom evaluator with your instructions and scoring schema.\nBuilt-in prompts cannot be changed."
    facts: [custom, builtin]
  - id: bedrock-agentcore-072
    q: "Every agent reply must contain an order number in an exact format. How can AgentCore Evaluations check this without a model as judge?"
    a: "With a code-based evaluator, a Lambda function with a deterministic check."
    facts: [code]
  - id: bedrock-agentcore-073
    q: "A team wants quality scores for production agent traffic while limiting the cost of judge model calls. What should it configure in AgentCore Evaluations?"
    a: "Online evaluation with a low sampling percentage."
    facts: [online]
  - id: bedrock-agentcore-074
    q: "Before moving a production endpoint to a new agent version, a pipeline must score a curated set of test sessions and compare with the baseline. Which AgentCore Evaluations type fits?"
    a: "Batch evaluation, which scores a set of sessions in one job for regression comparisons."
    facts: [batch]
  - id: bedrock-agentcore-075
    q: "A test must confirm that an agent called the expected tools in the expected order. What should the AgentCore evaluation receive?"
    a: "Ground truth with the expected tool trajectory."
    facts: [ground-truth]
  - id: bedrock-agentcore-097
    q: "An agent runs on Amazon ECS and not on AgentCore Runtime. Can AgentCore online evaluation still score it?"
    a: "**Yes**. Send its traces to CloudWatch Logs and choose the **log group** as the data source.\nAn agent endpoint is only one of the two sources."
    trap: true
    facts: [source]
  - id: bedrock-agentcore-102
    q: "A custom AgentCore evaluator compares each answer with an expected response. Can it score live production traffic in an online evaluation?"
    a: "No. Live traffic has **no expected response**, so the service does not allow it.\nUse on-demand or batch evaluation with reference inputs."
    trap: true
    facts: [no-online-truth, ground-truth]
---
Testing an agent means judging what it did, not only what it said. AgentCore Evaluations scores sessions, answers and tool calls from the agent's traces, with model judges or your own code.

### How it works

1. The agent emits traces.
2. You pick evaluators and the level each one scores.
3. Run them on live traffic, on chosen traces or on a set of sessions.
4. Compare the scores with a baseline and decide.

| Type | Runs on | Use |
|---|---|---|
| Online | Sampled production sessions | Ongoing monitoring |
| On-demand | Chosen spans or traces | Testing and investigation |
| Batch | Many sessions in one job | Baselines and regression |

A release rule that works: run the test set against the new version's endpoint and move production only if the scores do not fall.

### Exam cues

- If the question says wrong tool or wrong arguments, think tool level evaluators, because they score tool selection and parameter accuracy.
- If the question says exact rule that code can check, think code-based evaluator, because a model judge is not needed.
- If the question says monitor production quality, think online evaluation with sampling, because it scores live traffic continuously.
- If the question says the agent is hosted elsewhere, think CloudWatch log groups as the data source, because evaluation reads traces.
- If the question says gate a release on test cases, think batch or on-demand with ground truth, because the expected answers or tool calls are known in advance.

### Remember

- Three levels: session, trace, tool call.
- Built-in evaluators cannot be edited.
- Sampling limits how much traffic is judged.
- Ground truth placeholders do not work in online evaluation.

> **Trap:** A right final answer can hide too many steps or a lucky wrong tool.
