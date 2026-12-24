---
title: Evaluating production traffic
level: associate
order: 80
facts:
  - id: logging
    text: Bedrock model invocation logging is disabled by default; when enabled, it collects request and response data for calls through the bedrock-runtime endpoint into CloudWatch Logs or S3.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: masking
    text: CloudWatch Logs data protection policies audit and mask sensitive data in log events, and only users with the logs:Unmask permission see it unmasked.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data.html
  - id: byo
    text: A Bedrock judge job can evaluate responses that were already generated, when the prompt dataset contains them.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html
  - id: online-agent
    text: AgentCore online evaluation continuously scores a sampled share of live agent traces, with optional filters for which sessions to evaluate.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/create-online-evaluations.html
  - id: agent-metrics
    text: AgentCore online evaluation writes results to CloudWatch Logs and publishes the scores as CloudWatch metrics.
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/results-and-output.html
  - id: sm-monitoring
    text: SageMaker AI generative AI model monitoring evaluates a sample of a real-time endpoint's captured requests and responses on a schedule and stores results in CloudWatch; it is separate from Model Monitor.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/genai-model-monitoring.html
  - id: sm-launch
    text: SageMaker AI optimizer, which includes monitoring of model quality in production, was announced in November 2026.
    source: https://aws.amazon.com/about-aws/whats-new/2026/11/sagemaker-ai-optimizer-agent-guided/
  - id: no-truth
    text: Live traffic has no expected answer, so SageMaker AI monitoring can only decide on scores from evaluators that do not need one.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/genai-model-monitoring-limitations.html
  - id: drift-kinds
    text: Data drift is a change in the inputs, such as new topics; concept drift is a change in what a good answer is, which can happen while inputs look alike.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-drift.html
  - id: embedding-drift
    text: Data drift in prompts can be detected by comparing the distribution of production prompt embeddings with a baseline from a stable period.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-drift.html
  - id: feed-back
    text: Real interactions, especially those with poor outcomes or negative feedback, are a source of new evaluation examples.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-quality.html
cards:
  - id: fm-evaluation-056
    q: A team wants to judge last week's answers of its Amazon Bedrock application, but no prompts or answers were stored. What should have been enabled?
    a: "**Model invocation logging**, or logging in the application.\nBedrock invocation logging is off by default."
    facts: [logging]
  - id: fm-evaluation-057
    q: Sampled Amazon Bedrock logs go to a judge job every night. How are these existing answers evaluated without calling the model again?
    a: "Put each prompt **with its response** in the job's dataset.\nThe judge scores the supplied answers."
    facts: [byo]
  - id: fm-evaluation-058
    q: An agent on AgentCore needs its live conversations scored all the time, with an alarm when quality falls. What fits?
    a: "**AgentCore online evaluation** on a sample of traces.\nIts scores are CloudWatch metrics that an alarm can watch."
    facts: [online-agent, agent-metrics]
  - id: fm-evaluation-059
    q: A monitoring rule for a SageMaker AI generative AI endpoint uses an evaluator that compares with an expected answer. Why does it not work on live traffic?
    a: "Live traffic has **no expected answer**.\nUse an evaluator that scores a response against a rubric."
    trap: true
    facts: [no-truth]
---
Tests before release cover the cases that the team expected. Evaluating a sample of live traffic shows how quality holds up on the questions users really ask.

### How it works

1. Capture prompts and responses, or agent traces.
2. Mask or remove personal data.
3. Sample, with more weight on risky flows, bad feedback and low retrieval scores.
4. Score the sample on a schedule or continuously.
5. Publish scores as CloudWatch metrics and alarm on a fall.
6. Add failures to the evaluation dataset and improve the next version.

| Set | Stays | Shows |
|---|---|---|
| Fixed golden set | The same | Changes in the system |
| Live sample | Changes with traffic | Changes in the users |

| Where the model or agent runs | Option |
|---|---|
| Bedrock calls | Invocation logs, then a scheduled judge job on the stored responses |
| AgentCore agent | Online evaluation |
| SageMaker AI real-time endpoint | Generative AI model monitoring (November 2026) |

Quality can fall without any error: new questions, outdated documents or a changed model version. With no expected answer, use judge scores and user feedback first, and human labels later.

### Exam cues

- If the question says quality dropped with no errors in the logs, think scoring sampled responses, because technical metrics do not read answers.
- If the question says new kinds of questions, think prompt embedding drift.
- If the question says personal data in logs, think data protection policies.

### Remember

- Invocation logging is off until you enable it.
- Golden set for the system, live sample for the users.
- Feed failures back.

> **Trap:** Stable input statistics do not prove stable quality. What counts as a good answer may have changed, for example after new company rules. That is concept drift.
